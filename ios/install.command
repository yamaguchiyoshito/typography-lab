#!/bin/bash
# Puts the app on an iPhone or iPad. Double-click it in the Finder of a Mac, or
#   ios/install.command          build, install, open
#   ios/install.command notes    only open what is installed, and write down how it does
# Each step says what is missing and how to mend it; then run it once more. The Xcode
# project is not changed: the account and the name of the app are given to the build.
set -eu
cd "$(dirname "$0")"
work=dist/work
mkdir -p "$work"
step() { printf '\n● %s\n' "$1"; }
stop() { printf '\n■ %s\n' "$1"; shift; [ $# -eq 0 ] || printf '  %s\n' "$@"; printf '\n直したら、もう一度このファイルを開いてください。\n'; exit 1; }
# pick FILE: lines of "value<tab>words"; the only one, or the one which is chosen.
pick() {
 if [ "$(wc -l < "$1")" -eq 1 ]; then cut -f1 "$1"; return; fi
 cut -f2 "$1" | awk '{print "  " NR ". " $0}' >&2
 printf '番号を入れてEnter: ' >&2
 read -r n || return 1
 case $n in ''|*[!0-9]*) return 1;; esac
 sed -n "${n}p" "$1" | cut -f1 | grep .
}

[ "$(uname)" = Darwin ] || stop 'Macで実行してください。'

step 'Xcode'
# The command line tools alone cannot build for a phone; Xcode may be there beside them.
if ! xcodebuild -version > "$work/xcode" 2>/dev/null; then
 export DEVELOPER_DIR=${XCODE:-/Applications/Xcode.app}/Contents/Developer
 xcodebuild -version > "$work/xcode" 2>/dev/null || { open 'macappstore://apps.apple.com/app/id497799835' || true; stop 'Xcodeが入っていません。' 'App Storeを開いたので、Xcodeを入れて一度起動し、iOSの部品も入れてください（合わせて10GB以上）。'; }
fi
version=$(sed -n 's/^Xcode //p' "$work/xcode")
[ "${version%%.*}" -ge 16 ] || stop "Xcode $version は古すぎます。" 'App StoreでXcodeを16以降にしてください。'
xcodebuild -checkFirstLaunchStatus >/dev/null 2>&1 || { open -a Xcode || true; stop 'Xcodeの最初の準備が終わっていません。' '開いたXcodeで使用許諾に同意し、部品の追加が終わるまで待ってください。'; }
echo "  $version"

step 'iPhone・iPad'
# One line each: what it waits for, its two numbers, its name. The state "-" is ready.
devices() {
 xcrun devicectl list devices --json-output "$work/devices.json" >/dev/null 2>&1 || return 0
 python3 -I - "$work/devices.json" <<'END'
import json, sys
for d in json.load(open(sys.argv[1]))["result"]["devices"]:
    hard, soft, link = (d.get(k) or {} for k in ("hardwareProperties", "deviceProperties", "connectionProperties"))
    if hard.get("platform") not in ("iOS", "iPadOS") or hard.get("reality", "physical") != "physical": continue
    system = str(soft.get("osVersionNumber") or "")
    state = ("trust" if link.get("pairingState") != "paired" else
             "away" if link.get("tunnelState") == "unavailable" else
             "old" if system.split(".")[0].isdigit() and int(system.split(".")[0]) < 17 else
             "mode" if soft.get("developerModeStatus") == "disabled" else "-")
    print(state, d["identifier"], hard.get("udid") or d["identifier"], "%s（%s、%s）" % (soft.get("name") or "端末", hard.get("marketingName") or hard.get("deviceType") or "iOS", system), sep="\t")
END
}
wait=${WAIT:-120} asked=
while :; do
 devices > "$work/devices"
 grep "^-	" "$work/devices" > "$work/ready" && break
 state=$(cut -f1 "$work/devices" | grep -v away | head -1 || true)
 case $state in
  old) stop 'この端末のシステムは古すぎます。' 'iOS・iPadOS 17以降が要ります。';;
  mode) stop '端末のデベロッパモードが切れています。' '端末の 設定 → プライバシーとセキュリティ → デベロッパモード（一番下）を入れ、再起動のあと「オンにする」を押してください。' '項目がないときは、ケーブルでつないだままXcodeを一度開くと出ます。';;
  trust) hint='端末のロックを外し、「このコンピュータを信頼」を押してください。';;
  *) hint='端末をケーブルでつなぎ、ロックを外してください（2回目からは同じWi-Fiでもつながります）。';;
 esac
 [ "$asked" = "$hint" ] || { echo "  $hint"; asked=$hint; }
 [ "$wait" -gt 0 ] || stop '端末が見つかりません。' "$hint"
 sleep 3; wait=$((wait-3))
