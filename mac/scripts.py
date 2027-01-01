"""Writes the scripts of docs/tools/music-bridge.py to a folder, for the app."""
import importlib.util
import json
import sys
from pathlib import Path

source = Path(__file__).resolve().parent.parent / "docs/tools/music-bridge.py"
spec = importlib.util.spec_from_file_location("bridge", source)
bridge = importlib.util.module_from_spec(spec)
spec.loader.exec_module(bridge)

folder = Path(sys.argv[1])
folder.mkdir(parents=True, exist_ok=True)
scripts = {"now": bridge.SCRIPT, "now-Spotify": bridge.SPOTIFY_SCRIPT}
for name, apps in (("control", ("Music", "iTunes")), ("control-Spotify", ("com.spotify.client",))):
    scripts[name] = "var APPS = " + json.dumps(apps) + ";" + bridge.CONTROL_SCRIPT
for app in ("Music", "iTunes"):
    scripts["artwork-" + app] = bridge.ART_SCRIPT.replace("APP_NAME", app)
for name, text in scripts.items():
    (folder / (name + ".txt")).write_text(text, encoding="utf-8")
