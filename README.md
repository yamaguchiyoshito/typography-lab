# Typography Lab

1539種類の文字表現を選択し、入力文字、配色、2つのパラメータをリアルタイムに調整する実験室。

- トップページ: https://yamaguchiyoshito.github.io/typography-lab/
- [Art Direction Library](https://yamaguchiyoshito.github.io/typography-lab/art-direction/) はHIP HOPのMVを中心に演出748方向・797作品・図版820枚を収録した独立の資料集です。[新着500方向（319〜818）](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#319-818)と[新着500作品](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#works-319-818)を16テーマから探せます。[新着の比較](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#pairs-319-818)では、各方向を既存の代表作と並べます。[全600組の比較](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#pairs)には従来の100組も含みます。既存の収録範囲は [71〜82](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#71-82)、[83〜94](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#new)、[95〜106](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#95-106)、[107〜118](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#107-118)、[119〜218](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#119-218)、[219〜318](https://yamaguchiyoshito.github.io/typography-lab/art-direction/#219-318)です。
- [HIP HOP タイムライン](https://yamaguchiyoshito.github.io/typography-lab/art-direction/timeline.html) は1973〜2026年の46の節目と全1,497作品を地域別にたどる独立ページです。[日本の全715作品](https://yamaguchiyoshito.github.io/typography-lab/art-direction/timeline.html#japan)は国内10区分に展開します。[第2集100作品（JP101〜JP200）](https://yamaguchiyoshito.github.io/typography-lab/art-direction/timeline.html#japan-101-200)と[初回100作品（JP001〜JP100）](https://yamaguchiyoshito.github.io/typography-lab/art-direction/timeline.html#japan-100)に加えて、[追加500作品（JP201〜JP700）](https://yamaguchiyoshito.github.io/typography-lab/art-direction/timeline.html#japan-201-700)を収録しました。700作品はタイムライン独自の収録で、日本の15作品を含む797作品はライブラリと画像・作品情報を共用します。
- 実験室: https://yamaguchiyoshito.github.io/typography-lab/lab.html — パラメータ調整・全画面・PNG/GIF保存。旧 `index.html?tech=...` リンクは引き継ぎます。
- 技法索引: https://yamaguchiyoshito.github.io/typography-lab/catalog.html — 別タブで全技法を全幅の実描画サムネイル・件数付きカテゴリ選択・横断タグ・キーワード・並び順で検索し、番号指定で実験室へ移動。
- 組合せギャラリー: https://yamaguchiyoshito.github.io/typography-lab/explore.html — 文字列と配色を直接変更して実描画を見比べる（初期文字列：I told you 響くbeats K to da M、1〜8列の列数選択）。全61配色を文字色・背景色の見本から選択。カテゴリ、無限スクロール、シャッフルで全1524技法を探索。選択内容をURLフラグメントで実験室へ引き継ぐ。
- 入力文字・GIF・PNGはサーバーへ送信しない。マイク入力のある技法は任意の許可が必要

## 仕様の文書

| 知りたいこと | 文書 |
|---|---|
| どこを直すか・確かめ方（人にもAIにも） | [AGENTS.md](AGENTS.md) |
| 見た目の判断の基準と、外したものの理由 | [design/TASTE.md](design/TASTE.md) |
| Theaterの画面・再生・棚・短いリンク | [design/THEATER.md](design/THEATER.md) |
| Apple Music・Spotify・YouTube・歌詞との連動 | [design/MUSIC.md](design/MUSIC.md) |
| ジャケットの配置・背景・配色 | [design/JACKET.md](design/JACKET.md) |
| Art Directionの仕組み／各方向の規則 | [design/ART_DIRECTION_SYSTEM.md](design/ART_DIRECTION_SYSTEM.md)／[design/ART_DIRECTION.md](design/ART_DIRECTION.md) |
| 実験室の操作・文字組み・背景・フォーマット・GIF | [design/LAB.md](design/LAB.md) |
| 技法の群ごとの約束 | [design/TECHNIQUES.md](design/TECHNIQUES.md) |
| 表現合成 | [design/COMPOSITION.md](design/COMPOSITION.md) |
| Macアプリ | [mac/README.md](mac/README.md) |
| iPad・iPhoneアプリ | [ios/README.md](ios/README.md) |

## 構成

```
docs/                    GitHub Pages (main /docs)
  favicon.svg            6ページ共通のタブアイコン
  index.html             トップページ（実描画プレビュー）
  lab.html               実験室
  catalog.html           技法索引（レジストリ共有）
  explore.html           組合せギャラリー
  theater.html           Typography Theater
  composition.html       表現合成実験室（独立ページ）
  composition-gallery.html 合成表現ギャラリー（保存・生成レシピの比較）
  css/home.css           トップページのスタイル
  css/catalog.css        索引のスタイル
  css/style.css          UIのスタイル
  js/                    1ページ専用でないものは話題ごとに分ける
    core/                台帳・描画の土台・配色・GIF・書体・共有リンク
    techniques/          カテゴリ別の描画・メタデータ（65ファイル）
    art/                 Art Direction
    layout/              文字組み・レイアウト・判型
    background/          背景
    jacket/              ジャケットの配置と背景
    silhouette/          人物素材
    lyrics/              歌詞の解析・取得・描画
    theater/             Theaterの画面と、音楽・YouTube・棚との連動
    lab/                 実験室の画面
    composition/         表現合成
    pages/               ホーム・索引など、1ページ専用
scripts/
  pages.mjs              各ページが読み込むスクリプトと、その順番（ここだけに書く）
  version.mjs            scriptタグと、中身から計算した版番号 ?v= を全ページへ書く
  check.mjs              台帳・参照・訳語の点検
  test.mjs               試験をまとめて走らせる（全部・名前・変更した分）
  sheet.mjs              Theaterに出る作品を一枚に並べる
  compare.mjs            以前の版と描画を画素で比べる
  build-standalone.mjs   任意: オフライン単一HTMLへ変換
tests/                   docs/js と同じ名前のフォルダに分けた実ブラウザ試験
```

## ローカル実行

追加の実行時依存ライブラリはありません。`docs/index.html` を直接開くか、HTTPサーバーを起動します。

```sh
python3 -m http.server 8000 --directory docs
# http://localhost:8000/
npm run sync    # 生成物をそろえる
npm run check   # 直し忘れを点検する
```

## Macアプリ（試作）

`mac/` に、TheaterをApple Music・Spotifyと連動するMacアプリにする外側だけを置く。中身は `docs/` をそのまま使う。入手・使い方・作りは [mac/README.md](mac/README.md)。`.github/workflows/mac.yml` が、`mac/` を変えたPRでMac上の組み立てと再生を確かめる。

## iPad・iPhoneアプリ（試作）

`ios/` に、「ミュージック」で再生中の曲を画面いっぱいの絵にするアプリの外側だけを置く。中身は `docs/` と `mac/shell.js` をそのまま使う。入れ方・使い方・作りは [ios/README.md](ios/README.md)。

## 技法の追加

1. 対応する `docs/js/techniques/NN-category.js` を編集します。
2. `registerTechniques` の配列末尾へ ID・名前・カテゴリ・説明・パラメータ名2つ・詳細の計7要素を登録します。
3. 同ファイルの描画関数の switch に同じIDの case を追加します。IDは0始まり、画面番号はID + 1。次のIDは1544。既存IDを変更・再利用しません。
4. 新カテゴリの場合は `docs/js/techniques/` にファイルを作成します。読み込みは自動で入ります。
5. `npm run sync`、`npm run check` とブラウザ試験を実行します。

```js
[1544,"文字の新表現","形態","説明","強度","密度","描画の仕組み"]
// 同じファイルの switch 内
case 1544: {
  for (const p of pts) {
    ctx.globalAlpha = .2 + b * .8;
    dot(p.x + Math.sin(t + p.y * .03) * a * 20, p.y, step * .6);
  }
} break;
```

描画関数は共有Canvas、`a,b`（0〜1）、`CX,CY,W,H,t,fs,pts,edges,glyphs,grid` と共通ヘルパーを利用できます。状態を追加する際は、再描画・リセット・GIF書き出し時の挙動を確認してください。

### テスト

```sh
npm install
npx playwright install chromium
npm test                 # 全部。PRではGitHub上でも走る
npm run test:changed     # 変更に関係するものだけ
npm run sheet            # 作品を並べた絵を dist/sheet.jpg に作る
npm run compare          # mainと描画を比べる
npm run build:standalone
```

テストには Chromium が必要です。任意の既存 Chromium は `CHROMIUM_PATH` で指定できます。GIF試験結果はOSの一時ディレクトリに出力されます。
