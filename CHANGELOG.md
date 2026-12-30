# Changelog

## 0.1.2

Audio and video services: say how your devices are connected, and one tap turns everything on.

- **Connections:** in **Settings → Audio and video**, say what is plugged into what, for example Apple TV → receiver, HDMI 1. Each source becomes a service in the room of the last device.
- **One tap:** tapping the icon turns the devices on, selects their inputs and opens the controls. Switching to another source keeps the shared devices on. The power button turns everything off, except what another room is using.
- **Remote controls:** a swipe area, menu or back, home and play/pause for Apple TV, LG webOS, Kodi, Android TV, Roku and Samsung TVs. So far these have only been tested with simulated Apple TV, LG and Kodi devices.
- **Volume:** a slider when the output reports its volume, and + and − buttons when it does not.
- **Devices made of commands:** a TV that only exists as infrared buttons can be used too.
- Each service is also a switch, for scenes, automations and voice.
- TVs have their own icon. **Changed:** tapping the icon of a TV or Apple TV that is off now turns it on.

Restart Home Assistant after updating.

## 0.1.1

- Screenshots and simpler installation steps in the README. The integration itself works the same as 0.1.0.

## 0.1.0

First release.

- Full-screen page built automatically from your Home Assistant areas and devices, with no YAML.
- Lights, shades, climate, media, cameras and security, for the whole home or room by room.
- Create, edit, test and delete scenes on the page. They are normal Home Assistant scenes.
- Change the photo of the home, a room or a scene from the page.
- Reorder or hide rooms, devices and scenes.
- Portuguese and English.
