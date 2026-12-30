"""One switch for each audio and video service, usable in scenes, automations and by voice."""

from __future__ import annotations

from typing import Any

from homeassistant.components.switch import SwitchEntity
from homeassistant.const import STATE_ON
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers import area_registry as ar, entity_registry as er
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback
from homeassistant.helpers.restore_state import RestoreEntity

from . import ImmersiveDashboardConfigEntry
from .const import SIGNAL_CHANGED, SIGNAL_SERVICES
from .manager import ServiceManager


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ImmersiveDashboardConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Keep one switch for each service."""
    manager = entry.runtime_data.manager
    registry = er.async_get(hass)

    @callback
    def _sync() -> None:
        new = [ServiceSwitch(manager, key) for key in manager.services if key not in manager.switches]
        manager.switches.update({switch.key: switch for switch in new})
        for key in [key for key in manager.switches if key not in manager.services]:
            del manager.switches[key]
        for registered in er.async_entries_for_config_entry(registry, entry.entry_id):
            if registered.unique_id not in manager.services:
                registry.async_remove(registered.entity_id)
        if new:
            async_add_entities(new)

    _sync()
    entry.async_on_unload(async_dispatcher_connect(hass, SIGNAL_SERVICES, _sync))


class ServiceSwitch(SwitchEntity, RestoreEntity):
    """Turns a service on and off."""

    _attr_should_poll = False
    _attr_icon = "mdi:television-play"

    def __init__(self, manager: ServiceManager, key: str) -> None:
        """Initialize the switch."""
        self.manager = manager
        self.key = key
        self._attr_unique_id = key
        self._update()

    def _update(self) -> None:
        manager = self.manager
        if (service := manager.services.get(self.key)) is None:
            return
        area = ar.async_get(manager.hass).async_get_area(service.room)
        self._attr_name = " ".join(filter(None, (manager.name(service), area and area.name)))
        self._attr_is_on = self.key in manager.active
        self._attr_extra_state_attributes = {
            "status": "starting"
            if self.key in manager.starting
            else "on"
            if self._attr_is_on
            else "off",
            "problems": list(manager.problems.get(self.key, [])),
            "devices": [manager.device_name(device) for device in service.devices],
        }

    async def async_added_to_hass(self) -> None:
        """Pick up the state from before a restart, and follow the service."""
        await super().async_added_to_hass()
        if (last := await self.async_get_last_state()) and last.state == STATE_ON:
            self.manager.restore(self.key)
            self._update()

        @callback
        def _changed() -> None:
            self._update()
            self.async_write_ha_state()

        self.async_on_remove(async_dispatcher_connect(self.hass, SIGNAL_SERVICES, _changed))
        entry = self.registry_entry
        service = self.manager.services.get(self.key)
        areas = ar.async_get(self.hass)
        if entry and entry.area_id is None and service and areas.async_get_area(service.room):
            er.async_get(self.hass).async_update_entity(self.entity_id, area_id=service.room)
        async_dispatcher_send(self.hass, SIGNAL_CHANGED)  # the page needs the entity id

    async def async_turn_on(self, **kwargs: Any) -> None:
        """Turn the service on; the devices follow in the background."""
        self.manager.activate(self.key, self._context)

    async def async_turn_off(self, **kwargs: Any) -> None:
        """Turn the service off."""
        self.manager.deactivate(self.key, self._context)
