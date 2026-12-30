"""Immersive Dashboard: a full-screen home control page built from areas and devices."""

from __future__ import annotations

from dataclasses import dataclass
import hashlib
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers import (
    config_validation as cv,
    device_registry as dr,
    entity_registry as er,
)
from homeassistant.helpers.dispatcher import async_dispatcher_connect, async_dispatcher_send
from homeassistant.helpers.storage import Store
from homeassistant.helpers.typing import ConfigType

from .av import renamed
from .const import (
    CONF_SIDEBAR_TITLE,
    DEFAULT_SIDEBAR_TITLE,
    DOMAIN,
    PANEL_URL,
    SIGNAL_CHANGED,
    SIGNAL_SERVICES,
    STATIC_URL,
)
from .manager import ServiceManager
from .settings import merge

PLATFORMS = [Platform.SWITCH]
CONFIG_SCHEMA = cv.config_entry_only_config_schema(DOMAIN)
STORAGE_VERSION = 1
_FRONTEND = Path(__file__).parent / "frontend"
_SCRIPT = "immersive-dashboard.js"


@dataclass
class ImmersiveDashboardData:
    """Settings of the page and the address of its script."""

    store: Store[dict[str, Any]]
    settings: dict[str, Any]
    script_url: str
    manager: ServiceManager


type ImmersiveDashboardConfigEntry = ConfigEntry[ImmersiveDashboardData]


async def async_setup(hass: HomeAssistant, config: ConfigType) -> bool:
    """Register what must only be registered once per Home Assistant start."""
    await hass.http.async_register_static_paths(
        [StaticPathConfig(STATIC_URL, str(_FRONTEND), True)]
    )
    websocket_api.async_register_command(hass, _ws_subscribe)
    websocket_api.async_register_command(hass, _ws_update)
    return True


async def async_setup_entry(hass: HomeAssistant, entry: ImmersiveDashboardConfigEntry) -> bool:
    """Load the settings and add the page to Home Assistant."""
    store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, DOMAIN)
    # The content hash makes browsers fetch the script again after an update.
    digest = await hass.async_add_executor_job(_script_digest)
    script_url = f"{STATIC_URL}/{_SCRIPT}?v={digest}"
    manager = ServiceManager(hass, lambda: data.settings.get("av", {}))
    data = ImmersiveDashboardData(store, await store.async_load() or {}, script_url, manager)
    entry.runtime_data = data
    manager.refresh()

    # Loaded on every page, so the card also works on normal dashboards.
    frontend.add_extra_js_url(hass, script_url)
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="immersive-dashboard-panel",
        frontend_url_path=PANEL_URL,
        module_url=script_url,
        sidebar_title=entry.options.get(CONF_SIDEBAR_TITLE, DEFAULT_SIDEBAR_TITLE),
        sidebar_icon="mdi:home-variant",
    )

    @callback
    def _registry_updated(event: Event[er.EventEntityRegistryUpdatedData]) -> None:
        if event.data["action"] != "update":
            return
        changes = event.data["changes"]
        if "entity_id" in changes:
            old, new = changes["entity_id"], event.data["entity_id"]
            settings = renamed(data.settings, old, new)
            if settings != data.settings:
                manager.rename(old, new)
                data.settings = settings
                store.async_delay_save(lambda: data.settings, 1)
        if changes.keys() & {"name", "entity_id", "area_id", "device_id"}:
            _refresh(hass, data)

    @callback
    def _device_updated(event: Event[dr.EventDeviceRegistryUpdatedData]) -> None:
        # Entities without a room of their own are in the room of their device.
        if event.data["action"] == "update" and "area_id" in event.data["changes"]:
            _refresh(hass, data)

    entry.async_on_unload(
        hass.bus.async_listen(er.EVENT_ENTITY_REGISTRY_UPDATED, _registry_updated)
    )
    entry.async_on_unload(
        hass.bus.async_listen(dr.EVENT_DEVICE_REGISTRY_UPDATED, _device_updated)
    )
    entry.async_on_unload(manager.stop)
    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    entry.async_on_unload(entry.add_update_listener(_options_updated))
    # Pages that stayed open while the integration was reloaded.
    async_dispatcher_send(hass, SIGNAL_CHANGED)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ImmersiveDashboardConfigEntry) -> bool:
    """Remove the page."""
    if not await hass.config_entries.async_unload_platforms(entry, PLATFORMS):
        return False
    frontend.async_remove_panel(hass, PANEL_URL)
    frontend.remove_extra_js_url(hass, entry.runtime_data.script_url)
    return True


async def async_remove_entry(hass: HomeAssistant, entry: ImmersiveDashboardConfigEntry) -> None:
    """Delete the settings together with the integration."""
    await Store(hass, STORAGE_VERSION, DOMAIN).async_remove()


async def _options_updated(hass: HomeAssistant, entry: ImmersiveDashboardConfigEntry) -> None:
    await hass.config_entries.async_reload(entry.entry_id)


@callback
def _refresh(hass: HomeAssistant, data: ImmersiveDashboardData) -> None:
    """Bring the services, their switches and every open page up to date."""
    data.manager.refresh()
    async_dispatcher_send(hass, SIGNAL_SERVICES)
    async_dispatcher_send(hass, SIGNAL_CHANGED)


def _script_digest() -> str:
    return hashlib.sha256((_FRONTEND / _SCRIPT).read_bytes()).hexdigest()[:12]


@callback
def _loaded_data(hass: HomeAssistant) -> ImmersiveDashboardData | None:
    entries = hass.config_entries.async_loaded_entries(DOMAIN)
    return entries[0].runtime_data if entries else None


@callback
def _payload(hass: HomeAssistant, data: ImmersiveDashboardData) -> dict[str, Any]:
    """Return the settings, plus the names users gave to their entities.

    The frontend only gets names already combined with the device name, which reads
    badly on this page ("112 RL4 Table" instead of "Table").
    """
    names = {
        entity.entity_id: entity.name
        for entity in er.async_get(hass).entities.values()
        if entity.name and not entity.disabled
    }
    return {"settings": data.settings, "names": names, "services": data.manager.describe()}


@websocket_api.websocket_command({vol.Required("type"): "immersive_dashboard/subscribe"})
@callback
def _ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Send the settings now and after every change."""
    if _loaded_data(hass) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Immersive Dashboard is not set up")
        return

    @callback
    def _send() -> None:
        if (data := _loaded_data(hass)) is None:
            return
        connection.send_message(websocket_api.event_message(msg["id"], _payload(hass, data)))

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_CHANGED, _send
    )
    connection.send_result(msg["id"])
    _send()


@websocket_api.websocket_command(
    {vol.Required("type"): "immersive_dashboard/update", vol.Required("settings"): dict}
)
@websocket_api.require_admin
@websocket_api.async_response
async def _ws_update(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Replace the given settings and keep the others."""
    if (data := _loaded_data(hass)) is None:
        connection.send_error(msg["id"], websocket_api.ERR_NOT_FOUND, "Immersive Dashboard is not set up")
        return
    try:
        data.settings = merge(data.settings, msg["settings"])
    except vol.Invalid as err:
        connection.send_error(msg["id"], websocket_api.ERR_INVALID_FORMAT, str(err))
        return
    await data.store.async_save(data.settings)
    connection.send_result(msg["id"])
    _refresh(hass, data)
