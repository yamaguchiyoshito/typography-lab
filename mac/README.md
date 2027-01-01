# TheaterのMacアプリ（試作）

再生中のApple MusicやSpotifyの曲を、一枚の絵として飾るアプリ。中身は公開中のTheater（`docs/`）と同じファイルで、`mac/` にあるのは外側だけ。**連携プログラム（music-bridge.py）の起動は要らない。**

いま流れている曲を飾ることに絞る。フォーマットは全画面、作品の送り方は標準だけで、人物・再生モード・Art Direction の選択は持たない。曲はミュージックかSpotifyのアプリから受け取り（音楽の設定で選ぶ。選んだほうを次も使う）、ジャケットは絵として置くか色だけを使う（配色の選択、字の中に映す、画像の指定はない）。曲の再生位置に合わせて絵を変える設定はなく、時計を組み込んだ構図だけが、曲の長さといまの位置をそのまま示す。YouTube・映画と本・歌詞・音響背景も隠してある。どれもWeb版には残る。

## 手に入れる

**A. 手元で組み立てる（警告が出ない）** macOS 13以降と、Appleのコマンドラインツールが必要。Xcodeは要らない。

```bash
xcode-select --install
```

```bash
git clone https://github.com/yamaguchiyoshito/typography-lab.git
```

```bash
typography-lab/mac/build.sh && open typography-lab/mac/dist/Theater.app
```

**B. 組み立て済みを使う** GitHubの Actions →「Mac app」→ 最新の実行 → Artifacts の `Theater` を保存する（要ログイン）。展開して `Theater.zip` も展開する。Appleの公証がないので初回は開けない。「システム設定 → プライバシーとセキュリティ」の「このまま開く」を押す。

初回に「"Theater"が"ミュージック"を制御しようとしています」と出たら許可する。断った場合は「プライバシーとセキュリティ → オートメーション」で変えられる。

## 使う

- 曲を再生すると、題名・作者・ジャケットが絵になる。曲が変わると絵も変わる。
- `→` 次の一枚、`Space` 自動で送る、`F` 全画面、`M` 音楽の設定、`S` 再生設定、`H` お気に入り。
- 全画面の間は、画面が消えない。
- 設定は次に開いたときも残る。PNGとGIFは保存先を選ぶ。共有リンクはWeb版のリンクになる。

**言葉** 日本語・英語・韓国語・中国語（台湾）・中国語（香港）。macOSの言語に合わせて切り替わり、ほかの言語のMacでは英語になる。このアプリだけ変えるときは「システム設定 → 一般 → 言語と地域 → アプリケーション」。韓国語と繁体字の題名は、その地域の書体で描く。

曲の情報とジャケットはMacの外へ出ない。Spotifyのジャケットだけは、Spotifyの画像サーバー（i.scdn.co）から受け取る。`~/Library/Logs/Theater.log` には起動・終了・不具合だけを書き、曲名は書かない。

絵に曲名が出ないときは、曲を再生しながら次を実行すると、ミュージックからの返事がそのまま見える（最後に曲を一時停止する）。

```bash
typography-lab/mac/dist/Theater.app/Contents/MacOS/Theater --player
```

Spotifyは最後に `spotify` を付ける（`--player spotify`）。

## 確かめること

Spotifyで曲名とジャケットが出るか。全画面で1時間つけたままにして、**止まらないか、絵が崩れないか**を見る。止まった場合は上の記録に `page stopped` が残る。

## 作り

| ファイル | 役割 |
|---|---|
| `shell.js` | ページより先に動き、連携プログラム宛ての通信をアプリへ渡す。使わない設定を固定して隠す |
| `words.json` | 画面とメニューの言葉。日本語を見出しに、英語・韓国語・台湾・香港（違うときだけ）の順。日本語の画面に言葉を足したら、ここにも足す（テストが漏れを知らせる） |
| `languages/` | 言語ごとの「ヘルプ → Theaterの使い方」と、許可を求める文 |
| `description/` | 配布ページに貼る紹介文（言語ごと） |
| `icon.svg` | アイコンの原画。`icon.png` はその書き出し、`icon-small.png` は32px以下のために絵を1.34倍にしたもの |
| `Sources/Site.swift` | ページのファイルをアプリの中から渡す |
| `Sources/Music.swift` | ミュージックとSpotifyの曲名・ジャケット・操作。曲が変わった知らせを受けて尋ね、知らせがある間は15秒に1回だけ確かめる。スクリプトは組み立て時に `music-bridge.py` から取り出す |
| `Sources/Words.swift` | macOSの言語から、使う言葉を選ぶ |
| `Sources/AppDelegate.swift` | 窓、メニュー、全画面、保存、リンク |
| `Sources/Check.swift` | 自動確認。`Theater --check フォルダ 枚数` で架空の2曲を再生し、画像と記録を残す |

`docs/` を直すと、次の組み立てでアプリにも入る。ページ側の動きは `node tests/mac/mac-shell.cjs` で、どの環境でも確かめられる。
