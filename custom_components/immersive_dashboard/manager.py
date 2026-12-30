"""Turns audio and video services on and off."""

from __future__ import annotations

import asyncio
from collections.abc import Callable
import logging
from typing import TYPE_CHECKING, Any

from homeassistant.components.media_player import (
    ATTR_INPUT_SOURCE,
    MediaPlayerDeviceClass,
    MediaPlayerEntityFeature as Feature,
)
from homeassistant.const import STATE_OFF, STATE_STANDBY, STATE_UNAVAILABLE, STATE_UNKNOWN
from homeassistant.core import (
    CALLBACK_TYPE,
    Context,
    Event,
    EventStateChangedData,
    HomeAssistant,
    callback,
)
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import device_registry as dr, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.entity import get_device_class, get_supported_features
from homeassistant.helpers.event import async_call_later, async_track_state_change_event

from .av import Service, conflicts, derive, no_longer_needed, renamed
from .const import SIGNAL_SERVICES

if TYPE_CHECKING:
    from .switch import ServiceSwitch

_LOGGER = logging.getLogger(__name__)

# How long a device may take to report that it is on, and to carry out one command.
ON_TIMEOUT = 25
COMMAND_TIMEOUT = 15
# After turning on, before choosing an input: devices that report being on, and those that cannot.
SETTLE = 1.0
BLIND_WAIT = 8.0
# Turning devices on can make others change input by themselves (HDMI-CEC), so look again.
RECHECK = 3.0
# How long a device told to turn off may still report being on.
OFF_TIMEOUT = 8
# A device that goes off for less than this was only restarting.
OFF_DELAY = 5

_OFF = (STATE_OFF, STATE_STANDBY)
_GONE = (STATE_UNAVAILABLE, STATE_UNKNOWN)


