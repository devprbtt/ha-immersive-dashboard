"""Audio and video services worked out from the cables between devices.

Nothing in this file needs Home Assistant, so the rules can be tested on their own.

A device is a media player (its entity id) or a device the user described by hand
(`dev_...`), such as a TV that is only reachable through infrared buttons.
A service is one source playing in one room: every cable on the way from the source to the
last devices of that room, with the input each device has to be on.
"""

from __future__ import annotations

from collections.abc import Callable, Iterable
from dataclasses import dataclass
from typing import Any

NO_ROOM = "_none"


@dataclass(frozen=True)
class Service:
    """A source that can be played in a room."""

    key: str
    source: str
    room: str
    # Every device with its input, from the source (no input) to the last device.
    steps: tuple[tuple[str, str | None], ...]

    @property
    def devices(self) -> tuple[str, ...]:
        """Return the devices the service needs."""
        return tuple(device for device, _ in self.steps)

    def input_of(self, device: str) -> str | None:
        """Return the input a device has to be on."""
        return dict(self.steps).get(device)


def service_key(source: str, room: str) -> str:
    """Return the id of a service."""
    return f"{source}@{room}"


def derive(av: dict[str, Any], room_of: Callable[[str], str | None]) -> list[Service]:
    """Return the services made possible by the cables."""
    cables: dict[str, list[tuple[str, str | None]]] = {}
    fed: set[str] = set()
    for cable in av.get("connections", []):
        cables.setdefault(cable["from"], []).append((cable["to"], cable.get("input")))
        fed.add(cable["to"])

    services = []
    for source in (device for device in cables if device not in fed):
        rooms: dict[str, dict[str, str | None]] = {}

        def walk(path: list[tuple[str, str | None]]) -> None:
            here = path[-1][0]
            onward = [c for c in cables.get(here, []) if c[0] not in {d for d, _ in path}]
            if not onward:
                steps = rooms.setdefault(room_of(here) or NO_ROOM, {})
                for device, wanted in path:
                    steps.setdefault(device, wanted)
            for cable in onward:
                walk([*path, cable])

        walk([(source, None)])
        services.extend(
            Service(service_key(source, room), source, room, tuple(steps.items()))
            for room, steps in rooms.items()
        )
    return services


def conflicts(new: Service, active: Iterable[Service]) -> list[Service]:
    """Return the active services that cannot go on once the new one starts.

    A room plays one service at a time, and a device can only be on one input.
    """
    wanted = dict(new.steps)
    return [
        other
        for other in active
        if other.key != new.key
        and (
            other.room == new.room
            or any(device in wanted and wanted[device] != value for device, value in other.steps)
        )
    ]


def no_longer_needed(stopped: Iterable[Service], active: Iterable[Service]) -> list[str]:
    """Return the devices of the stopped services that no active service uses."""
    used = {device for service in active for device in service.devices}
    return [
        device
        for device in dict.fromkeys(d for service in stopped for d in service.devices)
        if device not in used
    ]


def renamed(value: Any, old: str, new: str) -> Any:
    """Return the settings with an entity id replaced everywhere."""
    if isinstance(value, dict):
        return {renamed(k, old, new): renamed(v, old, new) for k, v in value.items()}
    if isinstance(value, list):
        return [renamed(item, old, new) for item in value]
    if isinstance(value, str) and (value == old or value.startswith(f"{old}@")):
        return new + value[len(old) :]
    return value
