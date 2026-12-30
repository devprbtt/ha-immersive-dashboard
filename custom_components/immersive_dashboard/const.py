"""Constants for Immersive Dashboard."""

from typing import Final

DOMAIN: Final = "immersive_dashboard"
PANEL_URL: Final = "immersive-dashboard"
STATIC_URL: Final = "/immersive_dashboard_static"
CONF_SIDEBAR_TITLE: Final = "sidebar_title"
DEFAULT_SIDEBAR_TITLE: Final = "Casa"
# The page has to be told about new settings, and the switches about new services or states.
SIGNAL_CHANGED: Final = f"{DOMAIN}_changed"
SIGNAL_SERVICES: Final = f"{DOMAIN}_services"
