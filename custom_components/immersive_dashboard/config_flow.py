"""Config flow for Immersive Dashboard."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback

from .const import CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE, DOMAIN


def _schema(title: str) -> vol.Schema:
    return vol.Schema({vol.Required(CONF_SIDEBAR_TITLE, default=title): str})


class ImmersiveDashboardConfigFlow(ConfigFlow, domain=DOMAIN):
    """Add the page; everything else is set on the page itself."""

    VERSION = 1

    async def async_step_user(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the sidebar name."""
        if user_input is not None:
            return self.async_create_entry(title="Immersive Dashboard", data={}, options=user_input)
        return self.async_show_form(step_id="user", data_schema=_schema(DEFAULT_SIDEBAR_TITLE))

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        """Return the options flow."""
        return ImmersiveDashboardOptionsFlow()


class ImmersiveDashboardOptionsFlow(OptionsFlow):
    """Change the sidebar name."""

    async def async_step_init(self, user_input: dict[str, Any] | None = None) -> ConfigFlowResult:
        """Ask for the sidebar name."""
        if user_input is not None:
            return self.async_create_entry(data=user_input)
        title = self.config_entry.options.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE)
        return self.async_show_form(step_id="init", data_schema=_schema(title))