done
awk -F'\t' '{print $2 "\t" $4}' "$work/ready" > "$work/list"
device=$(pick "$work/list") || stop '端末が選ばれませんでした。'
udid=$(awk -F'\t' -v d="$device" '$2==d {print $3}' "$work/ready")
echo "  $(awk -F'\t' -v d="$device" '$2==d {print $4}' "$work/ready")"

open_app() { xcrun devicectl device process launch --terminate-existing --device "$device" "$1" > "$work/launch.log" 2>&1; }
notes() {
 step '確認の記録（やめるときは Control + C）'
 echo '  端末の「ミュージック」で曲を流してください。10曲で結果を出し、5分ごとに熱と電池を書きます。'
 DEVICECTL_CHILD_NOTES=1 xcrun devicectl device process launch --console --terminate-existing --device "$device" "$1" 2>&1 | tee dist/notes.txt || true
 echo "  記録: $(pwd)/dist/notes.txt"
}
if [ "${1:-}" = notes ]; then
 [ -f dist/name ] || stop 'まだ入れていません。' '先に、何も付けずに実行してください。'
 notes "$(cat dist/name)"
 exit 0
fi

step 'Apple ID'
defaults export com.apple.dt.Xcode - > "$work/xcode.plist" 2>/dev/null || true
python3 -I - "$work/xcode.plist" > "$work/teams" <<'END' || true
import plistlib, sys
teams = {}
def walk(v):
    if isinstance(v, dict):
        if isinstance(v.get("teamID"), str):
            teams[v["teamID"]] = "%s（%s）" % (v.get("teamName") or v["teamID"], "無料: 7日で期限" if v.get("isFreeProvisioningTeam") else "有料: 1年で期限")
        for x in v.values(): walk(x)
    elif isinstance(v, list):
        for x in v: walk(x)
walk({k: v for k, v in plistlib.load(open(sys.argv[1], "rb")).items() if k.startswith("IDEProvisioningTeam")})
for id, words in teams.items(): print(id, words, sep="\t")
END
[ -s "$work/teams" ] || { open -a Xcode || true; stop 'XcodeにApple IDが入っていません。' '開いたXcodeの 設定（⌘,）→ Accounts（または Apple Accounts）→ ＋ で、自分のApple IDを入れてください。無料のものでかまいません。'; }
team=$(cat dist/team 2>/dev/null || true)
grep -q "^$team	" "$work/teams" && [ -n "$team" ] || team=$(pick "$work/teams") || stop 'Apple IDが選ばれませんでした。'
echo "$team" > dist/team
echo "  $(awk -F'\t' -v t="$team" '$1==t {print $2}' "$work/teams")"
# A name of its own for each account: the same name cannot belong to two.
name=io.github.yamaguchiyoshito.theater.$(echo "$team" | tr '[:upper:]' '[:lower:]')

