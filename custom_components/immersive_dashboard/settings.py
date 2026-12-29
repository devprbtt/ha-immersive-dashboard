"""Page settings: what the user changed from the automatic layout."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

_IMAGE = vol.Any(None, vol.All(str, vol.Length(max=500), vol.Match(r"^(/(?!/)|https?://)")))
_ID = vol.All(str, vol.Length(min=1, max=255))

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
    }
)


def merge(current: dict[str, Any], patch: dict[str, Any]) -> dict[str, Any]:
    """Return the settings with the given top-level keys replaced."""
    return SETTINGS_SCHEMA({**current, **patch})
