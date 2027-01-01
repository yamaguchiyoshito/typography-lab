# Typography Lab の改修ルール

文字表現を描く静的サイト（`docs/`）と、それを包むMacアプリ（`mac/`）。ビルドなし・実行時の依存なし。

## 守ること

- GitHub Pagesの公開ルートは `docs/`。HTML/JS/CSSがそのまま動く構造を保つ。HTMLの名前と場所は変えない（共有リンクが切れる）。
- 技法のIDは変更・再利用しない。新しいIDは登録済み最大ID+1。
- 以前の共有リンクは同じ見た目で開く。選択肢から外すときも、IDと描画は残す。
- ジャケットは全体を元の縦横比で見せる。切り抜き・拡大・変形をしない。
- ブラウザに入力した文字・画像に外部通信やトラッキングを追加しない。
- GIFは時間をサンプリングして動的/静的を判定し、静的ならランダムなパラメータを滑らかに往復させる。設定復元とキャンセルを壊さない。

## どこを直すか（`docs/js/`）

| 直したいもの | ファイル |
|---|---|
| 技法の説明と描画 | `techniques/NN-*.js`（一緒に置く。既存カテゴリを優先） |
| 文字組み・レイアウト | `layout-presets.js`（一覧）、`editorial-layouts.js`、`layout-engine.js`（描画） |
| Art Direction | `art-directions.js`（意図）→ `art-compositions.js`（技法と範囲）、`art-looks.js`（色と書体）、`art-select.js`（選択） |
| Art Directionの描画 | `art-painter.js` が、ほかの `art-*.js` を呼ぶ |
| ジャケットの配置・地・透かし | `jacket-layouts.js`（一覧と置き場）、`jacket-grounds.js`、`jacket-veils.js`、`jacket-render.js`（全体の描画） |
| 背景 | `background-presets.js`、`background-expansion.js`、`music-backgrounds.js`（音楽・ジャケットの色） |
| 音楽連動で何を出すか（頻度・組合せ） | `theater-music.js` の `musicArtworkPrepare` |
| ジャケットから作る配色 | `theater-music-visuals.js` |
| 書体の一覧・使い分け | `local-font-family.js`、`theater-fonts.js` |
| Theaterの画面 | `theater.html`、`theater.js`、`theater-*.js` |
| 実験室の画面と共有の描画処理 | `lab.html`、`app.js`、`lab-ui.js`、`renderer.js` |
| 共有リンク | `share-code.js` |

- **Theaterは自分では描かない。** 見えない枠で `lab.html` を開き、`theater-render-bridge.js` を通して描かせる。
- 全スクリプトは一つのグローバルスコープを共有する。トップレベルの名前は重複させない。
- 仕様の詳細は `README.md`。見出しで探す。

## 一緒に直すもの

`docs/` を直したら、次を必ず実行する。

    npm run sync     生成物を全部そろえる（scriptタグ、?v=、design/ART_DIRECTION.md、拡張機能のzip）
    npm run check    数秒。直し忘れを、直す場所つきで知らせる

- `?v=` と、HTMLの `BEGIN SCRIPTS` 〜 `END SCRIPTS` は手で書かない。競合したら、どちらか一方を採って `npm run sync`。
- JSファイルを足す・消すときは、`scripts/pages.mjs` の読み込み順だけを直す。`techniques/` は自動で入る。
- 画面の日本語を変えたら `mac/words.json`（英・韓・繁体字）。新しい言葉の訳し忘れは `tests/mac-shell.cjs` が見つける。
- 仕様が変わったら `README.md` の該当する節。

## 確かめ方

- 試験は1本ずつ独立している：`node tests/<名前>.cjs`（Playwright）。まず関係する名前のものを走らせる。`theater-jacket*`、`theater-music*`、`art-*`、`layout*`、`mac-shell` など。
- 仕上げに全部を走らせる。4本まで並列にできる。

      ls tests/*.cjs tests/*.py | xargs -P4 -I{} sh -c 'case {} in *.py) python3 {};; *) node {};; esac >/dev/null 2>&1 || echo "失敗 {}"'

- 技法を増やしたら、台帳の連続性・既存の描画・スライダー・PNG/GIF保存を検証する。
- 見た目を変えたら、描いた画像を自分の目で見る。数値の試験だけで終わらせない。
