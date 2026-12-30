"""Tests for the rules of audio and video services. Run with: python -m unittest discover -s tests"""

import importlib.util
from pathlib import Path
import sys
import unittest

import voluptuous as vol

_DIR = Path(__file__).parents[1] / "custom_components" / "immersive_dashboard"


def _load(name: str):
    spec = importlib.util.spec_from_file_location(f"immersive_dashboard_{name}", _DIR / f"{name}.py")
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module


av = _load("av")
settings = _load("settings")

APPLE, GAME = "media_player.apple_tv", "media_player.game"
RECEIVER, TV, MATRIX, KITCHEN = "media_player.receiver", "dev_tv", "media_player.matrix", "media_player.kitchen"
ROOMS = {APPLE: "rack", GAME: "rack", RECEIVER: "rack", TV: "living", KITCHEN: "kitchen"}


def cable(start: str, end: str, wanted: str | None = None) -> dict:
    return {"from": start, "to": end, "input": wanted}


class DeriveTest(unittest.TestCase):
    def test_follows_the_cables_to_the_room_of_the_last_device(self) -> None:
        found = av.derive(
            {"connections": [cable(APPLE, RECEIVER, "STB"), cable(GAME, RECEIVER, "GAME"), cable(RECEIVER, TV, "HDMI 2")]},
            ROOMS.get,
        )
        self.assertEqual([s.key for s in found], [f"{APPLE}@living", f"{GAME}@living"])
        self.assertEqual(found[0].steps, ((APPLE, None), (RECEIVER, "STB"), (TV, "HDMI 2")))
        self.assertEqual(found[1].input_of(RECEIVER), "GAME")

    def test_a_shared_matrix_gives_one_service_per_room(self) -> None:
        found = av.derive(
            {"connections": [cable(APPLE, MATRIX, "1"), cable(MATRIX, TV, "A"), cable(MATRIX, KITCHEN, "B")]}, ROOMS.get
        )
        self.assertEqual({s.room: s.devices for s in found}, {"living": (APPLE, MATRIX, TV), "kitchen": (APPLE, MATRIX, KITCHEN)})

    def test_picture_and_sound_going_different_ways_in_one_room_are_one_service(self) -> None:
        rooms = {TV: "living", RECEIVER: "living"}
        (found,) = av.derive({"connections": [cable(APPLE, TV, "1"), cable(APPLE, RECEIVER, "CD")]}, rooms.get)
        self.assertEqual(set(found.devices), {APPLE, TV, RECEIVER})

    def test_loops_end_and_missing_rooms_are_kept(self) -> None:
        found = av.derive({"connections": [cable(APPLE, RECEIVER), cable(RECEIVER, TV), cable(TV, RECEIVER, "ARC")]}, lambda _: None)
        self.assertEqual([s.key for s in found], [f"{APPLE}@_none"])
        self.assertEqual(av.derive({}, ROOMS.get), [])


class SwitchTest(unittest.TestCase):
    def setUp(self) -> None:
        self.apple = av.Service("a", APPLE, "living", ((APPLE, None), (RECEIVER, "STB"), (TV, "HDMI 2")))
        self.game = av.Service("g", GAME, "living", ((GAME, None), (RECEIVER, "GAME"), (TV, "HDMI 2")))

    def test_switching_keeps_what_both_services_use(self) -> None:
        self.assertEqual(av.conflicts(self.game, [self.apple, self.game]), [self.apple])
        self.assertEqual(av.no_longer_needed([self.apple], [self.game]), [APPLE])
        self.assertEqual(av.no_longer_needed([self.apple], []), [APPLE, RECEIVER, TV])

    def test_other_rooms_only_conflict_over_an_input(self) -> None:
        same = av.Service("k", APPLE, "kitchen", ((APPLE, None), (RECEIVER, "STB"), (KITCHEN, None)))
        other = av.Service("k", GAME, "kitchen", ((GAME, None), (RECEIVER, "GAME"), (KITCHEN, None)))
        self.assertEqual(av.conflicts(same, [self.apple]), [])
        self.assertEqual(av.conflicts(other, [self.apple]), [self.apple])
        self.assertEqual(av.no_longer_needed([self.apple], [same]), [TV])


class SettingsTest(unittest.TestCase):
    def test_accepts_everything_the_page_sends(self) -> None:
        patch = {
            "av": {
                "connections": [cable(APPLE, RECEIVER, "STB/DVR"), cable(RECEIVER, TV, "HDMI 3")],
                "devices": {
                    TV: {"name": "TV", "room": "living", "on": "button.on", "off": "button.off", "inputs": [{"name": "HDMI 3", "run": "button.h3"}], "wait": 8, "mute": None},
                    RECEIVER: {"wait": 2.5, "keep_on": True},
                },
                "services": {f"{APPLE}@living": {"name": "Apple TV", "icon": "appletv", "volume": RECEIVER, "run_on": "scene.film", "run_off": None}},
            }
        }
        self.assertEqual(settings.merge({}, patch), patch)

    def test_rejects_impossible_cables_and_commands(self) -> None:
        for bad in (
            {"connections": [cable(APPLE, APPLE)]},
            {"connections": [cable(APPLE, "dev_unknown")]},
            {"connections": [cable("light.a", APPLE)]},
            {"devices": {"dev_a": {"on": "lock.front_door"}}},
            {"devices": {"dev_a": {"wait": 999}}},
        ):
            with self.subTest(bad=bad), self.assertRaises(vol.Invalid):
                settings.merge({}, {"av": bad})

    def test_renaming_an_entity_changes_it_everywhere(self) -> None:
        old = {"hidden": [APPLE, f"{APPLE}_2"], "av": {"connections": [cable(APPLE, RECEIVER)], "services": {f"{APPLE}@living": {"name": APPLE + " x"}}}}
        new = av.renamed(old, APPLE, "media_player.new")
        self.assertEqual(new["hidden"], ["media_player.new", f"{APPLE}_2"])
        self.assertEqual(new["av"]["connections"][0]["from"], "media_player.new")
        self.assertEqual(list(new["av"]["services"]), ["media_player.new@living"])
        self.assertEqual(new["av"]["services"]["media_player.new@living"]["name"], APPLE + " x")


if __name__ == "__main__":
    unittest.main()
