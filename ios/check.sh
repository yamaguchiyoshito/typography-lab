#!/bin/sh
# ios/check.sh Theater.app FOLDER [iPad|iPhone]: plays two made-up songs in the
# simulator, then starts without a song in two languages. Needs Xcode.
set -eu
app=$1 out=$2 id=io.github.yamaguchiyoshito.theater bad=0
device() { xcrun simctl list devices available | grep -E "$1" | tail -1 | grep -oE '[0-9A-F]{8}(-[0-9A-F]{4}){3}-[0-9A-F]{12}'; }
# A simulator which has only just started may refuse the first time.
start() { for again in 1 2 3; do xcrun simctl launch "$@" && return; sleep 8; stopped; done; return 1; }
# Why the app stopped: the reason and the first calls of the newest report.
stopped() {
 for file in $(ls -t "$HOME"/Library/Logs/DiagnosticReports/Theater-*.ips 2>/dev/null | head -1); do
  python3 - "$file" <<'END'
import json, sys
report = json.loads(open(sys.argv[1]).read().split("\n", 1)[1])
print(report.get("exception"), report.get("termination"), report.get("asi"))
for thread in [report.get("lastExceptionBacktrace") or [], *[t["frames"] for t in report["threads"] if t.get("triggered")]]:
    for frame in thread[:25]:
        print(" ", report["usedImages"][frame["imageIndex"]].get("name"), frame.get("symbol"), frame.get("sourceFile"), frame.get("sourceLine"))
END
  rm "$file"
 done
}
for kind in ${3:-iPad iPhone}; do
 case $kind in iPad) at=$(device 'iPad (Air|Pro) 11');; *) at=$(device 'iPhone 1[67] (Pro )?\(');; esac
 mkdir -p "$out/$kind"
 xcrun simctl boot "$at" || true
 xcrun simctl bootstatus "$at" -b >/dev/null
 xcrun simctl install "$at" "$app"
 SIMCTL_CHILD_NOTES=1 start --stdout="$(cd "$out/$kind" && pwd)/notes.txt" "$at" $id --check -AppleLanguages "(ja-JP)"
 files=$(xcrun simctl get_app_container "$at" $id data)/Documents
 n=0; while [ ! -f "$files/report.json" ] && [ $n -lt 240 ] && xcrun simctl spawn "$at" launchctl list | grep -q $id; do sleep 2; n=$((n+2)); done
 stopped
 cp "$files"/* "$out/$kind/" || true
 cat "$out/$kind/report.json" || true
 grep -q '"good" : true' "$out/$kind/report.json" || { echo "$kind: not good" >&2; bad=1; xcrun simctl io "$at" screenshot "$out/$kind/stopped.png" || true; }
 cat "$out/$kind/notes.txt" || true
 [ "$(grep -c '曲目.*ジャケット: あり' "$out/$kind/notes.txt")" = 2 ] || { echo "$kind: the notes do not tell of two songs" >&2; bad=1; }
 for answer in grant revoke; do
  xcrun simctl terminate "$at" $id 2>/dev/null || true
  xcrun simctl privacy "$at" $answer media-library $id || true
  [ $answer = grant ] && language=ja-JP || language=en-US
  start "$at" $id -AppleLanguages "($language)"
  sleep 15
  xcrun simctl io "$at" screenshot "$out/$kind/$answer.png"
  xcrun simctl spawn "$at" launchctl list | grep -q $id || { echo "$kind: stopped after $answer" >&2; bad=1; }
  stopped
 done
 xcrun simctl shutdown "$at"
 # Small ones in the log as well: `ios/check.sh` of GitHub is read where its files
 # cannot be fetched. One line each: PICTURE name data.
 for picture in "$out/$kind"/*.jpg "$out/$kind"/*.png; do
  sips -Z 480 -s format jpeg -s formatOptions 50 "$picture" --out "$out/small.jpg" >/dev/null 2>&1 || continue
  echo "PICTURE $kind-$(basename "$picture") $(base64 -i "$out/small.jpg" | tr -d '\n')"
 done
 rm -f "$out/small.jpg"
done
exit $bad
