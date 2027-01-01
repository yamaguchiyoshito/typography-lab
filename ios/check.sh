#!/bin/sh
# ios/check.sh Theater.app FOLDER [iPad|iPhone]: plays two made-up songs in the
# simulator, then starts without a song in two languages. Needs Xcode.
set -eu
app=$1 out=$2 id=io.github.yamaguchiyoshito.theater bad=0
device() { xcrun simctl list devices available | grep -E "$1" | head -1 | grep -oE '[0-9A-F]{8}(-[0-9A-F]{4}){3}-[0-9A-F]{12}'; }
# A simulator which has only just started may refuse the first time.
start() {
 for again in 1 2 3; do xcrun simctl launch "$@" && return; sleep 8; done
 xcrun simctl spawn "$1" log show --last 1m --predicate "eventMessage CONTAINS '$id'" --style compact | tail -40
 return 1
}
for kind in ${3:-iPad iPhone}; do
 case $kind in iPad) at=$(device 'iPad (Air|Pro) 11');; *) at=$(device 'iPhone 1[67] \(|iPhone 1[67] Pro \(');; esac
 mkdir -p "$out/$kind"
 xcrun simctl boot "$at" || true
 xcrun simctl bootstatus "$at" -b >/dev/null
 xcrun simctl install "$at" "$app"
 start "$at" $id --check -AppleLanguages "(ja-JP)"
 files=$(xcrun simctl get_app_container "$at" $id data)/Documents
 n=0; while [ ! -f "$files/report.json" ] && [ $n -lt 300 ]; do sleep 2; n=$((n+2)); done
 cp "$files"/* "$out/$kind/" || true
 cat "$out/$kind/report.json" || true
 grep -q '"good" : true' "$out/$kind/report.json" || { echo "$kind: not good" >&2; bad=1; xcrun simctl io "$at" screenshot "$out/$kind/stopped.png" || true; }
 for answer in grant revoke; do
  xcrun simctl terminate "$at" $id 2>/dev/null || true
  xcrun simctl privacy "$at" $answer media-library $id || true
  [ $answer = grant ] && language=ja-JP || language=en-US
  start "$at" $id -AppleLanguages "($language)"
  sleep 15
  xcrun simctl io "$at" screenshot "$out/$kind/$answer.png"
 done
 xcrun simctl shutdown "$at"
done
exit $bad
