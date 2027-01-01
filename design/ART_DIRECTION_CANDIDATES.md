# Art Direction 追加12方向の設計と参考作品

[追加12方向を比較する](https://yamaguchiyoshito.github.io/typography-lab/catalog.html#axis=artDirection&direction=editions) · [参考作品120点を画像で見る](https://yamaguchiyoshito.github.io/typography-lab/catalog.html#axis=artDirection&refs=images&direction=editions)

技法番号1345〜1380に各方向3構図を登録した。以下には発想の起点となる構図と操作の案を残す。全22方向の実装規則は[デザイン規則](ART_DIRECTION.md)を参照。

## 最初に見比べる3方向

同じ文字を入れて、読む距離、言葉の意味、画面の奥行きがそれぞれどう変わるかを見比べる。

| 方向 | 最初の一枚 | 着眼点 |
| --- | --- | --- |
| Wayfinding | 北口を示す横長のサイン | 縮小したときに行き先と矢印が残り、拡大すると副題が読めるか。 |
| Concrete Poetry | 「ここではきものをぬぐ」の空白が一字分移動する詩 | 一文字も変えずに「履物」と「着物」の二通りに読み分けられるか。 |
| Art Deco | ひとつの消失点から手前へ広がる夜行便のポスター | 色を抜いても、線の収束と題字の大きさで奥行きを感じるか。 |

共通比較では主題を「認識のかたち」、副題を「Forms of Perception」に揃える。副題を消したときの空き、横長・正方形・縦長での読み順、幅320pxの静止画で残る特徴を見比べる。各案の入力例は、その方向をさらに詳しく試すためのもの。副題が空のときは文字を補わず、残った主題を組み直す。

## 12案の違い

| 番号 | 方向 | 扱い | 一枚の中で変えるもの |
| --- | --- | --- | --- |
| 01 | Wayfinding（交通サイン） | 新規 | 遠くで読む行き先と、近くで読む補足の大きさ |
| 02 | Concrete Poetry（具体詩） | 新規 | 同じ文字列の中で移動する空白と読みの区切り |
| 03 | Art Deco（アール・デコ） | 再設計 | 字間から消失点へ続く線と、手前の題字の奥行き |
| 04 | Edo Lettering（江戸文字） | 新規 | 縦長の札の中に残る白と、隣り合う名前の太さ |
| 05 | Blackletter（ブラックレター） | 新規 | 太い縦画の反復と、字の中に残る細い白 |
| 06 | Dada（ダダ） | 新規 | 語ごとに変わる声の大きさと読む方向 |
| 07 | De Stijl（デ・ステイル） | 新規 | 字画から余白の端まで続く水平・垂直の分割 |
| 08 | New Wave Typography | 新規 | 同じ言葉を二度読むための角度と印刷面の粗密 |
| 09 | Letterpress（木活字ポスター） | 再設計 | 段ごとに変わる文字幅と同じ活字に残る欠け |
| 10 | Constructivism（構成主義） | 再設計 | 起点から二本の斜線に沿って広がる見出し |
| 11 | Futurism（未来派） | 再設計 | 発音を繰り返す間隔と、音が遠ざかる速度 |
| 12 | Psychedelic（サイケデリック） | 再設計 | 上下の行が共有する境界と、字の内側に残る空間 |

### 旧方向性との関係

[登録情報](../docs/js/art/art-directions.js)には7方向を新設し、5方向を以前と同じIDで再設計した。技法番号を指定した旧URLは元の番号を維持する。

| 旧ID | 従来の組み合わせ | 再設計した規則 |
| --- | --- | --- |
| `art-deco` | 左右対称の配置、円弧、装飾線 | 題字の字間に合わせて消失点へ線を引く。 |
| `letterpress` | 紙の質感とかすれ | 活字の幅で段を揃え、同じ活字の欠けを繰り返す。 |
| `constructivism` | 斜めの配置と強い色面 | 一字を起点に、二本の線の開きと見出しの拡大を連動させる。 |
| `futurism` | 斜めの配置、伸縮、遠近 | 同じ語の間隔と縮小率から時間の経過を読ませる。 |
| `psychedelic` | 円や螺旋に沿う配置、波形、色の変化 | 上下の文字が一本の境界を分け合う。 |

## 構図と参考作品

各方向の10点のうち、最初の3点を以下に掲載した。各案に入力例を一組と、動かして違いを見るスライダーを二つ示す。リンクは作品画像を確認できる掲載元。作品単独のページに加え、展覧会や作家の紹介、印刷工房の作品ページも含む。注記は画面上で見比べる箇所を示す。

### 01　Wayfinding（交通サイン）

主題の末尾にある矢印を取り出し、端の専用欄に置く。欄の幅は文字数に左右されない。太いゴシックの行き先を中心に据え、補足はその下の小さな一行に揃える。色は方向を示す欄に絞る。

Swiss Modernism と共通する整列に、読む距離の差を加える。矢印がない入力では欄を省き、駅名や路線番号を創作しない。

- **入力例**　主題「北口 →」、副題「North Exit」
- **スライダー案**　矢印欄の幅 ／ 主題と副題の大きさの比

**参考作品と観察点**

- [JR新宿駅サイン計画 · 1989](https://www.gk-design.co.jp/sekkei/jr-east-sign.html)（GKグラフィックス・GK設計）　案内の種類が変わるとき、情報の色分けと表示位置に何が共通するかを追う。
- [New York City Subway Street-Level Signage · 1979年版](https://www.moma.org/collection/works/89620)（Massimo Vignelli・Bob Noorda / MoMA）　黒い地に白い駅名を二行で組み、その下に路線を示す色付きの丸をまとめる。
- [Toronto Pearson Airport · Terminal 1](https://www.pentagram.com/work/toronto-pearson-airport)（Michael Gericke / Pentagram）　柱の高い位置に置く大きな識別文字と、低い位置に集める運航情報の差を見る。

### 02　Concrete Poetry（具体詩）

同じ文字列を三行に重ね、上段の「ここで　はきものをぬぐ」から下段の「ここでは　きものをぬぐ」へ、一字分だけ空白を送る。中段で両者の間をつなぐ。副題があれば、反復する行の外に一度だけ置く。

Op Art は縞の周期で像を浮かばせる。具体詩では文字の区切りが動き、同じ綴りから読む人が別の意味を拾う。

- **入力例**　主題「ここではきものをぬぐ」、副題なし
- **スライダー案**　空白を入れる位置 ／ 空白の幅

**参考作品と観察点**

- [alleinsein](https://www.museum-modern.art/en/eugen-gomringer-en/)（Eugen Gomringer / Museum Modern Art Hünfeld）　上下の行は同じ綴り。間の三行では空白で語が分かれ、異なる読み方が生まれる。
- [Acrobats · 1964](https://www.getty.edu/research/exhibitions_events/exhibitions/concrete_poetry/)（Ian Hamilton Finlay / Getty Research Institute）　展示作品の Acrobats では、左右へ交互に跳ぶ文字を目でつなぐと一語になる。
- [Forsythia · 1966](https://blogs.libraries.indiana.edu/lilly/2023/03/23/selections-from-flora-fauna-mary-ellen-solts-forsythia-in-flowers-in-concrete/)（Mary Ellen Solt / Indiana University Libraries）　根元の一語が上へ枝分かれする。円形や渦巻きの草稿と比べ、形を決めた文字の流れを追う。

### 03　Art Deco（アール・デコ）

画面下に幾何学的な大文字を一行で置く。字間から伸びる線を遠くの一点に集め、明暗の異なる面を作る。細い副題を外縁に沿わせ、中央に奥行きを残す。

Bauhaus は平面上の図形を文字の置き場所にする。ここでは収束する線の手前に題字を置き、視線を奥と手前に往復させる。

- **入力例**　主題「NIGHT EXPRESS」、副題「夜行便」
- **スライダー案**　消失点の高さ ／ 手前での線の広がり

**参考作品と観察点**

- [Étoile du Nord · 1927](https://www.moma.org/collection/works/5807)（A. M. Cassandre / MoMA）　下段の白い題字から星の下へ収束する線路をたどり、四辺を囲む細い文字と比べる。
- [Nord Express · 1927](https://www.moma.org/collection/works/105963)（A. M. Cassandre / MoMA）　上段の太い題字が、機関車と架線の斜線に沿って赤と紙色に切り替わる位置を見る。
- [Tabarin · 1928](https://www.moma.org/collection/works/4995)（Paul Colin / MoMA）　踊り手の足元で赤い文字が一字ずつ傾く。下の小さな水平の文字列とリズムを比べる。

### 04　Edo Lettering（江戸文字）

縦長の札に主題を太く収め、副題は脇の細い一列に揃える。短い名前は大きく組み、上下の端を揃える。勘亭流の内向きの丸みと寄席文字の右肩上がりは別の作例として試す。

Japanese Minimalism は周囲に広い余白を残す。江戸文字では字と字の間に細く残る白を調整する。試作時には書体ごとに仮名や漢字の収録範囲を確かめる。

- **入力例**　主題「花見小路」、副題「春の寄席」
- **スライダー案**　字間の詰め ／ 主題と脇の列の幅の比

**参考作品と観察点**

- [浅草歌舞伎の看板](https://www.kabuki-bito.jp/special/more/lixil-shokunin/post-shokunin-20/3/)（伏木寿亭 / 歌舞伎美人）　演目の太い縦列と細い開演時刻の列を並べ、文字数が違っても看板の高さを揃える。
- [人形町・末廣のビラ · 1966・1970](https://www2.ntj.jac.go.jp/dglib/contents/learn/edc20/syoutai/hairu/index2.html)（橘右近 / 日本芸術文化振興会）　上下の段に並ぶ出演者名。文字の右肩が上がり、隣の名前との白が細く残る。
- [木版千社札](https://unos.co.jp/%E6%9C%A8%E7%89%88%E5%8D%83%E7%A4%BE%E6%9C%AD/)（橘右之吉 / UNOS）　太細二本の枠の中で、同じ名を墨文字と白抜きにしたときの線の太さを比べる。

### 05　Blackletter（ブラックレター）

折れた筆端を持つ欧文書体で、太い縦画と細い白が続くように字間を調整する。頭文字に大きさの差を付け、和文副題を下端に置く。和文だけの入力で同じ印象が成立するかは書体を選んで確かめる。

Brutalism では大きな黒い面が画面を分ける。ここでは一字の内部から隣の字へ連なる縦画がリズムを作る。

- **入力例**　主題「Midnight」、副題「夜半」
- **スライダー案**　頭文字の大きさ ／ 縦画の間隔

**参考作品と観察点**

- [Biblia latina · 1455](https://www.loc.gov/exhibits/bibles/interactives/gutenberg/text.html)（Johann Gutenberg / 米国議会図書館）　密に並ぶ本文の縦画と、赤を加えた箇所の視線の止まり方を比べる。
- [Gothique Composée · 1835](https://letterformarchive.org/news/jean-midolle/)（Jean Midolle / Letterform Archive）　建築装飾で組んだ大文字の白黒版と彩色版を比較し、字の骨格がどこに残るかを探す。
- [Kinzig · 2020](https://typewest.letterformarchive.org/2020/typeface/kinzig/)（Jeremy Tribby / Type West）　極端に幅の狭い欧字を並べ、太い縦画と斜めに切った筆端を一続きの模様として読む。

### 06　Dada（ダダ）

主題を語のまとまりに分け、太さ・書体・向きが異なる活字をぶつける。最初の語を読み始めの目印にし、全文を追える道筋を一つ残す。副題は短い合いの手として間に挟む。

Glitch は一部の字画をずらす。Dada では一語ずつ読めるまま、語の順番と声の強さを揺さぶる。

- **入力例**　主題「声を出す 声を消す」、副題「YES NO」
- **スライダー案**　語ごとの大きさの差 ／ 向きの振れ幅

**参考作品と観察点**

- [Kleine Dada Soirée · 1922](https://www.moma.org/collection/works/5533)（Theo van Doesburg, Kurt Schwitters / MoMA）　斜めに走る赤い大文字を、向きの違う黒い活字が何度も横切る。
- [Salon Dada 展ポスター · 1921](https://www.moma.org/collection/works/280315)（Tristan Tzara / MoMA）　上半分の小さな囲みと、下半分で一字ごとに傾きが変わる展覧会名を見比べる。
- [DADA soulève tout · 1921](https://www.moma.org/collection/works/184054)（Tristan Tzara / MoMA）　整列した本文の左で、短い肯定と否定が交互に跳ねる。

### 07　De Stijl（デ・ステイル）

縦横の線分を同じ単位に揃え、字の縦画と横画を余白の境界へつなぐ。副題はその区画の一辺に置き、色は交点か一つの区画に絞る。複雑な漢字では細い画を潰さない範囲で分割する。

Swiss Modernism は字面の端を揃える。De Stijl は一字の内側まで直交する分割を通し、文字と画面を同じ単位で構成する。

- **入力例**　主題「水平と垂直」、副題「HORIZONTAL VERTICAL」
- **スライダー案**　分割の細かさ ／ 色面の幅

**参考作品と観察点**

- [De Stijl · 1917](https://www.moma.org/collection/works/7893)（Vilmos Huszár / MoMA）　上の誌名と下の図形に同じ太さの水平・垂直の短い線を探す。
- [De Stijl NB 73/74 · 1926](https://www.moma.org/collection/works/7899)（Theo van Doesburg / MoMA）　赤い大文字と黒い誌名が交差する。左下の号数と右の縦組みが囲う空白に注目。
- [De Stijl NB 封筒 · 1926](https://www.moma.org/collection/works/203228)（Theo van Doesburg / MoMA）　縦向きの誌名を左に寄せ、右側に宛名のための広い余白を残す。

### 08　New Wave Typography

主題を一度は読みやすく水平に組む。同じ語を広い字間でもう一度傾けて置き、網点と画素の層をまたがせる。副題は二つの行の間にできた隙間を使う。

Swiss Modernism が離れた情報を一つの軸で結ぶのに対し、ここでは二つの軸を同時に追えるようにする。Dada よりも反復した語の対応関係を重視する。

- **入力例**　主題「別の読み方」、副題「SECOND READING」
- **スライダー案**　二つの行の角度差 ／ 網点の粗さ

**参考作品と観察点**

- [The Modern Poster · 1988](https://www.moma.org/collection/works/4981)（April Greiman / MoMA）　右下に三行で組んだ題名と、赤い網点の上で一字ずつ螺旋を描く同じ言葉を見比べる。
- [Das Schweizer Plakat · 1984](https://www.moma.org/collection/works/7085)（Wolfgang Weingart / MoMA）　粗い網点の風景に重ねた下端の黒い題字と、隙間に差し込まれた小さな日付を追う。
- [Snow White + the Seven Pixels · 1986](https://www.moma.org/collection/works/7177)（April Greiman / MoMA）　画素の角が残る題字と黄色い縞が交差する上部から、左下で向きの変わる細い文字へ視線を移す。

### 09　Letterpress（木活字ポスター）

語ごとに異なる幅と大きさの活字を選び、各段の左右端を揃える。副題を細い最終段に置く。かすれは字の内側に限り、同じ活字を使う箇所では同じ位置に欠けを残す。

Riso Print はインクが重なる場所に第三の色を作る。木活字は一色でも、段ごとの文字幅と印圧の差が残る。

- **入力例**　主題「PRINT THE PRINT」、副題「一枚ずつ刷る」
- **スライダー案**　段ごとの字幅の差 ／ インクのかすれ

**参考作品と観察点**

- [Type Specimen: Aldine](https://woodtype.org/products/hamilton-specimen-aldine)（Hamilton Wood Type & Printing Museum）　太いセリフの付いた大文字を五字ずつ組む。段ごとの黒い量と、揃わずに残る行末を見る。
- [Diamond Wooden Type Works 見本帳 · 1975年頃](https://letterformarchive.org/news/diamond-wooden-type-works/)（Diamond Wooden Type Works / Letterform Archive）　Pakeezah No. 3 の複数サイズを見比べ、同じ書体で一行の密度が変わる様子を読む。
- [Power of the Press](https://shop.hatchshowprint.com/products/hatch-show-print-power-of-the-press-poster-14960)（Hatch Show Print）　長い単語を大きく、短い語を小さく置き、段を追うごとに題字を右へ送る。

### 10　Constructivism（構成主義）

一字を大きく切り出し、その一角を起点に二本の斜線を伸ばす。残りの文字をその間で徐々に拡大する。副題は外縁で向きを変える。

Bauhaus は図形の幅に行を収める。構成主義の案では、起点から離れるほど広がる見出しで声の届く方向を示す。

- **入力例**　主題「声を届ける」、副題「遠くまで」
- **スライダー案**　斜線の開き ／ 文字の拡大率

**参考作品と観察点**

- [Let’s Fulfill the Plan of Great Works · 1930](https://www.moma.org/collection/works/6487)（Gustav Klutsis / MoMA）　右下の小さな手から左上の大きな手を追い、腕の両側で白い見出しが同じ角度に傾く様子を見る。
- [Rechevik. Stikhi (Orator. Verse) · 1929](https://www.moma.org/collection/works/16455)（Aleksandr Rodchenko / MoMA）　交差する黒い斜線が右の菱形に集まり、赤い題字が右へ行くほど小さくなる。
- [USSR Russische Ausstellung · 1929](https://www.moma.org/collection/works/6758)（El Lissitzky / MoMA）　額と建物に重ねた赤い文字を追い、左端の赤い縦帯で読みの方向が変わる位置を見る。

### 11　Futurism（未来派）

一つの起点から語を斜めに送り出す。字幅と反復の間隔を段階的に変え、だんだん遠ざかる音を描く。副題を起点に残し、静止画でも進む方向が分かるようにする。

Dada では読む方向が衝突する。Futurism は一つの方向に沿って速度を変える。構成主義の案と見比べるときは、同じ語の間隔から時間の経過を読めるかを確かめる。

- **入力例**　主題「ドン ドン ドン」、副題「遠雷」
- **スライダー案**　字間の増え方 ／ 反復ごとの縮小率

**参考作品と観察点**

- [Zang Tumb Tumb · 1914](https://www.moma.org/collection/works/31450)（Filippo Tommaso Marinetti / MoMA）　大きな題字の下で同じ音が右下へ小さくなり、距離と音量が結びつく。
- [Les mots en liberté futuristes · 1919](https://www.moma.org/collection/works/105575)（Filippo Tommaso Marinetti / MoMA）　傾いた黒い三行に、縦方向の赤い活字が差し込む。視線が曲がる位置を追う。
- [Vive la France · 1914–15](https://www.moma.org/collection/works/36625)（Filippo Tommaso Marinetti / MoMA）　曲線に沿って連なる小さな文字と、急に現れる大きな文字の速度差を読む。

### 12　Psychedelic（サイケデリック）

隣り合う二行に一本の波打つ境界を共有させる。波の山で片方の文字を伸ばし、もう片方を縮める。文字の内側の空間を残し、副題は波の外に置く。

Op Art は反復する線の間隔や位相で錯視を作る。Psychedelic は上下の文字の輪郭が噛み合い、言葉全体が一枚の模様になる。

- **入力例**　主題「波のうえ 波のした」、副題「TIDAL FORMS」
- **スライダー案**　境界の波の高さ ／ 上下の行の間隔

**参考作品と観察点**

- [Eric Burdon and the Animals, Mother Earth, Hour Glass · 1967](https://www.moma.org/collection/works/8790)（Bonnie MacLean / MoMA）　頭飾りの波打つ赤い帯を境に、上下の文字が隙間を埋めるように伸び縮みする。
- [Quicksilver Messenger Service, Mount Rushmore, Big Brother and the Holding Company, Blue Cheer · 1967](https://www.moma.org/collection/works/5418)（Victor Moscoso / MoMA）　上下の文字列から伸びる細い線が、青と緑の境で二つの渦へ巻き込まれる。
- [The Sound · 1966](https://www.moma.org/collection/works/8896)（Wes Wilson / MoMA）　人物の腕に沿った上部の弧と、腰のくびれに合わせて左右に広がる文字の幅を比べる。
