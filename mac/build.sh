#!/bin/sh
# Builds mac/dist/Theater.app out of docs/ and mac/. Needs macOS 13 and Apple's
# command line tools (xcode-select --install); Xcode itself is not needed.
set -eu
cd "$(dirname "$0")"
[ "$(uname)" = Darwin ] || { echo "macOSで実行してください" >&2; exit 1; }
command -v swiftc >/dev/null || { echo "先に xcode-select --install を実行してください" >&2; exit 1; }
app=dist/Theater.app
rm -rf dist
mkdir -p "$app/Contents/MacOS" "$app/Contents/Resources/site/assets" dist/work

for arch in arm64 x86_64; do
 swiftc -O -swift-version 5 -target "$arch-apple-macos13.0" -o "dist/work/$arch" Sources/*.swift
done
lipo -create dist/work/arm64 dist/work/x86_64 -output "$app/Contents/MacOS/Theater"

# The page as it is on the web, and the scripts of the bridge: one source each.
cp ../docs/theater.html ../docs/lab.html ../docs/favicon.svg "$app/Contents/Resources/site/"
cp -R ../docs/js ../docs/css "$app/Contents/Resources/site/"
cp -R ../docs/assets/fonts "$app/Contents/Resources/site/assets/"
PYTHONDONTWRITEBYTECODE=1 python3 scripts.py "$app/Contents/Resources/scripts"
cp shell.js words.json icon.png languages/help.css "$app/Contents/Resources/"
cp -R languages/*.lproj "$app/Contents/Resources/"
cp Info.plist "$app/Contents/"

icons=dist/work/Theater.iconset
mkdir -p "$icons"
# Small ones show the picture larger, or its letter is lost.
for size in 16 32 128 256 512; do
 icon=icon.png; [ $size -gt 32 ] || icon=icon-small.png
 sips -z $size $size $icon --out "$icons/icon_${size}x$size.png" >/dev/null
 sips -z $((size*2)) $((size*2)) $icon --out "$icons/icon_${size}x$size@2x.png" >/dev/null
done
iconutil -c icns "$icons" -o "$app/Contents/Resources/Theater.icns"

codesign --force --sign - "$app"
rm -rf dist/work
echo "できました: $(pwd)/$app"
