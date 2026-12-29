"""Tests for the settings rules. Run with: python -m unittest discover -s tests"""

import importlib.util
from pathlib import Path
import unittest

import voluptuous as vol

_PATH = Path(__file__).parents[1] / "custom_components" / "immersive_dashboard" / "settings.py"
_SPEC = importlib.util.spec_from_file_location("immersive_dashboard_settings", _PATH)
settings = importlib.util.module_from_spec(_SPEC)
_SPEC.loader.exec_module(settings)


class MergeTest(unittest.TestCase):
    def test_replaces_only_the_given_keys(self) -> None:
        current = {"title": "Home", "hidden": ["light.a", "light.b"]}
        self.assertEqual(
            settings.merge(current, {"hidden": ["light.b"]}),
            {"title": "Home", "hidden": ["light.b"]},
        )
        self.assertEqual(current["hidden"], ["light.a", "light.b"])

    def test_accepts_everything_the_page_sends(self) -> None:
        patch = {
            "title": None,
            "language": "pt",
            "home_image": "/api/image/serve/abc/512x512",
            "rooms": {"order": ["living", "_none"], "shown": {"living": True}},
            "order": ["light.a"],
            "scenes": {"1": {"image": None, "hidden": False}},
            "scene_order": ["1", "scene.hue"],
        }
        self.assertEqual(settings.merge({}, patch), patch)

    def test_rejects_unknown_keys_and_bad_values(self) -> None:
        for patch in (
            {"unknown": 1},
            {"hidden": "light.a"},
            {"home_image": "javascript:alert(1)"},
            {"home_image": "//example.com/a.jpg"},
            {"rooms": {"shown": {"living": "yes"}}},
            {"title": "x" * 81},
            {"language": "xx"},
        ):
            with self.subTest(patch=patch), self.assertRaises(vol.Invalid):
                settings.merge({}, patch)


if __name__ == "__main__":
    unittest.main()
