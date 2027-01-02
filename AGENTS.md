# Typography Lab の改修ルール

文字表現を描く静的サイト（`docs/`）と、それを包むMacアプリ（`mac/`）とiPad・iPhoneアプリ（`ios/`）。ビルドなし・実行時の依存なし。

## 守ること

- GitHub Pagesの公開ルートは `docs/`。HTML/JS/CSSがそのまま動く構造を保つ。HTMLの名前と場所は変えない（共有リンクが切れる）。
- 技法のIDは変更・再利用しない。新しいIDは登録済み最大ID+1。
- 以前の共有リンクは同じ見た目で開く。選択肢から外すときも、IDと描画は残す。
- ジャケットを絵として見せるときは、全体を元の縦横比で見せる。切り抜き・拡大・変形をしない。背景の素材にするとき（`jacket-drops.js`）と、大字（`jacket-windows.js`）だけは、切り取りと拡大をしてよい。
- ブラウザに入力した文字・画像に外部通信やトラッキングを追加しない。
- GIFは時間をサンプリングして動的/静的を判定し、静的ならランダムなパラメータを滑らかに往復させる。設定復元とキャンセルを壊さない。

## どこを直すか

`docs/js/` は話題ごとに1段だけ分かれ、`tests/` も同じ名前で分かれる。`docs/js/jacket/` を直したら `npm test jacket/`。

| フォルダ | 中身 | よく直すもの |
|---|---|---|
| `techniques/` | 技法の説明と描画（一緒に置く。既存カテゴリを優先） | `NN-*.js` |
| `art/` | Art Direction | `art-directions.js`（意図）→ `art-compositions.js`（技法と範囲）、`art-looks.js`（色と書体）、`art-select.js`（選択）。描画は `art-painter.js` がほかの `art-*.js` を呼ぶ |
| `jacket/` | ジャケットの配置と背景 | `jacket-layouts.js`（一覧と置き場）、`jacket-drops.js`（ジャケットを素材にした背景）、`jacket-windows.js`（色の線と大字。正方形を出さない）、`jacket-grounds.js`（紙と光の背景）、`jacket-retouch.js`（Labの技法の縁と色を、ジャケットの隣で直す）、`jacket-ornaments.js`（題名を別の技法でもう一度描く装飾）、`jacket-veils.js`（以前のリンク用）、`jacket-render.js`（全体の描画） |
| `theater/` | Theaterの画面と、音楽・YouTube・棚との連動 | `theater-music-shares.js`（**音楽連動で何がどれだけ出るか。** 全体に対する%をそのまま書く。1行変えれば、`'rest'` の行が残りを受け持つ）、`theater-music-works.js`（何と何を組み合わせて選ぶか）、`theater-music.js`（曲の受け取りと画面）、`theater-music-visuals.js`（ジャケットから作る配色）、`theater.js`（画面） |
| `layout/` | 文字組み・レイアウト・判型 | `layout-presets.js`（一覧）、`editorial-layouts.js`、`layout-engine.js`（描画） |
| `background/` | 背景 | `background-presets.js`、`music-backgrounds.js`（音楽・ジャケットの色） |
| `core/` | 全体の土台 | `renderer.js`（共有の描画処理）、`local-font-family.js`（書体の一覧）、`share-code.js`（共有リンク） |
| `lab/` | 実験室の画面 | `app.js`、`lab-ui.js` |
| `silhouette/` `lyrics/` `composition/` | 人物素材、歌詞、表現合成 | |
| `pages/` | 1ページ専用（ホーム・索引など） | |

- **Theaterは自分では描かない。** 見えない枠で `lab.html` を開き、`theater-render-bridge.js` を通して描かせる。
- 全スクリプトは一つのグローバルスコープを共有する。トップレベルの名前は重複させない。
- **見た目を変える前に `design/TASTE.md` を読む。** 何を良しとし、何をなぜ外したかが書いてある。
- 仕様の詳細は `design/`：`JACKET.md` `MUSIC.md` `THEATER.md` `ART_DIRECTION_SYSTEM.md` `LAB.md` `TECHNIQUES.md` `COMPOSITION.md`。`ART_DIRECTION.md` は自動生成なので手で直さない。

## 一緒に直すもの

`docs/` を直したら、次を必ず実行する。

    npm run sync     生成物を全部そろえる（scriptタグ、?v=、design/ART_DIRECTION.md、拡張機能のzip）
    npm run check    数秒。直し忘れを、直す場所つきで知らせる

- `?v=` と、HTMLの `BEGIN SCRIPTS` 〜 `END SCRIPTS` は手で書かない。競合したら、どちらか一方を採って `npm run sync`。
- JSファイルを足す・消すときは、`scripts/pages.mjs` の読み込み順に名前を書く（フォルダは自動で見つかる）。`techniques/` は書かなくても入る。
- 画面の日本語を変えたら `mac/words.json`（英・韓・繁体字）。新しい言葉の訳し忘れは `tests/mac/mac-shell.cjs` が見つける。`mac/` の `shell.js`・`words.json`・`Site.swift`・`Words.swift` は `ios/` も使う。
- 仕様が変わったら `design/` の該当する文書。見た目の新しい判断は `design/TASTE.md`。

## 確かめ方

最初に一度だけ `npm install` と `npx playwright install chromium`。

| 目的 | コマンド |
|---|---|
| 変更に関係する試験だけ | `npm run test:changed`（同じ名前のフォルダと、呼んでいる関数から選ぶ。全部の代わりにはならない） |
| 名前で選ぶ | `npm test jacket`、1本なら `node tests/<フォルダ>/<名前>.cjs` |
| 全部（約4分） | `npm test`。PRではGitHubが同じものを走らせる |
| 出てくる作品を並べて見る | `npm run sheet -- --title 月光 --jacket 絵のファイル` → `dist/sheet.jpg`、各作品のリンクは `dist/sheet.txt` |
| 一部の作品だけ見る | 上に `--only veil`（配置・地・背景・技法番号）、`--direction glitch`、`--jacket none` |
| 出る割合（書いた数字と、実際に出た数字を並べる） | `npm run sheet -- --shares` |
| 「この作品を直して」とリンクを渡された | `npm run sheet -- --link 'リンク'` → 絵と、技法・配置・書体の名前 |
| 以前のリンクの見た目が変わっていないか | `npm run compare` → 違うものだけ `dist/compare.jpg`（120点まで。多いときは全体から選び、省いた数を出す） |

- 見た目を変えたら `sheet` の絵を自分の目で見る。数値の試験だけで終わらせない。1枚の例だけで判断せず、題名（日本語・英語・長短）とジャケット（明・暗）を替えて見る。
- 絵に写る書体は、動かしている機械にあるものだけ。ヒラギノなどMacの書体は、ほかの機械では別の書体で写る。
- 試験を増やすときは `tests/` の同じ名前のフォルダに置くだけでよい。一覧はない。
- 技法を増やしたら、台帳の連続性・既存の描画・スライダー・PNG/GIF保存を検証する。
