"""Page settings: what the user changed from the automatic layout."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

_IMAGE = vol.Any(None, vol.All(str, vol.Length(max=500), vol.Match(r"^(/(?!/)|https?://)")))
_ID = vol.All(str, vol.Length(min=1, max=255))
_NAME = vol.All(str, vol.Length(max=80))
_DEVICE = vol.All(str, vol.Match(r"^(media_player\.[a-z0-9_]+|dev_[a-z0-9]+)$"))
# What a command of a device can be: pressing a button or running a script or scene.
_COMMAND = vol.Any(
    None, vol.All(str, vol.Match(r"^(button|input_button|script|scene)\.[a-z0-9_]+$"))
)


def _no_loose_ends(av: dict[str, Any]) -> dict[str, Any]:
    """Refuse cables from a device to itself, and cables of a device nobody described."""
    for cable in av.get("connections", []):
        ends = (cable["from"], cable["to"])
        if ends[0] == ends[1]:
            raise vol.Invalid("a device cannot be connected to itself")
        for end in ends:
            if end.startswith("dev_") and end not in av.get("devices", {}):
                raise vol.Invalid(f"unknown device {end}")
    return av


_AV_SCHEMA = vol.All(
    vol.Schema(
        {
            vol.Optional("connections"): [
                vol.Schema(
                    {
                        vol.Required("from"): _DEVICE,
                        vol.Required("to"): _DEVICE,
                        vol.Optional("input"): vol.Any(None, _ID),
                    }
                )
            ],
            # Devices described by hand, and exceptions for media players.
            vol.Optional("devices"): {
                _DEVICE: vol.Schema(
                    {
                        vol.Optional("name"): _NAME,
                        vol.Optional("room"): vol.Any(None, _ID),
                        vol.Optional("on"): _COMMAND,
                        vol.Optional("off"): _COMMAND,
                        vol.Optional("volume_up"): _COMMAND,
                        vol.Optional("volume_down"): _COMMAND,
                        vol.Optional("mute"): _COMMAND,
                        vol.Optional("inputs"): [
                            vol.Schema({vol.Required("name"): _ID, vol.Required("run"): _COMMAND})
                        ],
                        # Seconds between turning on and accepting other commands.
                        vol.Optional("wait"): vol.Any(
                            None, vol.All(vol.Any(int, float), vol.Range(min=0, max=120))
                        ),
                        vol.Optional("keep_on"): bool,
                    }
                )
            },
            # What the user changed in the services made from the cables.
            vol.Optional("services"): {
                _ID: vol.Schema(
                    {
                        vol.Optional("name"): vol.Any(None, _NAME),
                        vol.Optional("icon"): vol.Any(None, "appletv", "tv", "audio"),
                        vol.Optional("volume"): vol.Any(None, _DEVICE),
                        vol.Optional("run_on"): _COMMAND,
                        vol.Optional("run_off"): _COMMAND,
                    }
                )
            },
        }
    ),
    _no_loose_ends,
)

SETTINGS_SCHEMA = vol.Schema(
    {
        # Title of the home screen; None uses the name of the Home Assistant home.
        vol.Optional("title"): vol.Any(None, vol.All(str, vol.Length(max=80))),
        vol.Optional("home_image"): _IMAGE,
        # None follows the language of each user's Home Assistant profile.
        vol.Optional("language"): vol.Any(None, "pt", "en"),
        # Room order, and rooms the user explicitly showed or hid.
        vol.Optional("rooms"): vol.Schema(
            {vol.Optional("order"): [_ID], vol.Optional("shown"): {_ID: bool}}
        ),
        # Devices hidden from the page, and device order inside rooms.
        vol.Optional("hidden"): [_ID],
        vol.Optional("order"): [_ID],
        # Extra scene data Home Assistant has no field for, by scene id.
        vol.Optional("scenes"): {
            _ID: vol.Schema({vol.Optional("image"): _IMAGE, vol.Optional("hidden"): bool})
        },
        vol.Optional("scene_order"): [_ID],
        # Cables between audio and video devices, see av.py.
        vol.Optional("av"): _AV_SCHEMA,
    }
)


def merge(current: dict[str, Any], patch: dict[str, Any]) -> dict[str, Any]:
    """Return the settings with the given top-level keys replaced."""
    return SETTINGS_SCHEMA({**current, **patch})