step "組み立て（$(git log -1 --format='%cd の版' --date=format:'%-m月%-d日 %H:%M' 2>/dev/null || echo 'いまの版')。初回は数分）"
if ! xcodebuild -project Theater.xcodeproj -scheme Theater -configuration Release -destination "id=$udid" -derivedDataPath dist/build \
  -allowProvisioningUpdates -allowProvisioningDeviceRegistration DEVELOPMENT_TEAM="$team" PRODUCT_BUNDLE_IDENTIFIER="$name" -quiet build > "$work/build.log" 2>&1; then
 why() { grep -qiE "$1" "$work/build.log"; }
 if why 'developer mode'; then stop '端末のデベロッパモードが切れています。' '端末の 設定 → プライバシーとセキュリティ → デベロッパモード を入れてください。'
 elif why 'is not installed|download.*platform'; then stop 'XcodeにiOSの部品がありません。' 'ターミナルで xcodebuild -downloadPlatform iOS を実行するか、Xcodeの 設定 → Components でiOSを入れてください。'
 elif why 'no account|session has expired|unable to log in|authentication'; then open -a Xcode || true; stop 'XcodeのApple IDに入り直す必要があります。' '開いたXcodeの 設定 → Accounts で、Apple IDに入り直してください。'
 elif why 'maximum.*(app id|application)'; then stop '無料のApple IDで作れる名前の数（7日で10個）を使い切っています。' '7日待つか、ほかのApple IDを使ってください（dist/team を消すと選び直せます）。'
 elif why 'errSecInternalComponent|user interaction is not allowed'; then stop 'Macの鍵を使う許可が出ていません。' '鍵の確認が出たら、Macのパスワードを入れて「常に許可」を押してください。'
 elif why 'agreement'; then stop 'Appleの新しい規約への同意が要ります。' 'https://developer.apple.com/account を開いて同意してください。'
 fi
 grep -E 'error:' "$work/build.log" | sort -u | tail -5 || tail -15 "$work/build.log"
 stop '組み立てられませんでした。' "くわしい記録: $(pwd)/$work/build.log"
fi
app=dist/build/Build/Products/Release-iphoneos/Theater.app

step '端末へ入れる'
if ! xcrun devicectl device install app --device "$device" "$app" > "$work/install.log" 2>&1; then
 tail -5 "$work/install.log"
 grep -qi 'maximum number' "$work/install.log" && stop '無料のApple IDで入れられるアプリは、1台に3つまでです。' '同じ方法で入れたほかのアプリを、端末から一つ消してください。'
 stop '端末へ入れられませんでした。' '端末のロックを外し、ケーブルをつなぎ直してください。'
fi
echo "$name" > dist/name
security cms -D -i "$app/embedded.mobileprovision" > "$work/profile.plist" 2>/dev/null && python3 -I - "$work/profile.plist" <<'END' || true
import datetime, plistlib, sys
end = plistlib.load(open(sys.argv[1], "rb"))["ExpirationDate"].replace(tzinfo=datetime.timezone.utc).astimezone()
print("  使える期限: %d月%d日 %02d:%02d。切れたら、もう一度このファイルを開けば入れ直せます。" % (end.month, end.day, end.hour, end.minute))
END

step '開く'
until open_app "$name"; do
 if grep -qiE 'trust|signature|entitlement' "$work/launch.log"; then echo '  端末の 設定 → 一般 → VPNとデバイス管理 で、自分のApple IDを「信頼」してください（初回だけ）。'
 elif grep -qi 'lock' "$work/launch.log"; then echo '  端末のロックを外してください。'
 else tail -5 "$work/launch.log"; stop '開けませんでした。' '端末の画面でTheaterを押してみてください。アプリは入っています。'; fi
 printf '  できたらEnter: '
 read -r _ || stop '開く前に終わりました。' 'アプリは入っています。'
done
printf '\n✓ 入りました。端末でミュージックへのアクセスを許可し、曲を流してください。\n'
if [ -t 0 ]; then
 printf '\n続けて、曲名とジャケットが出るかを記録しますか？ はい = y、いいえ = Enter: '
 read -r answer || answer=
 case $answer in y|Y|ｙ|はい) notes "$name";; esac
fi
