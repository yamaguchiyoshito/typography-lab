# 音楽・動画・歌詞との連動

曲の情報の受け取りと操作、時間の連動、歌詞。コードは `docs/js/theater/` と `docs/js/lyrics/`、Mac側は `docs/tools/`。

## Apple Music / iTunes 連携（macOS）
- [Mac用連携プログラム](../docs/tools/music-bridge.py) をダウンロードし、Python 3で `python3 ~/Downloads/music-bridge.py` を実行。Musicアプリで曲を再生し、[Theater](https://yamaguchiyoshito.github.io/typography-lab/theater.html) の再生設定 → 文字列の取得元 → Apple Music を選択。初回のmacOS操作許可・ブラウザのローカルネットワーク接続許可を承認する。Ctrl+Cで連携終了。
- ループバックのみに待ち受けるローカルHTTPサーバーがmacOSのJavaScript for Automation（osascript）で曲名・アーティスト・再生状態を取得。公開Pagesのオリジンからのみ接続を許可し、情報を外部サーバーには送信しない。Python標準ライブラリのみ使用。Apple Music API資格情報は不要。
- 曲変更を約1秒間隔で検知し、主題・副題だけを置き換える。再生／停止・技法・配色・媒体などを維持し、新曲は新しい作品履歴を開始する。一時停止・接続切断でも最後の文字を保持する。手動入力へ戻すと接続を終了する。
- 共有URLは表示中の曲名・アーティストを通常の文字列として保存する。共有先で自動的にMusicに接続することはない。既存描画の主題32文字・副題64文字の制限は維持（長い曲名は接続欄で確認可能）。
- `npm test theater-music`（模擬音楽データによるブラウザ検証）と `python3 tests/theater/music-bridge.py`（HTTP/CORS検証）。macOS実機ではMusic操作許可と実曲取得を要確認。

## Album Art / Time Flow（Mac連携 v2）
- 旧連携プログラムをCtrl+Cで停止し、最新版の [music-bridge.py](../docs/tools/music-bridge.py) を再ダウンロードして起動する。v1でも旧Trackモードは動作する。v2はアルバム名、ジャンル、作曲者、再生位置（秒）、曲の長さ（秒）を追加取得する。
- 再生設定→Apple Music→Track / Album Art / Time Flow / Fusion。主題には曲名・アルバム名を選択でき、副題はアーティスト名。
- Album ArtはMusicのスクリプトインターフェースで取得可能なジャケットのみ読み込む（JPEG/PNG/GIF、8MB以下）。配信曲で取得不可の場合はローカル画像の指定に切り替える。画像を64×64で分析し、代表色・補色・明暗・色面の4配色、任意の重心連動構図を生成する。曲が変わっても同じアルバム／アーティストでは同じ画像を再利用する。画像はメモリ内のみで扱い、共有URLには派生パラメータだけを含める。
- **ジャケットを字の中に映す**: 文字の形を窓にして、ジャケットの絵そのものを映す（初期状態はオフ）。絵は文字の範囲に合わせて切り抜き、地色に沈む部分は明るさだけを離して3:1前後のコントラストを保つ。「写真が一画の太さを決める」では、その写真にジャケットを使う。絵は描画用の枠にメモリ内で渡し、外部・共有URL・お気に入り・Labへのリンクには含めない。PNG/GIFには見えたまま写る。歌詞演出が重ねる文字は従来の文字色のまま。
- Time Flowは曲の再生位置から5段階の時間的変奏を生成する。展開・ダイナミック・呼吸の3曲線。Theaterを手動再生している間、約1秒間隔でサイズ・A/B・背景強度・描画時間を更新する。Musicの一時停止中は保持し、シークに追従。Time Flow/Fusion中も通常の滞在時間・再生モード・ランダム対象・手動送りを維持する。作品ごとの基準パラメータに時間変奏を重ね、時間更新は送りのタイマーをリセットしない。高速再生では次の作品に最新の変奏を適用し、Musicの一時停止中もTheaterの作品送りは継続する。作品内の独立したモーション時計のみ停止する。音響解析・実際のサビ検出ではない。
- Fusionはジャケット配色／構図とTime Flowの組合せ。旧Trackモードはこれまでどおり曲名のみ追従。共有URLは演出の結果の静止状態を保存し、第三者のPCでローカル接続は開始しない。歌詞/LRCは次段階。
- `npm test theater-jacket` で字の中の絵の視認性・背景・書き出し・共有を、`npm test theater-music-visuals` で模擬楽曲・画像・時間・シーク・停止・画像指定、`python3 tests/theater/music-bridge.py` でHTTP/CORS・画像のオプトインとキャッシュを検証。実際のmacOSジャケット取得は環境ごとに確認する。

## Apple Music操作（Mac連携 v3）
- 連携プログラムをv3に更新すると、Apple Musicに接続中だけTheater右下に前の曲・一時停止／再開・次の曲のアイコンが表示される。Theaterの作品送り・再生／停止とは独立。全画面鑑賞中は他の操作ボタンと同じようにフェードアウトする。狭い画面では中央の作品コントローラの上に配置する。
- 操作は明示的なクリック時だけ、ローカルの `POST /v1/control` に固定コマンド `previous/next/pause/play` を送る。Host・Origin・JSON形式・コマンドを検証し、任意スクリプトや他オリジンの操作は許可しない。音楽ファイル・音声は取得しない。旧v1/v2でも既存の曲名・配色連動は引き続き使用可能。
- `npm test theater-music-transport` で独立した曲送り・一時停止再開・レスポンシブ配置を検証する。Mac実機での操作は未検証。

## Spotify連携（Mac連携 v4）
- 連携プログラムをv4に更新すると、MacのSpotifyアプリにも同期できる。音楽設定（Mキー）→「曲の連動」→ Spotify。曲名・アーティスト・アルバム名・再生位置・ジャケット・前へ／一時停止・再生／次へが、Apple Musicと同じ演出と歌詞の同期で使える。初回はmacOSがSpotifyの操作許可を別に尋ねる。SpotifyのアカウントやAPI資格情報は使わない。
- 取得元は一つずつ選ぶ。Spotifyを選んでいる間はMusicに、Musicを選んでいる間はSpotifyに触れない。v3以前のプログラムのままSpotifyを選ぶと、更新を促す。広告の間は直前の作品を保つ。
- ジャケットはアプリが示すアドレスから、連携プログラムがSpotifyの画像サーバー（i.scdn.co）だけに接続して読む。ジャケットを使う演出を選んだときに一曲一度だけ。手元の音楽ファイルなどアドレスのない曲では、画像を指定する。
- `npm test theater-spotify` と `python3 tests/theater/music-bridge.py` で、模擬の応答により検証する。Mac実機のSpotifyは未検証。

## YouTube連携（Chrome・Edgeの拡張機能）
- [YouTube用拡張機能](../docs/tools/youtube-bridge.zip) を展開し、`chrome://extensions`（Edgeは `edge://extensions`）の「デベロッパー モード」→「パッケージ化されていない拡張機能を読み込む」で追加する。開いているYouTubeとTheaterを一度だけ再読み込みし、音楽設定（Mキー）→「曲の連動」→ YouTube を選ぶ。Macの連携プログラムは不要で、WindowsやChromebookでも動く。Safariは対象外。
- **Windowsの画面には、そこで答えられるものだけを出す**（`onWindows`）。Apple Music・Spotifyと、Mac用連携プログラムの案内は隠す。zipの中にはフォルダを作らない。Windowsの「すべて展開」が同じ名前のフォルダを作るので、二重になって選び間違えるため。
- `.github/workflows/windows.yml` が、本物のWindowsで拡張機能と書体を確かめる。
- www.youtube.com（ショートを含む）と music.youtube.com の、題名・チャンネル名・再生位置・サムネイルを約1秒間隔で読む。複数のタブがあるときは再生中のもの、その中で最後に再生を始めたものに従う。Track / Album Art / Time Flow / Fusion、色だけで描く背景、歌詞の同期、前へ・一時停止／再生・次へを、Apple Musicと同じように使える。再生リストの外での「前へ」は動画の先頭に戻る。
- 題名から「【MV】」「(Official Video)」などの札を外し、チャンネル名が一致するか札があるときだけ歌手と曲名に分ける。判断できない題名はそのまま使う。広告の間は直前の作品を保つ。終わりのない生配信では時間の連動だけが止まる。
- サムネイルは最も大きいものを、縦横比を保って全体を使う。上下に付いた黒帯だけを外し、アルバムから作られた動画（チャンネル名が「- Topic」）では中央の正方形のジャケットだけを使う。
- 拡張機能は Theater から尋ねられたときだけ答え、保存も記録もしない。通信はYouTubeの画像サーバーからサムネイルを読む一度だけ。Theater のページ自体は外部と通信しない。動画のアドレスと画像は共有URLに含めない。
- 拡張機能を直したら `npm run sync` で配布用のzipを作り直す（`npm run check` が一致を確かめる）。`npm test theater-youtube` は、実際の拡張機能をChromiumに組み込み、手元の模擬サーバーで検証する。本物のYouTubeは未検証。

## Theater 歌詞連動
- 再生設定 → 文字列の取得元 → Apple Music を選択し、既存のMac連携プログラム v3 を起動。歌詞連動で手元のLRC/TXTを読み込むか、歌詞を入力して適用する。Apple Musicの配信歌詞自体は取得せず、利用できる歌詞ファイルを本人が指定する方式。
- LRCの複数時刻タグ、offset、空の歌詞行に対応。プレーンテキストは選択した秒数間隔で仮のタイムラインを生成。同期補正で早める（正値）・遅らせる（負値）。連携なしでもTheaterの再生時間でプレビュー可能。
- 14個の個別演出（Focus / Timeline / Composition / Echo / Keyword / Texture / Fragment / Accumulation / Dissolve / Contrast / Typography / Resonance / Silence / Spatial Memory）とRandom。既存の音響背景、Time Flow、Album Art、フォント、配色、フォーマットと併用。歌詞切替・滞在時間・両方を選択できる。
- 現在の曲に歌詞を紐付け、別の曲ではその歌詞を使わない。同じタブで元の曲へ戻ると復元。歌詞データはタブのメモリ内にのみ保持し、外部送信・永続保存しない（曲名などを送る自動取得は下記。初期状態はオフ）。共有URLは設定と通常の曲名/副題のみ。受信側は同じ歌詞を読み込む必要がある。Labリンクは通常の曲名による作品設定を開く。歌詞付きの完成画像はTheaterのPNG/GIFを使用。
- `npm test theater-lyrics` で模擬Music再生位置、LRC、曲切替、全モード、URL、PNG、手動入力を検証。実機の再生位置取得・音響同期は未検証。

## 歌詞の自動取得（LRCLIB）
- 音楽設定（Mキー）→ 歌詞 →「曲の歌詞を自動で探す」をオンにすると、連動中（Apple Music・Spotify・YouTube）の曲の時刻付き歌詞を、公開の歌詞データベース [LRCLIB](https://lrclib.net) から読み込む。初期状態はオフ。共有URLには入らず、タブを開くたびに自分で選ぶ。
- 送るのは連動中の曲名・アーティスト名・長さだけ。画面に入力した文字、歌詞、画像は送らない。手動入力のときは何も送らない。相手のサーバーには、通常の通信と同じくIPアドレスとこのサイトのアドレスが届く。
- 曲名とアーティスト名が一致し、長さの差が15秒以内の版だけを使う。「Remaster」「feat.」の付記は同じ曲、「Live」「Remix」は別の曲として扱う。差が3秒を超える版では、同期補正を案内する。時刻のない歌詞は使わない。
- 同じ曲を続けて2回確認してから問い合わせるので、飛ばした曲は送らない。同じ曲は一度だけ。手元のLRCがあればそれを優先し、「解除」した曲は探し直さない。
- `npm test theater-lyrics-find` で模擬の応答により検証。検索と照合の処理は、実際のLRCLIBの応答でも10曲で確認した（ブラウザからの利用を許す応答ヘッダーも確認）。
