# Typography Lab

810種類の文字表現を選択し、入力文字、配色、2つのパラメータをリアルタイムに調整する実験室。

- 公開ページ: https://yamaguchiyoshito.github.io/typography-lab/
- 書体: 37種類の端末フォントプリセット（書体の実体が未導入の場合は代替表示）。TTF/OTF/WOFF/WOFF2の任意ファイルを端末内で一時追加可能。
- 配色: 48種類の文字色・背景色プリセット、任意色、ランダム配色、反転。技法固有の色彩は保持。
- PNG: プレビューを現在の状態で保存
- GIF: ループアニメーションをブラウザ内で生成。無限ループ、2〜4秒、12〜20fps、長辺360〜720px
- 静止表現: 現在の値からランダムに選んだパラメータへ滑らかに往復。パラメータで変化しない場合は文字サイズを変化させる
- 動的表現: 時間を往復させてつなぎ目を滑らかにする（自然な一方向ループとは異なる）
- 入力文字・GIF・PNGはサーバーへ送信しない。マイク入力のある技法は任意の許可が必要

## 構成

```
docs/                    GitHub Pages (main /docs)
  index.html             1ページのアプリ
  css/style.css          UIのスタイル
  js/
    registry.js          技法登録・IDの検証
    app.js               Canvas・共有描画ヘルパー・UI・状態
    palettes.js          共通配色プリセット
    gif.js               GIFエンコーダとループ出力
    techniques/          カテゴリ別の描画・メタデータ（31ファイル）
scripts/
  check.mjs              レジストリ・スクリプト構成チェック
  build-standalone.mjs   任意: オフライン単一HTMLへ変換
tests/
  smoke.cjs              全技法・PNG/GIF・モバイル表示の実ブラウザ試験
```

## ローカル実行

追加の実行時依存ライブラリはありません。`docs/index.html` を直接開くか、HTTPサーバーを起動します。

```sh
python3 -m http.server 8000 --directory docs
# http://localhost:8000/
npm run check
```

## 技法の追加

1. 対応する `docs/js/techniques/NN-category.js` を編集します。
2. `registerTechniques` の配列末尾へ ID・名前・カテゴリ・説明・パラメータ名2つ・詳細の計7要素を登録します。
3. 同ファイルの描画関数の switch に同じIDの case を追加します。IDは0始まり、画面番号はID + 1。次のIDは810。既存IDを変更・再利用しません。
4. 新カテゴリの場合はファイルを作成し、`docs/index.html` の `registry.js` と `app.js` の間に script を追加してください。
5. `npm run check` とブラウザ試験を実行します。

```js
[810,"文字の新表現","形態","説明","強度","密度","描画の仕組み"]
// 同じファイルの switch 内
case 810: {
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
npm test
npm run build:standalone
```

テストには Chromium が必要です。任意の既存 Chromium は `CHROMIUM_PATH` で指定できます。GIF試験結果はOSの一時ディレクトリに出力されます。

### GIFの制約

- GIF形式の仕様により各フレーム最大256色。PNGの画質を完全には保持しません。
- 実際の時間変化をサンプル描画で判定。遅延して動く技法は静止と判定される可能性があります。
- 書き出し中の画面操作は一時停止され、終了・中止時に元の時刻と設定に戻ります。
- 音声はGIFに含まれません。音声依存・操作依存の表現は現在の入力状態で生成します。
