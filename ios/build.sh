#!/bin/sh
# A step of the Xcode project: puts the page of docs/ and the scripts of the Mac
# app, as they are, into the app.
set -eu
here=$(cd "$(dirname "$0")" && pwd)
to="$TARGET_BUILD_DIR/$UNLOCALIZED_RESOURCES_FOLDER_PATH"
rm -rf "$to/site"
mkdir -p "$to/site/assets"
cp "$here/../docs/theater.html" "$here/../docs/lab.html" "$here/../docs/favicon.svg" "$to/site/"
cp -R "$here/../docs/js" "$here/../docs/css" "$to/site/"
cp -R "$here/../docs/assets/fonts" "$to/site/assets/"
cp "$here/../mac/shell.js" "$here/../mac/words.json" "$here/touch.js" "$to/"
cp "$here/../mac/icon.png" "$to/cover.png"