class ServiceManager:
    """Knows the services, which ones are active, and how to switch between them."""

    def __init__(self, hass: HomeAssistant, get_av: Callable[[], dict[str, Any]]) -> None:
        """Initialize the manager."""
        self.hass = hass
        self._get_av = get_av
        self.services: dict[str, Service] = {}
        self.active: dict[str, Service] = {}
        self.starting: set[str] = set()
        self.problems: dict[str, list[str]] = {}
        self.switches: dict[str, ServiceSwitch] = {}
        # When each device was last told to turn off.
        self._off_at: dict[str, float] = {}
        # Input of the devices that cannot report anything, for as long as they are believed on.
        self._believed: dict[str, str | None] = {}
        self._work: dict[str, asyncio.Task[None]] = {}
        self._unwatch: CALLBACK_TYPE | None = None
        self._off_timer: CALLBACK_TYPE | None = None

    # ---- what there is ----

    @property
    def av(self) -> dict[str, Any]:
        """Return the audio and video settings."""
        return self._get_av()

    def _device(self, device: str) -> dict[str, Any]:
        return self.av.get("devices", {}).get(device, {})

    def _options(self, service: Service) -> dict[str, Any]:
        return self.av.get("services", {}).get(service.key, {})

    def device_name(self, device: str) -> str:
        """Return the name of a device."""
        if name := self._device(device).get("name"):
            return name
        entry = er.async_get(self.hass).async_get(device)
        if entry and entry.name:
            return entry.name
        if state := self.hass.states.get(device):
            return state.name
        return (entry and entry.original_name) or device

    def _room_of(self, device: str) -> str | None:
        if device.startswith("dev_"):
            return self._device(device).get("room")
        if (entry := er.async_get(self.hass).async_get(device)) is None:
            return None
        if entry.area_id or not entry.device_id:
            return entry.area_id
        parent = dr.async_get(self.hass).async_get(entry.device_id)
        return parent.area_id if parent else None

    def _supports(self, device: str, feature: Feature) -> bool:
        try:
            return bool(get_supported_features(self.hass, device) & feature)
        except HomeAssistantError:  # not there
            return False

    def _is_sound(self, device: str) -> bool:
        try:
            return get_device_class(self.hass, device) in (
                MediaPlayerDeviceClass.RECEIVER,
                MediaPlayerDeviceClass.SPEAKER,
            )
        except HomeAssistantError:
            return False

    def _has_volume(self, device: str) -> bool:
        return bool(self._device(device).get("volume_up")) or self._supports(
            device, Feature.VOLUME_SET | Feature.VOLUME_STEP
        )

    def _volume(self, service: Service) -> str | None:
        """Return the device whose volume the service uses.

        That is the last receiver or speaker on the way. Without one it is the first device
        after the source that has a volume, and at worst the source itself.
        """
        chosen = self._options(service).get("volume")
        if chosen in service.devices:
            return chosen
        able = [d for d in service.devices[1:] if self._has_volume(d)]
        sound = [d for d in able if self._is_sound(d)]
        if sound:
            return sound[-1]
        if able:
            return able[0]
        return service.source if self._has_volume(service.source) else None

    def _remote(self, source: str) -> str | None:
        """Return the remote control of the source, which is an entity of the same device."""
        registry = er.async_get(self.hass)
        entry = registry.async_get(source)
        if entry is None or entry.device_id is None:
            return None
        for other in er.async_entries_for_device(registry, entry.device_id):
            if other.domain == "remote":
                return other.entity_id
        return None

    def name(self, service: Service) -> str:
        """Return the name of a service."""
        return self._options(service).get("name") or self.device_name(service.source)

    def describe(self) -> list[dict[str, Any]]:
        """Return what the page needs to know about each service."""
        result = []
        for service in self.services.values():
            volume = self._volume(service)
            commands = self._device(volume) if volume else {}
            result.append(
                {
                    "key": service.key,
                    "entity": switch.entity_id if (switch := self.switches.get(service.key)) else None,
                    "name": self.name(service),
                    "room": service.room,
                    "source": service.source,
                    "steps": [{"device": d, "input": i} for d, i in service.steps],
                    "icon": self._options(service).get("icon"),
                    "remote": self._remote(service.source),
                    "volume": volume,
                    "volume_commands": {
                        k: commands[k]
                        for k in ("volume_up", "volume_down", "mute")
                        if commands.get(k)
                    },
                }
            )
        return result

    # ---- following the settings and the devices ----

    @callback
    def refresh(self) -> bool:
        """Work the services out again; return whether anything changed."""
        services = {s.key: s for s in derive(self.av, self._room_of)}
        changed = services != self.services
        self.services = services
        for key in [key for key in self.active if key not in services]:
            self._cancel(key)
            del self.active[key]
            self.problems.pop(key, None)
        for key in self.active:
            self.active[key] = services[key]
        watched = {
            d for s in services.values() for d in s.devices if d.startswith("media_player.")
        }
        if self._unwatch:
            self._unwatch()
        self._unwatch = (
            async_track_state_change_event(self.hass, watched, self._device_changed)
            if watched
            else None
        )
        return changed

    @callback
    def rename(self, old: str, new: str) -> None:
        """Keep the services and their switches when the entity id of a device changes."""
        registry = er.async_get(self.hass)
        for key in list(self._work):
            if renamed(key, old, new) != key:
                self._cancel(key)
        self.active = {renamed(k, old, new): s for k, s in self.active.items()}
        for key, switch in list(self.switches.items()):
            if (new_key := renamed(key, old, new)) != key:
                registry.async_update_entity(switch.entity_id, new_unique_id=new_key)
                switch.key = switch._attr_unique_id = new_key  # noqa: SLF001
                self.switches[new_key] = self.switches.pop(key)

    @callback
    def restore(self, key: str) -> None:
        """Remember after a restart that a service was on."""
        if key in self.active or (service := self.services.get(key)) is None:
            return
        self.active[key] = service
        for device, wanted in service.steps:
            if not self._reports(device):
                self._believed[device] = wanted
        self._check_later()

    @callback
    def stop(self) -> None:
        """Stop following the devices."""
        if self._unwatch:
            self._unwatch()
        if self._off_timer:
            self._off_timer()
        for key in list(self._work):
            self._cancel(key)

    @callback
    def _device_changed(self, event: Event[EventStateChangedData]) -> None:
        new = event.data["new_state"]
        if new and new.state in _OFF:
            self._check_later()

    @callback
    def _check_later(self) -> None:
        if self._off_timer:
            self._off_timer()
        self._off_timer = async_call_later(self.hass, OFF_DELAY, self._check)

    @callback
    def _check(self, _now: Any) -> None:
        """Notice services that somebody ended without this page, with a remote for example."""
        self._off_timer = None
        ended = False
        for key, service in list(self.active.items()):
            if key in self._work:
                continue
            # The source alone does not decide: it goes to sleep while the TV stays on.
            watched = [d for d in service.devices[1:] if self._reports(d)] or [service.source]
            states = [s.state for d in watched if (s := self.hass.states.get(d))]
            if any(s in _OFF for s in states) and all(s in _OFF or s in _GONE for s in states):
                del self.active[key]
                self.problems.pop(key, None)
                for device in no_longer_needed([service], self.active.values()):
                    self._believed.pop(device, None)
                ended = True
        if ended:
            self._changed()

    @callback
    def _changed(self) -> None:
        async_dispatcher_send(self.hass, SIGNAL_SERVICES)

    # ---- switching ----

    def _cancel(self, key: str) -> None:
        if task := self._work.pop(key, None):
            task.cancel()
        self.starting.discard(key)

    @callback
    def _run(self, key: str, work: Any) -> None:
        """Do the work in the background, replacing what the service was still doing."""
        self._cancel(key)

        async def _guarded() -> None:
            me = asyncio.current_task()
            try:
                await work
            finally:
                if self._work.get(key) is me:
                    del self._work[key]
                    self.starting.discard(key)
                    self._changed()
                    self._check_later()

        task = self.hass.async_create_background_task(_guarded(), f"immersive_dashboard {key}")
        if not task.done():
            self._work[key] = task

    @callback
    def activate(self, key: str, context: Context | None = None) -> None:
        """Turn a service on, or put right whatever changed if it is already on."""
        service = self.services[key]
        fresh = key not in self.active
        replaced = conflicts(service, self.active.values())
        for other in replaced:
            self._cancel(other.key)
            del self.active[other.key]
            self.problems.pop(other.key, None)
        self.active[key] = service
        self.problems.pop(key, None)
        self._run(key, self._start(service, replaced, fresh, context))
        self.starting.add(key)
        self._changed()

    @callback
    def deactivate(self, key: str, context: Context | None = None) -> None:
        """Turn off everything the service uses that no other active service needs."""
        service = self.services[key]
        self._cancel(key)
        self.active.pop(key, None)
        self.problems.pop(key, None)
        self._run(key, self._stop([service], [service], context))
        self._changed()

    async def _start(
        self,
        service: Service,
        replaced: list[Service],
        fresh: bool,
        context: Context | None,
    ) -> None:
        # Sources of the services that end are only paused: turning them off could turn the TV
        # off too (HDMI-CEC), which is about to be used.
        sources = {s.source for s in replaced} - set(service.devices)
        await self._stop(replaced, replaced, context, pause=sources)
        run = self._options(service).get("run_on") if fresh else None
        failed: set[str] = set()
        await asyncio.gather(
            *(self._prepare(d, i, context, failed) for d, i in service.steps),
            *([self._press(run, context)] if run else []),
        )
        await asyncio.sleep(RECHECK)
        again = [(d, i) for d, i in service.steps if self._reports(d)]
        failed.difference_update(d for d, _ in again)
        await asyncio.gather(
            *(
                self._prepare(d, i, context, failed)
                for d, i in again
                if not self._ready(d, i)
            )
        )
        if failed:
            self.problems[service.key] = [
                self.device_name(d) for d in service.devices if d in failed
            ]

    async def _stop(
        self,
        stopped: list[Service],
        run_off: list[Service],
        context: Context | None,
        pause: set[str] | None = None,
    ) -> None:
        pause = pause or set()
        devices = no_longer_needed(stopped, self.active.values())
        runs = [r for s in run_off if (r := self._options(s).get("run_off"))]
        await asyncio.gather(
            *(self._pause(d, context) if d in pause else self._off(d, context) for d in devices),
            *(self._press(r, context) for r in runs),
        )

    # ---- one device ----

    def _reports(self, device: str) -> bool:
        """Return whether the device tells if it is on."""
        return device.startswith("media_player.")

    def _is_on(self, device: str) -> bool:
        if not self._reports(device):
            return device in self._believed
        state = self.hass.states.get(device)
        return state is not None and state.state not in (*_OFF, *_GONE)

    def _on_input(self, device: str, wanted: str | None) -> bool:
        if wanted is None:
            return True
        if not self._reports(device):
            return self._believed.get(device) == wanted
        state = self.hass.states.get(device)
        return state is not None and state.attributes.get(ATTR_INPUT_SOURCE) == wanted

    def _ready(self, device: str, wanted: str | None) -> bool:
        return (self._is_on(device) or not self._can_turn_on(device)) and self._on_input(
            device, wanted
        )

    def _can_turn_on(self, device: str) -> bool:
        return bool(self._device(device).get("on")) or self._supports(device, Feature.TURN_ON)

    async def _prepare(
        self, device: str, wanted: str | None, context: Context | None, failed: set[str]
    ) -> None:
        """Turn a device on and put it on the right input."""
        options = self._device(device)
        ok = True
        if self.hass.loop.time() - self._off_at.pop(device, -OFF_TIMEOUT) < OFF_TIMEOUT:
            await self._wait_for(device, False, OFF_TIMEOUT)
        if not self._is_on(device):
            state = self.hass.states.get(device)
            if self._reports(device) and (state is None or state.state in _GONE):
                failed.add(device)
                return
            if self._can_turn_on(device):
                if options.get("on"):
                    ok = await self._press(options["on"], context)
                else:
                    ok = await self._call("turn_on", device, {}, context)
            wait = options.get("wait")
            if self._reports(device):
                if self._can_turn_on(device) and not await self._wait_for(
                    device, True, ON_TIMEOUT
                ):
                    ok = False
                await asyncio.sleep(SETTLE if wait is None else wait)
            else:
                # Not believed on until the wait is over: a cancelled start must not count.
                await asyncio.sleep(
                    wait if wait is not None else BLIND_WAIT if options.get("on") else 0
                )
                self._believed[device] = None
        if not self._on_input(device, wanted):
            command = next(
                (i["run"] for i in options.get("inputs", []) if i["name"] == wanted), None
            )
            if command:
                ok = await self._press(command, context) and ok
            elif self._reports(device):
                ok = await self._call("select_source", device, {"source": wanted}, context) and ok
            else:
                ok = False
            if ok and not self._reports(device):
                self._believed[device] = wanted
        if not ok:
            failed.add(device)

    async def _wait_for(self, device: str, on: bool, seconds: float) -> bool:
        """Wait until the device reports that it is on, or off."""
        if self._is_on(device) == on:
            return True
        done = asyncio.Event()

        @callback
        def _look(_event: Event[EventStateChangedData]) -> None:
            if self._is_on(device) == on:
                done.set()

        unwatch = async_track_state_change_event(self.hass, device, _look)
        try:
            async with asyncio.timeout(seconds):
                await done.wait()
        except TimeoutError:
            return False
        finally:
            unwatch()
        return True

    async def _off(self, device: str, context: Context | None) -> None:
        # Always sent, even to a device believed off, so the power button can put things right.
        self._believed.pop(device, None)
        options = self._device(device)
        if options.get("keep_on"):
            return
        if options.get("off"):
            sent = await self._press(options["off"], context)
        elif self._reports(device) and self._supports(device, Feature.TURN_OFF):
            sent = await self._call("turn_off", device, {}, context)
        else:
            return
        if sent and self._reports(device):
            self._off_at[device] = self.hass.loop.time()

    async def _pause(self, device: str, context: Context | None) -> None:
        state = self.hass.states.get(device)
        if state and state.state == "playing" and self._supports(device, Feature.PAUSE):
            await self._call("media_pause", device, {}, context)

    async def _press(self, entity_id: str, context: Context | None) -> bool:
        domain = entity_id.partition(".")[0]
        service = "press" if domain in ("button", "input_button") else "turn_on"
        return await self._command(domain, service, {"entity_id": entity_id}, context)

    async def _call(
        self, service: str, device: str, data: dict[str, Any], context: Context | None
    ) -> bool:
        return await self._command(
            "media_player", service, {"entity_id": device, **data}, context
        )

    async def _command(
        self, domain: str, service: str, data: dict[str, Any], context: Context | None
    ) -> bool:
        """Send a command; one device that fails must not hold up the others."""
        state = self.hass.states.get(data["entity_id"])
        if state is None or state.state == STATE_UNAVAILABLE:
            _LOGGER.warning("%s is not available", data["entity_id"])
            return False
        try:
            async with asyncio.timeout(COMMAND_TIMEOUT):
                await self.hass.services.async_call(
                    domain, service, data, blocking=True, context=context
                )
        except TimeoutError:
            _LOGGER.warning("%s.%s took too long for %s", domain, service, data["entity_id"])
            return False
        except Exception as err:  # noqa: BLE001 - integrations raise all kinds of errors
            _LOGGER.warning("%s.%s failed for %s: %s", domain, service, data["entity_id"], err)
            return False
        return True
