// Observation prompts by Typography Lab. These are comparative sources, not
// claims of historical classification. Low-resolution reference images only.
const artReferences={
 ...fieldReferences,
 'swiss':[
  {"title":"Der Film · 1960","credit":"Josef Müller-Brockmann / MoMA","note":"題字の重なりを追い、上下に離れた小さな文字の左端を比べる。","url":"https://www.moma.org/collection/works/4882"},
  {"title":"Musica Viva · 1957","credit":"Josef Müller-Brockmann / MoMA","note":"演奏会の情報をどの順で読ませるか。題と小さな文字の距離を見る。","url":"https://www.moma.org/collection/works/4885"},
  {"title":"Musica Viva · 1958","credit":"Josef Müller-Brockmann / MoMA","note":"前年の作例と並べ、文字と図形の向き、余白の取り方を比べる。","url":"https://www.moma.org/collection/works/7233"},
  {"title":"Giselle · 1959","credit":"Armin Hofmann / MoMA","note":"写真の動きと静かな活字の対比を、画面の重心から読む。","url":"https://www.moma.org/collection/works/6775"},
  {"title":"Tonhalle Zürich · 1953","credit":"Josef Müller-Brockmann / MoMA","note":"画面を横切る鋭い三角形の向きと、下に集めた演奏者名や日時の左端を比べる。","url":"https://www.moma.org/collection/works/6257"},
  {"title":"Plakate aus der Sammlung · 1964","credit":"Armin Hofmann / MoMA","note":"白い輪郭が両側から迫る赤い空間に、題名が収まる場所を探す。","url":"https://www.moma.org/collection/works/7767"},
  {"title":"Tempel und Teehaus in Japan · 1957","credit":"Armin Hofmann / MoMA","note":"上の題字が共有する横線をたどり、下の小さな文字列が始まる位置まで目を下ろす。","url":"https://www.moma.org/collection/works/6787"},
  {"title":"The Family of Man · 1957–58","credit":"Josef Müller-Brockmann / MoMA","note":"写真の上下に取った黒い余白を比べる。題名と小さな情報のどこが写真の端に揃うか。","url":"https://www.moma.org/collection/works/8806"},
  {"title":"Schweizerischer Werkbund · 1934","credit":"Max Bill / MoMA","note":"耳の写真、活字、日付。三つを結ぶ縦長の括弧に注目する。","url":"https://www.moma.org/collection/works/7496"},
  {"title":"Internationale Juni Festwochen 72 · 1972","credit":"Josef Müller-Brockmann / MoMA","note":"赤い地に散らばる小さな告知から、青い主題に目を移す。文字の大きさと色の働きを比べる。","url":"https://www.moma.org/collection/works/8807"}
 ],
 'bauhaus':[
  {"title":"Staatliches Bauhaus Ausstellung · 1923","credit":"Joost Schmidt / MoMA","note":"斜めの軸に沿って文字と図形がどの位置で接するかを追う。","url":"https://www.moma.org/collection/works/6235"},
  {"title":"Bauhaus Exhibition, Weimar · 1923","credit":"Herbert Bayer / MoMA","note":"未実現のポスター案。文字の大きさと図形が占める面積を比べる。","url":"https://www.moma.org/collection/works/220977"},
  {"title":"Bauhaus Exhibition · 1923","credit":"Oskar Schlemmer / MoMA","note":"円の内側に収めた細い文字の行長と、輪郭を横切る太い曲線を比べる。","url":"https://www.moma.org/collection/works/60691"},
  {"title":"Bauhausbücher · 1925（組版）","credit":"László Moholy-Nagy / MoMA","note":"大きな数字の8から索引へ目を送る。太い縦罫と段ごとの字の太さを追う。","url":"https://www.moma.org/collection/works/8059"},
  {"title":"Bauhaus Exhibition Weimar · 1923","credit":"Vasily Kandinsky / MoMA","note":"斜線が交差する画面で、左側に分かれた三つの言葉がどうつながって読めるか。","url":"https://www.moma.org/collection/works/133652"},
  {"title":"Architektur · Hans Poelzig · 1926","credit":"Herbert Bayer / MoMA","note":"日付の数字と講演者名を対角に置き、その間を赤い円がつなぐ構図を見る。","url":"https://www.moma.org/collection/works/5101"},
  {"title":"14 Bauhausbücher · 1928","credit":"László Moholy-Nagy / MoMA","note":"写真の奥行きに沿って傾く赤い数字と、画面の端に置いた説明の向きを比べる。","url":"https://www.moma.org/collection/works/7560"},
  {"title":"Bauhausbücher · 1925（写真と組版）","credit":"László Moholy-Nagy / MoMA","note":"同年の文字中心の紙面と比較する。上部に写真が入ると、どの情報から目に入るか。","url":"https://www.moma.org/collection/works/8062"},
  {"title":"Staatliches Bauhaus in Weimar 1919–1923 · 1923","credit":"Herbert Bayer, László Moholy-Nagy / MoMA","note":"四行の文字が作る矩形を眺め、赤と青の切り替わりが単語の境界と重なるかを追う。","url":"https://www.moma.org/collection/works/7567"},
  {"title":"Fagus Postkarte · 1923頃","credit":"Herbert Bayer / MoMA","note":"太さの異なる文字と黒い点、短い罫線だけで宛名を書く空間を示す方法を見る。","url":"https://www.moma.org/collection/works/8193"}
 ],
 'pop-art':[
  {"title":"LOVE · 1967","credit":"Robert Indiana / MoMA","note":"文字を密に組んだとき、内部の白と外形がどう一つの像になるか。","url":"https://www.moma.org/collection/works/68726"},
  {"title":"Marilyn Monroe · 1967","credit":"Andy Warhol / MoMA","note":"髪・肌・背景の色面と黒い版の境界を追い、視線の動きを見る。","url":"https://www.moma.org/collection/works/61240"},
  {"title":"OOF · 1962／1963年改作","credit":"Edward Ruscha / MoMA","note":"二つのＯの穴と文字間の青を見比べ、最後のＦが反復を止める位置を探す。","url":"https://www.moma.org/collection/works/79298"},
  {"title":"Standard Station · 1966","credit":"Edward Ruscha / MoMA","note":"看板の白い文字が小さくなる方向へ、屋根の斜線と視線がどこまで続くかを追う。","url":"https://www.moma.org/collection/works/76637"},
  {"title":"E eye love · 1968","credit":"Corita Kent / MoMA","note":"橙色の地に緑のＥ、黒い目、手書きの言葉が重なる。最初に読めた形を確かめる。","url":"https://www.moma.org/collection/works/157572"},
  {"title":"Store Poster · 1961","credit":"Claes Oldenburg / MoMA","note":"店名と商品の輪郭をたどり、上段の文字と中央の絵に共通するふくらみを見る。","url":"https://www.moma.org/collection/works/69165"},
  {"title":"Alphabets · 1960","credit":"Jasper Johns / MoMA","note":"一つずつの升目から離れて見ると、文字の濃淡がどんな模様になるか。","url":"https://www.moma.org/collection/works/60333"},
  {"title":"Campbell’s Soup Cans · 1962","credit":"Andy Warhol / MoMA","note":"同じ高さに並ぶ赤い帯を横に追い、白地に並ぶ品名の違いに目を移す。","url":"https://www.moma.org/collection/works/79809"},
  {"title":"Drowning Girl · 1963","credit":"Roy Lichtenstein / MoMA","note":"左上の吹き出しの縁から、髪と波の曲線が視線をどこへ導くかを見る。","url":"https://www.moma.org/collection/works/80249"},
  {"title":"Still Life #30 · 1963","credit":"Tom Wesselmann / MoMA","note":"左上で繰り返す瓶と、右下に密集する食品ラベル。文字が画面の重さを変える。","url":"https://www.moma.org/collection/works/80004"}
 ],
 'op-art':[
  {"title":"Current · 1964","credit":"Bridget Riley / MoMA","note":"一本の線を追い、隣り合う線の間隔と曲率の変化を見る。","url":"https://www.moma.org/audio/playlist/297/4821"},
  {"title":"Untitled (Fragment 1) · 1965","credit":"Bridget Riley / MoMA","note":"白と黒の面積比が、奥行きや動きの感覚にどう関わるか。","url":"https://www.moma.org/collection/works/99701"},
  {"title":"Ondho · 1956–60","credit":"Victor Vasarely / MoMA","note":"中央の横縞がたわむ位置と、上段の丸い形の位置を見比べる。","url":"https://www.moma.org/collection/works/78452"},
  {"title":"Capella 4B · 1965","credit":"Victor Vasarely / MoMA","note":"上下で白と黒が入れ替わる。横線の太さだけで現れる円の輪郭を追う。","url":"https://www.moma.org/collection/works/80205"},
  {"title":"The Duel · 1963","credit":"Julian Stanczak / MoMA","note":"縦線がわずかにずれる地点を横につなぎ、線の群れに隠れた形を探す。","url":"https://www.moma.org/collection/works/98637"},
  {"title":"Scale Study for Cataract Series · 1967","credit":"Bridget Riley / MoMA","note":"赤と青の曲線の間に残る白い幅が、どこで広がり、どこで細くなるかを見る。","url":"https://www.moma.org/collection/works/38161"},
  {"title":"Untitled from Color Additives · 1970","credit":"Carlos Cruz-Diez / MoMA","note":"中央と両端で色の組み合わせが変わる。距離を変えて、細い縞が一つの色に見える点を探す。","url":"https://www.moma.org/collection/works/84719"},
  {"title":"Double Transparency · 1956","credit":"Jesús Rafael Soto / MoMA","note":"垂直の縞と傾いた縞の交点をたどり、角度によるうねりの違いを見る。","url":"https://www.moma.org/collection/works/205998"},
  {"title":"Surface with Vibrating Texture · 1964","credit":"Getulio Alviani / MoMA","note":"金属面の明暗を一段ずつ追う。隣の段で光の筋がどれだけ横へずれるか。","url":"https://www.moma.org/collection/works/78798"},
  {"title":"Double Concurrence—Continuous Light, 2 · 1961","credit":"Julio Le Parc / MoMA","note":"正方形の窓の中で、小さな面ごとに反射する赤の明るさと傾きを比べる。","url":"https://www.moma.org/collection/works/81125"}
 ],
 'japanese-minimalism':[
  {"title":"無印良品「地平線」· 2003","credit":"原研哉 / 日本デザインコミッティー","note":"「代表作品」を参照。広い空間に対する文字の大きさと置き場所を読む。","url":"https://www.designcommittee.jp/member/hara_kenya.html"},
  {"title":"無印良品の企業広告 2003–2025 展","credit":"ATELIER MUJI","note":"言葉を置く量と、見る人に解釈を委ねる余白の関係を考える。","url":"https://atelier.muji.com/jp-ja/exhibition/260404_osk/"},
  {"title":"JAPAN HOUSE · 2016","credit":"原研哉 / 日本デザインセンター","note":"漢字の「一」をかたどった小さな印。左右の端の切り方と、周囲に残した白の広さを見る。","url":"https://www.ndc.co.jp/projects/japan-house/"},
  {"title":"リキテックス 日本語ロゴ · 2011","credit":"色部デザイン研究所","note":"「リ」の内側と「ッ」の周りの白を比べ、太いカタカナが一続きに読める字間を探る。","url":"https://irobe.ndc.co.jp/en/work/liquitex-logo-jp/"},
  {"title":"Forest · 1954","credit":"山城隆一 / MoMA","note":"「林」や「森」の大きさと間隔を変え、紙の上に森の奥行きをつくる。","url":"https://www.moma.org/collection/works/8384"},
  {"title":"Nihon Buyo · 1981","credit":"田中一光 / MoMA","note":"顔を組み立てる正方形の一つに、題名と公演情報がぴたりと収まる。","url":"https://www.moma.org/collection/works/7848"},
  {"title":"A River · 1980","credit":"Yoji Yamamoto / MoMA","note":"「川」の三本の線を左からたどり、筆のにじみが直線的な輪郭に変わる様子を見る。","url":"https://www.moma.org/collection/works/6911"},
  {"title":"長唄三味線 · 1981","credit":"永井一正 / MoMA","note":"縦に連なる花と、下端を横切る小さな欧字。二つの方向を黒い余白がつなぐ。","url":"https://www.moma.org/collection/works/7827"},
  {"title":"椿山荘三重塔 · 2010","credit":"大黒大悟 / 日本デザインセンター","note":"三つの屋根を重ねた印と縦書きの文字列を並べ、段ごとの間隔を比べる。","url":"https://www.ndc.co.jp/projects/chinzanso-2010/"},
  {"title":"草間彌生美術館 · 2017","credit":"色部義昭 / 日本デザインセンター","note":"袋の右端に館名を固定。中身が変わっても黒い文字と水玉がどう見えるかを比べる。","url":"https://www.ndc.co.jp/projects/yayoi-kusama-museum/"}
 ],
 'riso-print':[
  {"title":"Riso colors and overprint","credit":"Studio Misprint","note":"二つのインクを重ねた領域だけに生まれる第三の色を見る。","url":"https://www.studiomisprint.nl/post/riso-colors-and-overprint-so-many-colors-from-a-few-inks"},
  {"title":"Risograph Sample Pack","credit":"RISOTTO Studio","note":"紙の上の色見本で、インクの濃度と重なりを比較する。","url":"https://risottostudio.com/products/risograph-sample-pack"},
  {"title":"Riso Alphabet · 2023–","credit":"Superflinda / Riso Paradiso","note":"一枚に一文字。輪郭線、影、下地の色を変えて、同じ大きさの紙に違う量感を与える。","url":"https://superflinda.fi/illustration/riso-alphabet"},
  {"title":"RARE","credit":"Charley McKee / Koji Press","note":"縦長の四文字を黒一色で組み、文字の中と文字の間に残る細い白を見比べる。","url":"https://www.kojipress.com/store/p/rareprint"},
  {"title":"Alphabet Print","credit":"Abby Sumner / Atelier Beside the Sea","note":"五色のインクを使った文字見本。隣り合うマスで文字色と地色がどう入れ替わるかを追う。","url":"https://atelierbrighton.co.uk/products/alphabet-print-1"},
  {"title":"READ","credit":"Team Thursday / Graphic Matters","note":"四分割した紙面で、同じ格子から点や縞の異なる字形を組み立てる。","url":"https://graphicmatters.bigcartel.com/product/team-thursday-a2-risograph-read"},
  {"title":"Handmade Anime Posters · 2019","credit":"agata.studio","note":"日用品をスキャンした像に文字を重ねる。赤と青が重なる場所で黒い題字の見え方が変わる。","url":"https://agata.studio/risoposters/riso.html"},
  {"title":"Sweet Harmony · 2022","credit":"Claudia Schenk / Rendezvous Projects","note":"青い版の濃淡を横切るピンクの文字。小さな会期と太い題字で読みやすさを比べる。","url":"https://www.rendezvousprojects.org.uk/product/limited-edition-sweet-harmony-risograph-2021/"},
  {"title":"Type & Riso","credit":"Raffaele Auriemma","note":"回転させた活字を何層にも重ね、ピンクと黄の線が交差する部分の色を追う。","url":"https://www.raffauri.com/work/type-and-riso"},
  {"title":"Inky fun with riso printing · 2022","credit":"Kirsten Murray","note":"赤と青の形が離れた部分と重なる部分を比べ、二色の版から生まれる濃い輪郭を探す。","url":"https://kirstenmurray.com/blog/riso"}
 ],
 'brutalism':[
  {"title":"Typography as (Painting) · 1971–74","credit":"Wolfgang Weingart / MoMA","note":"文字の密度と、画面の端まで続く黒い面の働きを見る。","url":"https://www.moma.org/collection/works/86507"},
  {"title":"The Public Theater, 95–96 Season","credit":"Paula Scher / MoMA","note":"太さや幅の異なる活字がどこまで詰まっても読み順が残るか。","url":"https://www.moma.org/collection/works/8840"},
  {"title":"The Diva Is Dismissed · 1994","credit":"Paula Scher / MoMA","note":"口元で交差する帯に沿って題字を読み、顔の写真と太い文字のどちらが先に見えるかを比べる。","url":"https://www.moma.org/collection/works/8837"},
  {"title":"You Invest in the Divinity of the Masterpiece · 1982","credit":"Barbara Kruger / MoMA","note":"写真を横断する三本の黒帯をたどる。中央の一語だけを大きくした効果を見る。","url":"https://www.moma.org/collection/works/79334"},
  {"title":"Vorm Gevers · 1968","credit":"Wim Crouwel / MoMA","note":"方眼の単位まで文字を分解したとき、直線と角だけでどこまで字形を判別できるか。","url":"https://www.moma.org/collection/works/8735"},
  {"title":"The Beauty of Speed · 2005","credit":"Experimental Jetset / MoMA","note":"左端を固定して語ごとに改行し、黒から赤に変わる位置で読みの速度が変わるかを試す。","url":"https://www.moma.org/collection/works/109207"},
  {"title":"Merz no. 1 · Holland Dada · 1923","credit":"Kurt Schwitters / MoMA","note":"巨大な見出しの真下にできた空白を、数字と小さな活字がどう分け合うか。","url":"https://www.moma.org/collection/works/280255"},
  {"title":"Just Say No · 1999","credit":"James Victore / MoMA","note":"黒い塊を白く抜いた三語を見る。文字の大小と黒い輪郭の張り出しを比べる。","url":"https://www.moma.org/collection/works/120966"},
  {"title":"Work Hard & Be Nice to People","credit":"Anthony Burrill / 写真 Kate Davis","note":"黄色い表紙を反復したとき、大きな二行と小さな三行の境目がどんなリズムを作るか。","url":"https://anthonyburrill.com/archive/work-hard-and-be-nice-to-people/"},
  {"title":"Brutalismus 3000 – ISC Club Bern · 2021","credit":"Studio Bollo / It’s Nice That","note":"横線の集まりが活字から黒い面に変わる境目を、ポスターの上から下までたどる。","url":"https://www.itsnicethat.com/articles/tobias-bollinger-graphic-design-240622"}
 ],
 'cinematic':[
  {"title":"Alien · 1979","credit":"Art of the Title","note":"タイトルが読み取れる瞬間まで、字の断片と空白がどう変化するか。","url":"https://www.artofthetitle.com/title/alien/"},
  {"title":"Vertigo · 1958","credit":"Art of the Title","note":"視線の中心と題字の置き場所、動き始める順序を観察する。","url":"https://www.artofthetitle.com/title/vertigo/"},
  {"title":"The Crown · 2016","credit":"Elastic / Art of the Title","note":"字間を広く取った CROWN の中央に、小さな THE を置く。O の真上に揃う位置を見る。","url":"https://www.artofthetitle.com/title/the-crown/"},
  {"title":"Stranger Things · 2016","credit":"Imaginary Forces / Art of the Title","note":"上段の両端だけを下に伸ばし、短い下段を囲う。赤い輪郭線と黒い字面の比率を見る。","url":"https://www.artofthetitle.com/title/stranger-things/"},
  {"title":"The Dead Zone · 1983","credit":"R/Greenberg Associates / Art of the Title","note":"上下二段の文字をひとつの窓に見立て、字の内側にだけ暗い風景を残す。","url":"https://www.artofthetitle.com/title/the-dead-zone/"},
  {"title":"Panic Room · 2002","credit":"Picturemill / Art of the Title","note":"ビルの前に浮かぶ題字の厚みと光を追う。窓の細かさが文字の大きさを際立たせる。","url":"https://www.artofthetitle.com/title/panic-room/"},
  {"title":"Dr. Strangelove · 1964","credit":"Pablo Ferro / Art of the Title","note":"画面いっぱいに DR を白い細線で描き、上辺と右端の隙間に残りの題を収める。","url":"https://www.artofthetitle.com/title/dr-strangelove-or-how-i-learned-to-stop-worrying/"},
  {"title":"True Detective · 2014","credit":"Elastic / Art of the Title","note":"暗い画面を横切る赤い光の帯に題字を重ねる。文字のどの高さで光が途切れるかを追う。","url":"https://www.artofthetitle.com/title/true-detective/"},
  {"title":"Game of Thrones · 2011","credit":"Elastic / Art of the Title","note":"小さな OF を挟んで両側の語をつなぐ。背後の強い光と文字を隔てる暗い帯に注目。","url":"https://www.artofthetitle.com/title/game-of-thrones/"},
  {"title":"Enter the Void · 2009","credit":"Gaspar Noé + Tom Kan / Art of the Title","note":"VOID の字面は背景と同じ黒。赤い光が輪郭の外と O の内側を照らし、文字を浮かべる。","url":"https://www.artofthetitle.com/title/enter-the-void/"}
 ],
 'organic':[
  {"title":"Flow Fields","credit":"Tyler Hobbs","note":"一つの流れから、密な線と何も描かない領域が生まれる仕組みを読む。","url":"https://www.tylerxhobbs.com/words/flow-fields"},
  {"title":"Floraform","credit":"Nervous System","note":"場所ごとに異なる成長速度と、輪郭のひだが生まれる関係を見る。","url":"https://n-e-r-v-o-u-s.com/projects/floraform/"},
  {"title":"Typorganik Display","credit":"Sakarit Gunkhan / Tirakas","note":"太い欧字の輪郭から花や葉がはみ出す。どの部分が見えていれば文字を判別できるか。","url":"https://tirakas.com/project/typorganik/"},
  {"title":"British Flowers Week","credit":"Laura Brown Studio","note":"細い大文字の間に押し花を置き、茎の傾きと活字の縦線を響き合わせる。","url":"https://laurabrownstudio.com/work/british-flowers-week-dplxd"},
  {"title":"Honeysuckle Pattern · 1876","credit":"William Morris / MoMA","note":"大きな花から細い茎をたどる。葉の向きを変えながら反復の継ぎ目を隠している。","url":"https://www.moma.org/collection/works/4528"},
  {"title":"Dylan · 1966","credit":"Milton Glaser / MoMA","note":"髪の曲線が枝分かれする上部と、右下に短くまとめた角張った題字を見比べる。","url":"https://www.moma.org/collection/works/8108"},
  {"title":"Ver Sacrum · 1902","credit":"Koloman Moser / MoMA","note":"人物の髪の曲線、丸い枠、下の文字帯を順に追い、縦長の紙面のリズムを読む。","url":"https://www.moma.org/collection/works/133907"},
  {"title":"The Yardbirds, The Doors · 1967","credit":"Bonnie MacLean / MoMA","note":"額に沿って曲がるバンド名と、羽根のように広がる文字列の流れを追う。","url":"https://www.moma.org/collection/works/5475"},
  {"title":"Grateful Dead, Quicksilver Messenger Service · 1967","credit":"Wes Wilson / MoMA","note":"中央の骸骨を囲む白い文字が、アーチの内外でどれだけ伸縮するかを比べる。","url":"https://www.moma.org/collection/works/187016"},
  {"title":"The Wildflower · 1967","credit":"Victor Moscoso / MoMA","note":"左右の花の中心に潜む文字を探し、花の大きさに合わせて変わる字幅を比べる。","url":"https://www.moma.org/collection/works/201555"}
 ],
 'glitch':[
  {"title":"Magnet TV · 1965","credit":"Nam June Paik / Whitney Museum","note":"局所的な介入が、同じ画面の中の像をどのように歪めるか。","url":"https://whitney.org/collection/works/6139"},
  {"title":"A Vernacular of File Formats","credit":"Rosa Menkman","note":"ファイル形式の違いに応じて、画像の崩れ方が変わる例を比べる。","url":"https://beyondresolution.info/A-Vernacular-of-File-Formats-1"},
  {"title":"Rubik Glitch","credit":"NaN / Fontesk","note":"白い文字の輪郭が横に流れる。左端の G と右端の h で、ずれの幅を比べる。","url":"https://fontesk.com/glitch-font/"},
  {"title":"MultiType Glitch","credit":"Damián Guerrero / Cyanotype","note":"GLITCH の一字ごとに粒の大きさと密度が変わる。太い G と網目の H を見比べる。","url":"https://www.myfonts.com/collections/multitype-glitch-font-cyanotype"},
  {"title":"Glitch","credit":"Roman Polishchuk / MyFonts","note":"小文字の l と h の縦線を途中から横にずらし、丸い月の前で段差を際立たせる。","url":"https://www.myfonts.com/collections/glitch-font-roman-polishchuk"},
  {"title":"Hello Glitch · 2009","credit":"Antonio Roberts","note":"同じ三行の文字をコマごとに変形。字が欠けても元の並びが読み取れる境目を探す。","url":"https://www.hellocatfood.com/blog/hello-glitch/"},
  {"title":"Corrupt.epub · 2012","credit":"Benjamin Gaulon","note":"電子書籍のページが細い横線に変わり、文字の断片と白い空きだけが残る。","url":"https://recyclism.com/kindleglitcher.html"},
  {"title":"Interpretations of Reality · 2010","credit":"Antonio Roberts","note":"黒い帯の切れ目から緑がのぞく。紙面を横切る線の太さと、途切れる位置を追う。","url":"https://hellocatfood.com/projects/interpretations-of-reality/"},
  {"title":"Se7en · 1995","credit":"Kyle Cooper / Art of the Title","note":"文字の上下に擦れた残像が重なる。中央の 7 が V の位置で読める理由を考える。","url":"https://www.artofthetitle.com/title/se7en/"},
  {"title":"The Peripheral · 2022","credit":"Antibody / Art of the Title","note":"THE と PERIPHERAL が H で交差する。横一列の中で反転した二つ目の R を探す。","url":"https://www.artofthetitle.com/title/the-peripheral/"}
 ],
 'wayfinding':[
  {"title":"JR新宿駅サイン計画 · 1989","credit":"GKグラフィックス・GK設計","url":"https://www.gk-design.co.jp/sekkei/jr-east-sign.html","note":"案内の種類が変わるとき、情報の色分けと表示位置に何が共通するかを追う。"},
  {"title":"New York City Subway Street-Level Signage · 1979年版","credit":"Massimo Vignelli・Bob Noorda / MoMA","url":"https://www.moma.org/collection/works/89620","note":"黒い地に白い駅名を二行で組み、その下に路線を示す色付きの丸をまとめる。"},
  {"title":"Toronto Pearson Airport · Terminal 1","credit":"Michael Gericke / Pentagram","url":"https://www.pentagram.com/work/toronto-pearson-airport","note":"柱の高い位置に置く大きな識別文字と、低い位置に集める運航情報の差を見る。"},
  {"title":"横浜市高速鉄道のホームサイン · 1973","credit":"GK設計 / GK Design Group","url":"https://www.gk-design.co.jp/works/810/","note":"天井を走る濃い帯に、駅名と乗り場を黄色い長円で並べる。駅名は中央、数字はホームの両端に寄せる。"},
  {"title":"東京メトロ 各駅サイン設計","credit":"TREI","url":"https://trei.jp/works/tokyo_metro_station/","note":"頭上の「出口 4〜8」と壁面の出口一覧で黄色を共有する。離れて読む数字と近くで読む行き先の大きさを比べる。"},
  {"title":"南海電鉄 難波駅の乗り場案内 · 2025","credit":"GK京都・南海電鉄","url":"https://www.gk-kyoto.com/topics/2666","note":"細い水色の線で「5」から「6」までをつなぎ、間に路線名と行き先を和英二段で収める。"},
  {"title":"渋谷サインプロジェクト · 2019","credit":"竹内デザイン / 写真・Kazuki Imoto、Hayato Wakabayashi","url":"https://takeuchidesign.co.jp/shibuya-sign/","note":"高い位置の黄緑色の「i」を、目の高さの地図見出しにも小さく繰り返す。案内板を見つけてから読む順序を追う。"},
  {"title":"成田国際空港 第3ターミナル · 2015","credit":"伊藤直樹（PARTY・EPOCH） / EPOCH","url":"https://www.epoch-inc.jp/works/terminal_3/","note":"国内線と国際線を白黒反転した二区画に分ける。床の青いレーンが曲がる方向と壁の矢印を見比べる。"},
  {"title":"Port Authority Wayfinding Manual · 2020","credit":"Mijksenaar・W&CO / SEGD","url":"https://segd.org/projects/port-authority-wayfinding-manual/","note":"黒い案内板の端に色付きの矢印と記号を集める。独立した搭乗口の「B44」は番号だけで横幅を使い切る。"},
  {"title":"Heathrow Airport Bus Terminal","credit":"Wayfinder Ltd","url":"https://wayfinding.co.uk/our-projects/transport/heathrow-airport-bus-terminal/","note":"青い標識に小さな「Stand」と大きな数字を重ねる。奥へ続く列を斜めに見ても乗り場番号が先に読める。"}
 ],
 'concrete-poetry':[
  {"title":"alleinsein","credit":"Eugen Gomringer / Museum Modern Art Hünfeld","url":"https://www.museum-modern.art/en/eugen-gomringer-en/","note":"上下の行は同じ綴り。間の三行では空白で語が分かれ、異なる読み方が生まれる。"},
  {"title":"Acrobats · 1964","credit":"Ian Hamilton Finlay / Getty Research Institute","url":"https://www.getty.edu/research/exhibitions_events/exhibitions/concrete_poetry/","note":"展示作品の Acrobats では、左右へ交互に跳ぶ文字を目でつなぐと一語になる。"},
  {"title":"Forsythia · 1966","credit":"Mary Ellen Solt / Indiana University Libraries","url":"https://blogs.libraries.indiana.edu/lilly/2023/03/23/selections-from-flora-fauna-mary-ellen-solts-forsythia-in-flowers-in-concrete/","note":"根元の一語が上へ枝分かれする。円形や渦巻きの草稿と比べ、形を決めた文字の流れを追う。"},
  {"title":"川または州 · 1966","credit":"新国誠一 / 国立国際美術館","url":"https://www.nmao.go.jp/archive/exhibition/2008/post_141.html","note":"左上の「川」から右下の「州」へ、点が増えていく境界をたどる。少し離れると斜めの流れが現れる。"},
  {"title":"beba coca-cola · 1957","credit":"Décio Pignatari / Poesia Concreta","url":"https://www.poesiaconcreta.com.br/poema/beba.html","note":"上段の白い文字を分ける空きが、下に進むにつれ違う位置に現れる。最後の一語では字と字の間に移る。"},
  {"title":"silencio","credit":"Eugen Gomringer / edition-konkret","url":"https://www.galerie-konkret.de/newsletter-eugen-gomringer.html","note":"同じ言葉が並ぶ五行の中央にだけ一語分の空白がある。行の途中で声が止まる位置を確かめる。"},
  {"title":"dias dias dias · 1953","credit":"Augusto de Campos / Poesia Concreta","url":"https://poesiaconcreta.com.br/poema/dias.html","note":"異なる色の言葉が左右に散る。中央を縦に下る赤い言葉だけを先に読んでから、同じ高さの行を横に追う。"},
  {"title":"Pik Bou · 1966","credit":"Pierre Garnier / The Art Story","url":"https://www.theartstory.org/movement/concrete-poetry/","note":"短い語の反復が円の輪郭を作る。周縁と中央で語の間隔が変わり、紙の白さに濃淡が生まれる。"},
  {"title":"o pulsar · 1975","credit":"Augusto de Campos / Poesia Concreta","url":"https://www.poesiaconcreta.com.br/poema/pulsar.html","note":"黒地に浮く白い丸と星を上から探す。記号の大きさが行をまたいで変わるたび、語の輪郭が途切れる。"},
  {"title":"tudo está dito · 1974","credit":"Augusto de Campos / Poesia Concreta","url":"https://poesiaconcreta.com.br/poema/tudo.html","note":"上端と下端に読める大文字を手がかりに、中央で隣り合う字が白い線を共有する場所を探す。"}
 ],
 'art-deco':[
  {"title":"Étoile du Nord · 1927","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/5807","note":"下段の白い題字から星の下へ収束する線路をたどり、四辺を囲む細い文字と比べる。"},
  {"title":"Nord Express · 1927","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/105963","note":"上段の太い題字が、機関車と架線の斜線に沿って赤と紙色に切り替わる位置を見る。"},
  {"title":"Tabarin · 1928","credit":"Paul Colin / MoMA","url":"https://www.moma.org/collection/works/4995","note":"踊り手の足元で赤い文字が一字ずつ傾く。下の小さな水平の文字列とリズムを比べる。"},
  {"title":"Normandie · 1935","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/6091","note":"船首の中心線を下へたどる。左右に開いた船体の幅と、直下の白い船名の幅が揃う。"},
  {"title":"1935 Peugeot · 1935","credit":"Paul Colin / MoMA","url":"https://www.moma.org/collection/works/5400","note":"斜めに続く並木の間から車を探し、下端に重ねた白い年号と赤い曲線の社名を見比べる。"},
  {"title":"For All Theatres Travel Underground · 1931","credit":"E. McKnight Kauffer / MoMA","url":"https://www.moma.org/collection/works/6834","note":"細い大文字が角で向きを変え、仮面と楕円の影の周囲を二本のかぎ形に囲む。"},
  {"title":"Poster for l’R aperitif · 1933","credit":"Paul Colin / MoMA","url":"https://www.moma.org/collection/works/5415","note":"赤い R の穴に立つ給仕を目印に、一字の輪郭に沿って傾けた二列の小さな文字を読む。"},
  {"title":"Jean-Pierre Aumont · 1930年代","credit":"Paul Colin / MoMA","url":"https://www.moma.org/collection/works/5409","note":"上端の名前を二段に分け、縦に引き伸ばした姓の左端と、肖像の髪の位置を見比べる。"},
  {"title":"Dubo Dubon Dubonnet · 1932","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/5370","note":"三つの場面を左から追う。人物に色が入るたびに、下の銘柄も輪郭だけの文字から濃い青へ変わる。"},
  {"title":"Publicity Pays on the Underground · 1932","credit":"E. McKnight Kauffer / MoMA","url":"https://www.moma.org/collection/works/7065","note":"二行の太い文字に斜めの明暗をつけ、下の細い案内とどれほど奥行きが変わるかを見る。"}
 ],
 'edo-lettering':[
  {"title":"浅草歌舞伎の看板","credit":"伏木寿亭 / 歌舞伎美人","url":"https://www.kabuki-bito.jp/special/more/lixil-shokunin/post-shokunin-20/3/","note":"演目の太い縦列と細い開演時刻の列を並べ、文字数が違っても看板の高さを揃える。"},
  {"title":"人形町・末廣のビラ · 1966・1970","credit":"橘右近 / 日本芸術文化振興会","url":"https://www2.ntj.jac.go.jp/dglib/contents/learn/edc20/syoutai/hairu/index2.html","note":"上下の段に並ぶ出演者名。文字の右肩が上がり、隣の名前との白が細く残る。"},
  {"title":"木版千社札","credit":"橘右之吉 / UNOS","url":"https://unos.co.jp/%E6%9C%A8%E7%89%88%E5%8D%83%E7%A4%BE%E6%9C%AD/","note":"太細二本の枠の中で、同じ名を墨文字と白抜きにしたときの線の太さを比べる。"},
  {"title":"南座「吉例顔見世興行」のまねき · 2026","credit":"井上玉清 / 歌舞伎美人","url":"https://www.kabuki-bito.jp/news/10337/","note":"「尾上辰之助」の細長い板で、画数の少ない「上」も左右へ筆を張り、前後の字と幅を揃える。"},
  {"title":"歌舞伎座 絵本番付 · 1891","credit":"歌舞伎座「文字で観る歌舞伎」","url":"https://www.kabuki-za.co.jp/sya/vol26.html","note":"角枠の中の三列と、右隣の大きくうねる題字を比べる。墨の密度を枠の内外で変えている。"},
  {"title":"寄席風流 住吉踊り連中","credit":"橘右之吉 / UNOS","url":"https://unos.co.jp/%E6%B1%9F%E6%88%B8%E6%96%87%E5%AD%97/","note":"中央の題名だけが二段を貫く。左右の名前は亭号を細く、下の名を太く組んで上下端を揃える。"},
  {"title":"大相撲葛城場所 板番付 · 2012","credit":"葛城市観光案内所 / 葛城市","url":"https://www.guidoor.jp/katsuragi-city/news/sumo-column-1-yokozuna-banzuke/","note":"中央の縦列を軸に、上段から下段へ力士の名が小さくなる。墨の密度で順位を読み分ける。"},
  {"title":"「東京吉兆」の札と角字","credit":"津多屋・加藤木大介 / つきじ江戸文字と歴史伝承の会","url":"https://tsukiji-edomoji.or.jp/works/","note":"左右の札で「吉兆」の丸みと払いを見比べる。中央では同じ四文字を直線に置き換え、正方形に収める。"},
  {"title":"栄神會の本染め半纏「栄神」","credit":"浅草絆纒屋","url":"https://hantenya.co.jp/odameido-honzome-hanten-sampuru-1/","note":"背中の二文字をひと続きの大紋として読む。黒の周りに白い縁を残し、灰色の生地から浮かせる。"},
  {"title":"浅草寺本堂 大提灯「志ん橋」","credit":"東京新橋組合奉納 / 写真・浅草寺","url":"https://www.atpress.ne.jp/news/210328","note":"朱の曲面に太い黒を重ね、白く縁取る。小さな「ん」が上下の漢字の間に収まる位置を見る。"}
 ],
 'blackletter':[
  {"title":"Biblia latina · 1455","credit":"Johann Gutenberg / 米国議会図書館","url":"https://www.loc.gov/exhibits/bibles/interactives/gutenberg/text.html","note":"密に並ぶ本文の縦画と、赤を加えた箇所の視線の止まり方を比べる。"},
  {"title":"Gothique Composée · 1835","credit":"Jean Midolle / Letterform Archive","url":"https://letterformarchive.org/news/jean-midolle/","note":"建築装飾で組んだ大文字の白黒版と彩色版を比較し、字の骨格がどこに残るかを探す。"},
  {"title":"Kinzig · 2020","credit":"Jeremy Tribby / Type West","url":"https://typewest.letterformarchive.org/2020/typeface/kinzig/","note":"極端に幅の狭い欧字を並べ、太い縦画と斜めに切った筆端を一続きの模様として読む。"},
  {"title":"Blackletter Sorts: German Full Face","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/black-letter","note":"左に揃えた大文字列を上から追う。黒いふくらみが小さくなると、字の内側に残る白の輪郭が際立つ。"},
  {"title":"Blackletter Sorts: German Condensed","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/blackletter-sorts-german-condensed","note":"縦長の字を続けた列と単独で置いた字で、細いすき間がどのように見えるか比べる。"},
  {"title":"Sachsenwald","credit":"Berthold Wolpe・Toshi Omagari / Typographica","url":"https://typographica.org/typeface-reviews/sachsenwald/","note":"幾何学的な大文字の行と、小文字の縦画が細かく連なる行を比べる。字面の濃さが段ごとに変わる。"},
  {"title":"Darka","credit":"Gabriel Martínez Meave / Typographica","url":"https://typographica.org/typeface-reviews/darka/","note":"頭文字から伸びる細い曲線が行の間を縫う。太い縦画と髪の毛ほどの飾り線を見分ける。"},
  {"title":"Moyenage","credit":"František Štorm / Typographica","url":"https://typographica.org/typeface-reviews/moyenage/","note":"上の幅広い大文字と下の細長い行で、折れ曲がる筆の角度と字の幅を見比べる。"},
  {"title":"Blaktur","credit":"Ken Barber / Typographica","url":"https://typographica.org/typeface-reviews/blaktur/","note":"太い斜線が隣の字と接する直前に残る白い三角形を探す。小さな行ではそれがどんな点に見えるか。"},
  {"title":"Cloisterfuch","credit":"Matthijs Herzberg / Typographica","url":"https://typographica.org/typeface-reviews/cloisterfuch/","note":"同じ黒い活字が下の段ほど大きくなる。文字の右上から飛び出す小さな角に注目。"}
 ],
 'dada':[
  {"title":"Kleine Dada Soirée · 1922","credit":"Theo van Doesburg, Kurt Schwitters / MoMA","url":"https://www.moma.org/collection/works/5533","note":"斜めに走る赤い大文字を、向きの違う黒い活字が何度も横切る。"},
  {"title":"Salon Dada 展ポスター · 1921","credit":"Tristan Tzara / MoMA","url":"https://www.moma.org/collection/works/280315","note":"上半分の小さな囲みと、下半分で一字ごとに傾きが変わる展覧会名を見比べる。"},
  {"title":"DADA soulève tout · 1921","credit":"Tristan Tzara / MoMA","url":"https://www.moma.org/collection/works/184054","note":"整列した本文の左で、短い肯定と否定が交互に跳ねる。"},
  {"title":"Mouvement Dada · 1919","credit":"Francis Picabia / MoMA","url":"https://www.moma.org/collection/works/35993","note":"黒い枠の中の「DADA」から、円周や細い線に沿って散らばる人名へ。縦の黒帯が視線を引き戻す。"},
  {"title":"Mouvement Dada 便箋 · 1921","credit":"Tristan Tzara / MoMA","url":"https://www.moma.org/collection/works/196997","note":"背の高い大文字の間に小さな字が沈む。右にずらした「DADA」と左の細長い一覧の間に大きな空白が残る。"},
  {"title":"Wat is Dada? · 1923","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/220953","note":"巨大な「WAT」と「DADA」の間に小さな「is」が挟まる。下端で疑問符だけが一列に繰り返される。"},
  {"title":"Die Kathedrale · 1920","credit":"Kurt Schwitters / MoMA","url":"https://www.moma.org/collection/works/15167","note":"細い手書きの題字を白い紙片が横切る。紙片の中だけで太い小文字の「dada」が斜めに立ち上がる。"},
  {"title":"新雑誌『Merz』のポスター · 1923年頃","credit":"Kurt Schwitters / MoMA","url":"https://www.moma.org/collection/works/217720","note":"大きな誌名と人名を水平に置き、下で小さな本文の行頭だけを右へずらす。斜めの余白が生まれる位置を見る。"},
  {"title":"Reklame für mich · 1920","credit":"Johannes Baader（台紙のポスターは Raoul Hausmann） / MoMA","url":"https://www.moma.org/collection/works/178101","note":"新聞の横長の見出しと、向きを変えた肖像写真を追う。貼り重ねた紙の縁で、活字の太さと行の向きが切り替わる。"},
  {"title":"Merz-Matinéen · 1923","credit":"El Lissitzky / MoMA","url":"https://www.moma.org/collection/works/7535","note":"「MERZ」の上に一字だけ飛び出す「P」を見つける。下では縦横の活字が交差し、人物名の二行が右の黒い楕円を横切る。"}
 ],
 'de-stijl':[
  {"title":"De Stijl · 1917","credit":"Vilmos Huszár / MoMA","url":"https://www.moma.org/collection/works/7893","note":"上の誌名と下の図形に同じ太さの水平・垂直の短い線を探す。"},
  {"title":"De Stijl NB 73/74 · 1926","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/7899","note":"赤い大文字と黒い誌名が交差する。左下の号数と右の縦組みが囲う空白に注目。"},
  {"title":"De Stijl NB 封筒 · 1926","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/203228","note":"縦向きの誌名を左に寄せ、右側に宛名のための広い余白を残す。"},
  {"title":"Hagemeijer & Co. 便箋 · 1919","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/203220","note":"上段の黒い社名と青い「AMSTERDAM」を比べる。字の内側の白い長方形と、小さな活字の列が縦に揃う。"},
  {"title":"Tentoonstelling v.d. Leck · 1919","credit":"Bart van der Leck / MoMA","url":"https://www.moma.org/collection/works/405585","note":"上下の細い題字を作る短い線が、中央の図にも現れる。青い帯、赤い線、赤い面で揃えた横幅を確かめる。"},
  {"title":"Delftsche Slaolie ポスター下絵 · 1919","credit":"Bart van der Leck / MoMA","url":"https://www.moma.org/collection/works/217868","note":"赤い商品名の下と青い地名の上で、二本の横線が人物を挟む。瓶と顔にも短い直線を探す。"},
  {"title":"De Stijl NB · 1920年代","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/198751","note":"左上の誌名を作る矩形の間を白い筋が横切る。下端で一段の本文が二段へ分かれる位置を見る。"},
  {"title":"De Stijl NB メモ用紙 · 1926","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/203227","note":"左の赤い「NB」と右端の赤い縦組みが本文を挟む。下辺の細い赤い活字が両者をつなぐ。"},
  {"title":"De Stijl NB はがき（デル・マル宛て） · 1927","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/198748","note":"左半分では手書きが誌名を横切り、右半分では宛名が罫線に沿う。黒い縦線を境に筆跡の密度が変わる。"},
  {"title":"アムステルダム市立美術館 現代美術・デザイン・建築展ポスター · 1929","credit":"Vilmos Huszár / MoMA","url":"https://www.moma.org/collection/works/178174","note":"斜めに渡した展覧会名の中で、直角に折れる字画を追う。左下の都市名と日付は水平のまま残る。"}
 ],
 'new-wave':[
  {"title":"The Modern Poster · 1988","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/4981","note":"右下に三行で組んだ題名と、赤い網点の上で一字ずつ螺旋を描く同じ言葉を見比べる。"},
  {"title":"Das Schweizer Plakat · 1984","credit":"Wolfgang Weingart / MoMA","url":"https://www.moma.org/collection/works/7085","note":"粗い網点の風景に重ねた下端の黒い題字と、隙間に差し込まれた小さな日付を追う。"},
  {"title":"Snow White + the Seven Pixels · 1986","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/7177","note":"画素の角が残る題字と黄色い縞が交差する上部から、左下で向きの変わる細い文字へ視線を移す。"},
  {"title":"Workspace · 1987","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/451610","note":"上から垂れる黒い帯の縦の題名と、青い椅子に沿って右下へ傾く文字を読み比べる。"},
  {"title":"Typographic Process, Nr 2. From Simple to Complex · 1973","credit":"Wolfgang Weingart / MoMA","url":"https://www.moma.org/collection/works/86504","note":"上段の細い水平の行から下段へ目を移すと、活字が斜めに回転し、太い記号と隣り合う。"},
  {"title":"Emigre 10, Cranbrook · 1988","credit":"Emigre Inc., Rudy VanderLans, Zuzana Licko / MoMA","url":"https://www.moma.org/collection/works/112308","note":"縦長の白い誌名の下に、異なる幅の活字と筆記体が並ぶ。中央の X をまたぐ二行の隙間に注目する。"},
  {"title":"Piet Zwart · 1974","credit":"Gert Dumbar / MoMA","url":"https://www.moma.org/collection/works/4972","note":"天井に斜めに置いた細い人名から、床の紙面を囲む黒い四角へ、奥行きに沿って視線を移す。"},
  {"title":"Emigre 12, Press Time! · 1989","credit":"Emigre Inc., Rudy VanderLans, Zuzana Licko / MoMA","url":"https://www.moma.org/collection/works/112310","note":"左端の横倒しの誌名と下端の角ばった文字を読み分け、赤い写真が重なる位置で線の濃さを比べる。"},
  {"title":"AIGA Communication Graphics · 1994","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/451608","note":"人体を形作る密な点と波線から、右の細い文字が交差する水平線へ目を移す。"},
  {"title":"Emigre 3, The Magazine That Ignores Boundaries · 1985","credit":"Emigre Inc., Rudy VanderLans, Zuzana Licko / MoMA","url":"https://www.moma.org/collection/works/112301","note":"縦長の桃色の誌名が写真の上端をまたぐ。下の大きな白い 3 と、細かい人名の行の高さを比べる。"}
 ],
 'letterpress':[
  {"title":"Type Specimen: Aldine","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/hamilton-specimen-aldine","note":"太いセリフの付いた大文字を五字ずつ組む。段ごとの黒い量と、揃わずに残る行末を見る。"},
  {"title":"Diamond Wooden Type Works 見本帳 · 1975年頃","credit":"Diamond Wooden Type Works / Letterform Archive","url":"https://letterformarchive.org/news/diamond-wooden-type-works/","note":"Pakeezah No. 3 の複数サイズを見比べ、同じ書体で一行の密度が変わる様子を読む。"},
  {"title":"Power of the Press","credit":"Hatch Show Print","url":"https://shop.hatchshowprint.com/products/hatch-show-print-power-of-the-press-poster-14960","note":"長い単語を大きく、短い語を小さく置き、段を追うごとに題字を右へ送る。"},
  {"title":"Artz in Orange","credit":"Erik Spiekermann（書体） / Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/artz-specimen","note":"左の縦長の書体名と右に並ぶ大文字を見比べる。橙の紙が字の内側からのぞく。"},
  {"title":"Hamilton Wood Type · 2024","credit":"Taekyeom Lee（デザイン）・Alexander Landerman（印刷） / Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/hamilton-wood-type-by-sandoll-press","note":"単語の途中で段を切る。水色とピンクが重なった部分をたどると、太い字の形がつながる。"},
  {"title":"Exclamation Print","credit":"Hatch Show Print","url":"https://shop.hatchshowprint.com/products/exclamation-re-strike","note":"黒い感嘆符を挟む二つの赤い形に注目。横棒とアポストロフィを別の位置に置くと記号の重心が変わる。"},
  {"title":"(Type)Faces of Hamilton","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/typefaces-of-hamilton-poster","note":"同じ大きさの枠に異なる書体を並べる。細い字の左右に残る白と、太い字の中に残る白を比べる。"},
  {"title":"Marquis the Magician","credit":"Hatch Show Print","url":"https://shop.hatchshowprint.com/products/hatch-show-print-marquis-the-magician-re-strike-265029","note":"斜めの名前と下端に水平に組んだ肩書きの間に、黒い三角の余白が残る。"},
  {"title":"Type Specimen: Coronet","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/coronet-type-specimine-poster","note":"一行目の斜めの上がり方が、後に続く三行にも繰り返される。細い線の字が集まる場所を見る。"},
  {"title":"A Place For Everything","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/a-place-for-everything","note":"大きな頭文字と小さな活字が同じ段に収まる。異なる太さの罫がどこで段を区切るかを見る。"}
 ],
 'constructivism':[
  {"title":"Let’s Fulfill the Plan of Great Works · 1930","credit":"Gustav Klutsis / MoMA","url":"https://www.moma.org/collection/works/6487","note":"右下の小さな手から左上の大きな手を追い、腕の両側で白い見出しが同じ角度に傾く様子を見る。"},
  {"title":"Rechevik. Stikhi (Orator. Verse) · 1929","credit":"Aleksandr Rodchenko / MoMA","url":"https://www.moma.org/collection/works/16455","note":"交差する黒い斜線が右の菱形に集まり、赤い題字が右へ行くほど小さくなる。"},
  {"title":"USSR Russische Ausstellung · 1929","credit":"El Lissitzky / MoMA","url":"https://www.moma.org/collection/works/6758","note":"額と建物に重ねた赤い文字を追い、左端の赤い縦帯で読みの方向が変わる位置を見る。"},
  {"title":"Dlia golosa (For the Voice) · 1923","credit":"El Lissitzky / MoMA","url":"https://www.moma.org/collection/works/14473","note":"大きな M の二本の縦画の間を、赤い帯に載った題名が下へ抜ける。横に続く著者名と交わる位置を見る。"},
  {"title":"Man with a Movie Camera · 1929","credit":"Vladimir Stenberg, Georgii Stenberg / MoMA","url":"https://www.moma.org/collection/works/217943","note":"画面の端から中心へ、だんだん小さくなる文字を追う。渦を挟んで、空へ伸びる両腕と脚がつながる。"},
  {"title":"The Development of Transportation, The Five-Year Plan · 1929","credit":"Gustav Klutsis / MoMA","url":"https://www.moma.org/collection/works/5254","note":"黄色い空を右下へ走る赤い文字の先に、機関車の正面の赤い星が置かれている。"},
  {"title":"Pro eto. Ei i mne (About This. To Her and to Me) · 1923","credit":"Aleksandr Rodchenko / MoMA","url":"https://www.moma.org/collection/works/16012","note":"頭の輪郭と重なるところで上段の青い文字が白く抜ける。下段では著者名を白い帯に収める。"},
  {"title":"Erste russische Kunstausstellung · 1922","credit":"El Lissitzky / MoMA","url":"https://www.moma.org/collection/works/15004","note":"黒い縦画を軸に、上部で円弧を描く文字から中央の水平な KUNST、下端の年号へと向きが変わる。"},
  {"title":"Anti-Imperialist Exhibition · 1931","credit":"Gustav Klutsis / MoMA","url":"https://www.moma.org/collection/works/4819","note":"左側の黄地を斜めに上る三行が、中央の二本の管にぶつかる。右上の水平な小見出しと角度を比べる。"},
  {"title":"Symphony of a Great City · 1928","credit":"Vladimir Stenberg, Georgii Stenberg / MoMA","url":"https://www.moma.org/collection/works/7307","note":"傾いたビルの右辺に沿って細い文字が上り、下端の赤い題字は窓の列と同じ向きに傾く。"}
 ],
 'futurism':[
  {"title":"Zang Tumb Tumb · 1914","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/31450","note":"大きな題字の下で同じ音が右下へ小さくなり、距離と音量が結びつく。"},
  {"title":"Les mots en liberté futuristes · 1919","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/105575","note":"傾いた黒い三行に、縦方向の赤い活字が差し込む。視線が曲がる位置を追う。"},
  {"title":"Vive la France · 1914–15","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/36625","note":"曲線に沿って連なる小さな文字と、急に現れる大きな文字の速度差を読む。"},
  {"title":"In the Evening, Lying on Her Bed, She Reread the Letter from Her Artilleryman at the Front · 1919","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/7680","note":"中央で弧を描く大文字と、下へ集まる細かな語を比べる。続けて打った同じ字が音を長く引き延ばす。"},
  {"title":"Depero Futurista · 1927","credit":"Fortunato Depero / MoMA","url":"https://www.moma.org/collection/works/13429","note":"左のボルトから右上へ、表紙を斜めに駆け上がる二行を追う。三角形の境界で一つの文字の明暗が切り替わる。"},
  {"title":"Parole in libertà futuriste, tattili-termiche olfattive · 1932","credit":"Tullio d’Albisola / MoMA","url":"https://www.moma.org/collection/works/17881","note":"左から延びる橙の帯に黒い題字が重なる。三つの赤い三角が、視線を右へ段階的に送る。"},
  {"title":"Secolo XX, no. 10 · 1929","credit":"Fortunato Depero / MoMA","url":"https://www.moma.org/collection/works/218683","note":"斜めの誌名を黄と灰の境目で二色に分け、下の巨大な黒い二文字に小さな橙の二文字を重ねている。"},
  {"title":"1928 · 1928年頃","credit":"Fortunato Depero / MoMA","url":"https://www.moma.org/collection/works/218680","note":"緑の二つの形と赤い数字が、右へ一段ずつ下がる。上下の白い細線が数字の輪郭を強調する。"},
  {"title":"Fortunato Depero 便箋 · 1928","credit":"Fortunato Depero / MoMA","url":"https://www.moma.org/collection/works/198552","note":"便箋の上端に集まった黒い見出しから、右辺を縦に走る赤い活字へ目を送る。中央の手書きとの密度差を見る。"},
  {"title":"Bitter Campari · 1926","credit":"Fortunato Depero / MoMA","url":"https://www.moma.org/collection/works/5620","note":"せり上がる帯に沿って商品名が傾き、人物の腕とテーブルの縁がその方向を受け継ぐ。"}
 ],
 'psychedelic':[
  {"title":"Eric Burdon and the Animals, Mother Earth, Hour Glass · 1967","credit":"Bonnie MacLean / MoMA","url":"https://www.moma.org/collection/works/8790","note":"頭飾りの波打つ赤い帯を境に、上下の文字が隙間を埋めるように伸び縮みする。"},
  {"title":"Quicksilver Messenger Service, Mount Rushmore, Big Brother and the Holding Company, Blue Cheer · 1967","credit":"Victor Moscoso / MoMA","url":"https://www.moma.org/collection/works/5418","note":"上下の文字列から伸びる細い線が、青と緑の境で二つの渦へ巻き込まれる。"},
  {"title":"The Sound · 1966","credit":"Wes Wilson / MoMA","url":"https://www.moma.org/collection/works/8896","note":"人物の腕に沿った上部の弧と、腰のくびれに合わせて左右に広がる文字の幅を比べる。"},
  {"title":"Jefferson Airplane, Grateful Dead · 1966","credit":"Wes Wilson / MoMA","url":"https://www.moma.org/collection/works/8858","note":"二組のバンド写真に挟まれた赤い文字が、器のように中央でくびれる。両側には日付が丸く収まる。"},
  {"title":"Young Bloods, The Youngbloods, The Other Half, Mad River · 1967","credit":"Victor Moscoso / MoMA","url":"https://www.moma.org/collection/works/7227","note":"向き合う二つの横顔に沿って文字が同心円を描く。青から緑に色が移る境を追う。"},
  {"title":"Bo Diddley, Quicksilver Messenger Service · 1967","credit":"Stanley Mouse, Alton Kelley / MoMA","url":"https://www.moma.org/collection/works/200379","note":"二段にした太い赤の名前から、横顔の額に沿う細い文字へ、行の高さがどう変わるかを見る。"},
  {"title":"Grateful Dead, Junior Wells, Chicago Blues Band, and The Doors · 1966","credit":"Wes Wilson / MoMA","url":"https://www.moma.org/collection/works/5583","note":"顔の額をなぞって文字の下端が持ち上がる。左の低い位置で、行がどのように折り重なるかを見る。"},
  {"title":"The Young Bloods, The Seigal Schwall Band · 1967","credit":"Victor Moscoso / MoMA","url":"https://www.moma.org/collection/works/200002","note":"写真を囲む上部のアーチに沿う文字と、下部の狭い長方形に繰り返す文字の向きを比べる。"},
  {"title":"New Year Bash, 1966–67 · 1966","credit":"Wes Wilson / MoMA","url":"https://www.moma.org/collection/works/8898","note":"両側の顔の間で、赤い文字列がひょうたん形に膨らむ。上下に置いた直線的な見出しと数字が枠を作る。"},
  {"title":"Clean-In, Spring Mobilization, Haight-Ashbury Neighborhood · 1967","credit":"Victor Moscoso / MoMA","url":"https://www.moma.org/collection/works/187017","note":"中央の緑の長方形を囲む花と、対角の二隅を斜めに埋める桃色の文字を見分ける。"}
 ],
 'chirashi':[
  {"title":"継色紙「なつのよは」 · 11世紀","credit":"伝小野道風筆 / 東京国立博物館","note":"上の句を右上から、下の句を左の低い位置から書き出す。中央の広い空きと左上の余白が、句の切れ目を示す。","url":"https://emuseum.nich.go.jp/detail?content_base_id=100414&content_part_id=0&content_pict_id=0&langId=ja&webView=0"},
  {"title":"寸松庵色紙「ちはやふる」 · 11世紀","credit":"伝紀貫之筆 / 京都国立博物館","note":"紙の右下と左上に文字を分ける。各列の書き出しを少しずつずらし、二つのまとまりの間に斜めの余白を通す。","url":"https://emuseum.nich.go.jp/detail?content_base_id=101354&content_part_id=0&content_pict_id=0&langId=ja"},
  {"title":"古今和歌集（元永本）上帖 · 12世紀","credit":"藤原定実筆と推定 / 東京国立博物館","note":"金銀の箔が散る見開きで、上端から始まる列と中ほどに置いた短い列を見比べる。行間の幅を変えて歌のまとまりを作る。","url":"https://emuseum.nich.go.jp/detail?content_base_id=100171&content_part_id=0&content_pict_id=0&langId=ja&webView="},
  {"title":"継色紙「われみても」 · 10〜11世紀","credit":"伝紀貫之筆 / 九州国立博物館","note":"右の藍紙に長い列を寄せ、紙を継いだ境から左へ短い列を下げていく。最後の列の先に、紙幅の半分近い空きが残る。","url":"https://emuseum.nich.go.jp/detail?content_base_id=101341&content_part_id=1&content_pict_id=0&langId=ja&webView=null"},
  {"title":"寸松庵色紙「秋のつき」 · 11世紀","credit":"伝紀貫之筆 / 東京国立博物館","note":"右の列は左へ移るごとに書き出しが下がる。中央で一度高く戻り、左の短い列へ再び下がる。","url":"https://emuseum.nich.go.jp/detail?content_base_id=100384&content_part_id=000&content_pict_id=0&langId=ja"},
  {"title":"古今和歌集巻第十八断簡（本阿弥切） · 平安時代","credit":"伝小野道風筆 / 京都国立博物館","note":"右から中央へ、行末を下にそろえながら書き出しを段々に下げる。左端で長い二列が立ち、上の余白を囲む。","url":"https://emuseum.nich.go.jp/detail?content_base_id=101051&content_part_id=127&content_pict_id=0&langId=ja&webView="},
  {"title":"古今和歌集巻第二断簡（中山切） · 鎌倉時代","credit":"伝九条兼実筆 / 京都国立博物館","note":"中央で短い二列を上下にずらす。その左右に長く続くかなの列を置き、左下の金銀が散る部分まで筆を運ぶ。","url":"https://emuseum.nich.go.jp/detail?content_base_id=101051&content_part_id=044&content_pict_id=0"},
  {"title":"松下絵和歌巻断簡 · 17世紀初頭","credit":"本阿弥光悦筆・伝俵屋宗達下絵 / メトロポリタン美術館","note":"金の松並木をまたいで「秋の露」を太く書く。その左は細い列を低い位置から始め、丘の傾きに沿って行末を下げる。","url":"https://www.metmuseum.org/art/collection/search/845138"},
  {"title":"宮内卿「秋の歌」 · 1620年代半ば","credit":"本阿弥光悦筆・伝俵屋宗達下絵 / メトロポリタン美術館","note":"小さくまとまった「宮内卿」の両側に広い間を取る。左の長い歌は列を移るたびに書き出しを下げ、短い列の上に大きく空きを残す。","url":"https://www.metmuseum.org/art/collection/search/78165"},
  {"title":"桜下絵和歌色紙（紀貫之の歌） · 17世紀中〜後半","credit":"尾形宗謙筆 / メトロポリタン美術館","note":"右上の「花」、中央下の「貫之」、左の「風」を太い墨でつなぐ。間に挟んだ細いかなの列が、濃い三か所を引き立てる。","url":"https://www.metmuseum.org/art/collection/search/54779"}
 ],
 'jazz':[
  {"title":"John Coltrane, Blue Train","credit":"Reid Miles, Francis Wolff, Blue Note Records / German Historical Institute","note":"画面いっぱいの青い肖像の上で、白い大文字のアルバム名と緑の小文字の奏者名が一本の基線を共有する。","url":"https://www.immigrantentrepreneurship.org/images/john-coltrane-blue-train-album-cover-1957/"},
  {"title":"Freddie Hubbard, Hub-Tones · 1962","credit":"Reid Miles, Francis Wolff, Blue Note Records / MoMA","note":"並んだ黒い縦帯の一本だけが下へ伸び、赤い演奏写真がのぞく。その下の赤い奏者名まで視線を通す。","url":"https://www.moma.org/collection/works/185424"},
  {"title":"Jackie McLean, It’s Time! · 1964","credit":"Reid Miles, Blue Note Records / MoMA","note":"右上の小さな肖像と赤い名前を起点に、題名の末尾の感嘆符が下へ何行も反復する様子を見る。","url":"https://www.moma.org/collection/works/185718"},
  {"title":"Larry Young, Unity · 1966","credit":"Reid Miles, Blue Note Records / MoMA","note":"五文字を二段に詰め、上下の黒い画線をつなぐ。左上の U の空間にだけ、赤い円が四つ転がる。","url":"https://www.moma.org/collection/works/185423"},
  {"title":"Lee Morgan, The Rumproller · 1965","credit":"Reid Miles, Blue Note Records / MoMA","note":"左上では題と奏者名を小さく水平に置き、同じ二行を大きく引き伸ばして左下から右上へうねらせる。","url":"https://www.moma.org/collection/works/185643"},
  {"title":"Joe Henderson, In ’n Out · 1964","credit":"Reid Miles, Blue Note Records / MoMA","note":"上段の i の下端は下向きの矢印に、下段の t の横棒は右向きの矢印になる。文字を読みながら目も二度曲がる。","url":"https://www.moma.org/collection/works/185742"},
  {"title":"Jutta Hipp with Zoot Sims · 1957","credit":"Reid Miles, Blue Note Records / MoMA","note":"上端の白い一行に対して、黄緑の短い棒をわずかに傾けながら七段に並べる。ところどころで青い一本が拍をずらす。","url":"https://www.moma.org/collection/works/185422"},
  {"title":"Lou Donaldson, Sunny Side Up · 1960","credit":"Reid Miles, Blue Note Records / MoMA","note":"題の最後の二文字だけを白抜きにして左右の端で切る。大きな p の下端と小さな SUNNY SIDE の基線が揃う。","url":"https://www.moma.org/collection/works/185644"},
  {"title":"Fifty Years of Jazz Guitar · 1976","credit":"Paula Scher, Nick Fasciano / MoMA","note":"数字から楽器名まで各段の字幅を変え、木目の上で両端を揃える。短い OF が上下の太い語をつなぐ。","url":"https://www.moma.org/collection/works/189255"},
  {"title":"Keith Jarrett, The Köln Concert · 1975","credit":"Keith Jarrett / ECM Records","note":"深くうつむく奏者の写真から上下に白場をとる。上の二行と下の小さなレーベル名が写真の中心を通る。","url":"https://ecmrecords.com/product/the-koln-concert-keith-jarrett/"}
 ],
 'map':[
  {"title":"Boston Typographic Map（部分）","credit":"Axis Maps / ICA Commission on Map Design","note":"青い文字列が水域を埋める。大きな赤い通りの名が細い文字列を横切る場所で、道の幅を読む。","url":"https://mapdesign.icaci.org/2014/06/mapcarte-179365-typographic-maps-by-axis-maps-2010/"},
  {"title":"London’s Kerning Map","credit":"NB: Studio / LABoral","note":"同じ白地に細かな活字が集まる。離れて見たときに浮かぶ道筋と、近くで読む地名を往復する。","url":"https://laboralcentrodearte.org/en/artworks/londons-kerning-map-1996-2/"},
  {"title":"Philadelphia Explained","credit":"Paula Scher・Tyler School of Artの参加者 / Pentagram","note":"太い幹線と細い街路を壁から床までたどる。文字が向きを変えながら道の分岐を知らせる。","url":"https://www.pentagram.com/work/philadelphia-explained/story"},
  {"title":"Amsterdam · 2008","credit":"Mark Andrew Webber / 作家公式サイト","note":"運河の弧に沿って地名が何重にも曲がる。文字の大小や向きが変わっても、太い黒の帯をたどると水路がつながる。","url":"https://markandrewwebber.com/product/amsterdam/"},
  {"title":"Map of NYC (Gold/Anthracite) · 2019","credit":"Ursula Hitz / Eight Editions","note":"金色の川に挟まれたマンハッタンでは地名が細長く詰まる。右岸の大きく膨らんだ Queens と字幅を見比べる。","url":"https://eighteditions.com/products/map-of-nyc-gold-anthracite"},
  {"title":"TYPOMAPS — The World in Words","credit":"Dirk Schächter / TYPOMAPS","note":"CANADA を CA と NADA に割り、RUSSIA は一行で横に伸ばす。国名の改行位置と文字の大きさが大陸の輪郭を作る。","url":"https://www.typomaps.net/"},
  {"title":"London Postcodes Map","credit":"South London Prints / Place in Print","note":"金色のテムズ川を目印に郵便番号を読む。都心では短い記号が密集し、郊外では一つの番号が大きく広がる。","url":"https://www.placeinprint.com/products/art-prints/south-london-prints/london-postcodes-map"},
  {"title":"TypeMap: Bikelane Toronto","credit":"Jerry Wang・Yufeng Zhao / InterAccess","note":"黒い地図の上で TORONTO や BIKELANE が斜めに繰り返される。行の途中で灰色から緑や橙に変わる場所を追う。","url":"https://www.interaccess.org/events/typemap-bikelane-toronto-ia-gateway"},
  {"title":"Bath Linocut Map Print · 2024","credit":"Mark Andrew Webber / 作家公式サイト","note":"赤い中心街と黒い周辺部を一つの円に収める。下端の線路をたどると、上下の地名が線路のカーブに沿って回転する。","url":"https://markandrewwebber.com/product/bath/"},
  {"title":"The Culture Map of London · 2023","credit":"Dex / People of Print","note":"白く抜いたテムズ川の左上に THE BEATLES、下方に DAVID BOWIE が見える。太い人名を起点に周囲の小さな文字を読む。","url":"https://peopleofprint.com/editorial/features/creative-maps-of-london-by-dex/"}
 ],
 'cartouche':[
  {"title":"名所江戸百景 大はしあたけの夕立 · 1857","credit":"歌川広重 / メトロポリタン美術館","note":"右上に赤い縦長のシリーズ名と黄色い地名札を寄せ、左下の署名にも赤を使う。二つの赤を結ぶと橋と同じ右上がりになる。","url":"https://www.metmuseum.org/art/collection/search/37386"},
  {"title":"冨嶽三十六景 神奈川沖浪裏 · 1830〜32年頃","credit":"葛飾北斎 / メトロポリタン美術館","note":"左上の波が立ち上がる手前に細い枠を収める。枠内でシリーズ名を一列、地名を小さな二列に分ける。","url":"https://www.metmuseum.org/art/collection/search/36491"},
  {"title":"東海道五十三駅名画之書分 神奈川 · 1864","credit":"歌川国貞（三代豊国） / メトロポリタン美術館","note":"右上の黒い題簽に赤い地名札を添える。下段では役者の顔を囲むように、細い色札を左右の縁に振り分ける。","url":"https://www.metmuseum.org/art/collection/search/73611"},
  {"title":"百人一首 乳母が絵とき 参議篁 · 1835年頃","credit":"葛飾北斎 / メトロポリタン美術館","note":"右上に細長い赤い札を立て、和歌を収めた黄色い枠を左に重ねる。枠の左端と、崖から身を乗り出す人物の距離を見る。","url":"https://www.metmuseum.org/art/collection/search/55734"},
  {"title":"誠忠義士肖像 大星由良之助良雄 · 1852","credit":"歌川国芳 / メトロポリタン美術館","note":"右上の赤い題を丸みのある緑の枠で囲む。すぐ左の青い名札を細長い四角にして、二つの札の役割を形で分ける。","url":"https://www.metmuseum.org/art/collection/search/55716"},
  {"title":"名所江戸百景 深川洲崎十万坪 · 1856","credit":"歌川広重 / メトロポリタン美術館","note":"鷲の翼と右上の角の間に、赤い縦札と緑の地名札を収める。左の赤い署名は雪原の手前で止まる。","url":"https://www.metmuseum.org/art/collection/search/55733"},
  {"title":"名所江戸百景 両国花火 · 1858","credit":"歌川広重 / メトロポリタン美術館","note":"夜空に散る火花のすぐ上に、赤い縦札と横縞の地名札を置く。左端の署名と題の間には、花火の軌跡だけが細く立つ。","url":"https://www.metmuseum.org/art/collection/search/37093"},
  {"title":"見立多以尽 洋行がしたい · 1878","credit":"月岡芳年 / メトロポリタン美術館","note":"右上の一枚の札に赤から緑への斜めのぼかしを入れる。左に並ぶ細かな本文と題字の太さを、同じ高さで比べる。","url":"https://www.metmuseum.org/art/collection/search/73628"},
  {"title":"新柳二十四時 午前十二時 · 1880","credit":"月岡芳年 / メトロポリタン美術館","note":"上段の横長の枠に文章と挿絵を並べ、その右に時刻を示す縦札を立てる。札の下端だけが枠を越え、花の枝にかかる。","url":"https://www.metmuseum.org/art/collection/search/73622"},
  {"title":"月百姿 煙中月 · 1886","credit":"月岡芳年 / メトロポリタン美術館","note":"右上の細い縦札に淡い角形の札を重ね、「煙中月」を一字ずつ左下へずらす。三字の傾きと、斜めに走る炎の向きを比べる。","url":"https://www.metmuseum.org/art/collection/search/73623"}
 ],
 'zuan':[
  {"title":"東洋唯一の地下鉄道 上野浅草間開通 · 1927","credit":"杉浦非水 / 愛媛県美術館","note":"天井の横帯に白い見出しと青い開通区間を二段で収める。左下の縦長の社名はホームの奥行きに沿わせる。","url":"https://www.ehime-art.jp/sugiurahisui/detail/9471"},
  {"title":"『大阪の三越』第七年第一號 · 1931","credit":"杉浦非水 / 愛媛県美術館","note":"雪をかぶる松の幹のすぐ脇に、赤い誌名を縦に組む。小さな「の」を挟み、太い漢字を二字ずつまとめる。","url":"https://www.ehime-art.jp/sugiurahisui/detail/14071"},
  {"title":"『蕾』表紙 · 1913","credit":"西村渚山著・竹久夢二絵 / 国立国会図書館","note":"中央上の赤い一字と下の小さな花を同じ軸に置く。題字と挿絵の間には、名前を字間の広い横一列で通す。","url":"https://ndlsearch.ndl.go.jp/books/R100000002-I000000809005"},
  {"title":"セノオ楽譜 第28番「歌劇カルメン ハバネラの歌」表紙 · 1916","credit":"竹久夢二 / 京都国立近代美術館（国立美術館提供・縮小）","note":"踊り手の手足が届く右端に白い帯を残す。縦に並ぶカタカナを細く伸ばし、冒頭の「歌劇」と末尾の「歌」を大きく広げる。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=189221"},
  {"title":"「竹久夢二抒情画展覧会」ポスター · 1918","credit":"竹久夢二 / 京都国立近代美術館（国立美術館提供・縮小）","note":"上段の作者名を短く、下段の展覧会名を長く組む。中央の花の両脇には縦書きの案内を置き、文字も花と同じ左右対称に近づける。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=189405"},
  {"title":"セノオ楽譜 第167番「スヰートホーム」表紙 · 1920","credit":"竹久夢二 / 京都国立近代美術館（国立美術館提供・縮小）","note":"右上で「スヰート」と「ホーム」の書き出しをずらす。細い直線で作った二列が、食卓を囲む人物の頭上に階段状に収まる。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=189254"},
  {"title":"セノオ楽譜 第317番「ヴェニスの船歌」表紙 · 1924","credit":"竹久夢二 / 京都国立近代美術館（国立美術館提供・縮小）","note":"上の白い帯に題を右から左へ通す。細いカタカナから左端の漢字へ移ると、縦画が太くなり、線の端に曲がりが加わる。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=189278"},
  {"title":"『三越』第15巻第7号 · 1925","credit":"杉浦非水 / 国立工芸館（国立美術館提供・縮小）","note":"赤と黒に塗り分けた「三」と「越」の間に、小さな「七月號」を挟む。下の帽子の赤い飾りが、誌名の両端を受ける。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=192954"},
  {"title":"『三越』第19巻第11号 · 1929","credit":"杉浦非水 / 国立工芸館（国立美術館提供・縮小）","note":"左端の茶色い帯に黒い「三越」を幅いっぱいに書く。白い「十一月号」は帯の右に寄せ、左側には帯の地色を残す。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=193061"},
  {"title":"新宿三越落成原画 · 1930","credit":"杉浦非水 / 国立工芸館（国立美術館提供・縮小）","note":"左上の三角形に店名を斜めに通す。見出しの下の小さな日付と、右上がりに連なる窓の列とで傾きを比べる。","url":"https://search.artmuseums.go.jp/records.php?sakuhin=193063"}
 ],
 'nouveau':[
  {"title":"XXᵉ Exposition du Salon des Cent · 1896","credit":"Alphonse Mucha / MoMA","note":"帽子のつばに沿って細くなる上の題字と、垂れた髪の先でふくらむ下の文字の輪郭を追う。","url":"https://www.moma.org/collection/works/5465"},
  {"title":"Salon des Cent, Exposition E. Grasset · 1894","credit":"Eugène Grasset / MoMA","note":"上端の細い題字と下端の大きな名前が枠を作る。枠の内側では垂れる髪と花の茎が左右で曲がる。","url":"https://www.moma.org/collection/works/5372"},
  {"title":"JOB · 1897","credit":"Alphonse Mucha / MoMA","note":"円形の枠を越えて髪と煙が巻く。上端の大きな三文字のどこが隠れ、どこで読めるかを確かめる。","url":"https://www.moma.org/collection/works/5445"},
  {"title":"La Samaritaine · 1897","credit":"Alphonse Mucha / MoMA","note":"人物の頭を囲む円に沿って俳優名を読む。下端では足先のすぐ下に、同じ細長い書体で演目名を水平に置く。","url":"https://www.moma.org/collection/works/6306"},
  {"title":"Médée · 1898","credit":"Alphonse Mucha / MoMA","note":"上端で題名を左右の飾りの間に収め、右の余白では俳優名を一字ずつ縦に並べる。手元から傾く短剣と向きを比べる。","url":"https://www.moma.org/collection/works/8983"},
  {"title":"Encre L. Marquet, La Meilleure de Toutes les Encres · 1892","credit":"Eugène Grasset / MoMA","note":"左下から右上へ傾く商品名を追うと、上にインク壺と紙を持つ手がある。最下段の細い帯だけは文字が水平に並ぶ。","url":"https://www.moma.org/collection/works/7666"},
  {"title":"Tropon, l’Aliment le plus concentré · 1899","credit":"Henry Clemens van de Velde / MoMA","note":"上の T と R の輪郭をなぞる何重もの線が、下では大きな曲線に変わる。その曲線と右下の枠の間に小さな文字が収まる。","url":"https://www.moma.org/collection/works/6661"},
  {"title":"31ᵉ Exposition d’Ensemble, Salon des Cent · 1897","credit":"Lobel / MoMA","note":"会場の住所が青い服の縁を横切るところで、白い文字が青に変わる。下では網の白線と題字の線がつながっている。","url":"https://www.moma.org/collection/works/5444"},
  {"title":"Folies-Bergère, La Loïe Fuller · 1893","credit":"Jules Chéret / MoMA","note":"踊り手を挟む赤い二行を比べる。劇場名は上の白い帯に揃い、下の Loïe と Fuller の間には足先が入る。","url":"https://www.moma.org/collection/works/5615"},
  {"title":"Comédie Parisienne, La Loïe Fuller, Salomé · 1900","credit":"Georges de Feure / MoMA","note":"広げた衣の上で踊り手の名が弧を描く。最後の R の脚は右の縁に沿って垂れ、下の SALOMÉ は裾に沿って傾く。","url":"https://www.moma.org/collection/works/5167"}
 ],
 'secession':[
  {"title":"Poster for the Second Secession Exhibition · 1898","credit":"Joseph Maria Olbrich / MoMA","note":"正方形の壁面から下の文字へ目を移す。細く間を空けた SECESSION の下で、密な案内文が同じ幅に収まる。","url":"https://www.moma.org/collection/works/6294"},
  {"title":"Poster for the Sixteenth Secession Exhibition · 1902","credit":"Alfred Roller / MoMA","note":"上端の S から長く伸びた黒い線が、下端の隙間なく詰めた文字の塊につながる。","url":"https://www.moma.org/collection/works/133908"},
  {"title":"Poster for the 14th Secession Exhibition, Vienna · 1902","credit":"Alfred Roller / MoMA","note":"左下の四角い欄に詰めた白い文字と、右の衣の連続模様を比べる。等間隔の行が模様の一部に見える。","url":"https://www.moma.org/collection/works/133912"},
  {"title":"Poster for the First Secession Exhibition (censored version) · 1898","credit":"Gustav Klimt / MoMA","note":"上の場面と下の文字帯の間に大きな空白がある。右端の人物の槍が、離れた二つの帯をつないでいる。","url":"https://www.moma.org/collection/works/5684"},
  {"title":"VIII. Ausstellung der Vereinigung Bildender Künstler Österreichs, Secession · 1900","credit":"Adolf Michael Böhm / MAK","note":"左右の赤い帯の間で、上の黒い AUSSTELLUNG と下の袋文字の SECESSION が占める幅を比べる。","url":"https://sammlung.mak.at/de/collect/viii-ausstellung-der-vereinigung-bildender-kuenstler-oesterreichs-secession_54322"},
  {"title":"Einladungskarte zur 15. Ausstellung der Secession · 1902","credit":"Adolf Michael Böhm / MAK","note":"橙色の細い線を上から追う。模様を囲む線が黒い文字の脇まで続き、短い行の左右の空きも埋めている。","url":"https://sammlung.mak.at/de/collect/einladungskarte-zur-15-ausstellung-der-secession_260789"},
  {"title":"Plakat von M. Kurzweil, XVII. Ausstellung der Secession · 1903","credit":"Maximilian Kurzweil / MAK","note":"赤い細線の文字を五行とも同じ幅に揃える。文字の帯で一度切れた衣の輪郭が、その下の小さな青い文字の奥に再び現れる。","url":"https://sammlung.mak.at/de/collect/plakat-von-m-kurzweil_287558"},
  {"title":"Secession, XVIII. Ausstellung, Gustav Klimt · 1903","credit":"Gustav Klimt / MAK","note":"上の肖像と作家名、下の展覧会名を同じ幅に揃えたまま、細長い紙面の中央を大きく空ける。","url":"https://sammlung.mak.at/en/collect/secession-xviii-ausstellung-d-vereinigung-bildender-kuenstler-oesterreichs-gustav-klimt-ver-sacrum_54327"},
  {"title":"Secession Plakat Ausstellung · 1912","credit":"Richard Harlfinger / MoMA","note":"上に三行、下に二行の角ばった文字を置く。文字を囲う太い黒枠をたどると、中央で直角に何度も折れ曲がる。","url":"https://www.moma.org/collection/works/7306"},
  {"title":"Poster for the 49th Exhibition of the Vienna Secession · 1918","credit":"Egon Schiele / MoMA","note":"卓を囲む人物の下で、展覧会名が左右の枠まで詰まる。最下段だけは開場時間と入場料を両端に寄せ、中央を空けている。","url":"https://www.moma.org/collection/works/60325"}
 ],
 'polish':[
  {"title":"Wozzeck · 1964","credit":"Jan Lenica / MoMA","note":"小さな口から外へ広がる赤と黒の輪郭をたどり、下端に並ぶ白い題字のうねりと見比べる。","url":"https://www.moma.org/collection/works/7203"},
  {"title":"50ème Anniversaire de l’Union Internationale de la Marionnette · 1978","credit":"Henryk Tomaszewski / MoMA","note":"椅子から垂れる人形の細長い脚と、上部に小さく手書きした白い文字の間に広い空白が残る。","url":"https://www.moma.org/collection/works/6089"},
  {"title":"Varsovie 1975, Théâtre des Nations, Entrée · 1975","credit":"Henryk Tomaszewski / MoMA","note":"二つの案内板を上から読み、枠を離れて赤い地に直接書いた太い ENTRÉE と白い矢印へ進む。","url":"https://www.moma.org/collection/works/8855"},
  {"title":"Zwiedzajcie Zoo · 1967","credit":"Waldemar Świerzy / MoMA","note":"上端の ZOO と虎の縞を同じ橙と黒で描く。二つの O に残した黒い楕円と、虎の瞳を見比べる。","url":"https://www.moma.org/collection/works/8731"},
  {"title":"Upiór z Morrisville · 1967","credit":"Franciszek Starowieyski / MoMA","note":"椅子の背に触れた吹き出しの先と、そのすぐ下の尖った頭が向かい合う。吹き出しには映画の題名を一段大きく組む。","url":"https://www.moma.org/collection/works/6953"},
  {"title":"Kafka Proces · 1964","credit":"Roman Cieślewicz / MoMA","note":"顔が胸元へ向かって小さく繰り返される。左上の白地に黒い KAFKA、右胸の黒地に白い PROCES が浮かぶ。","url":"https://www.moma.org/collection/works/7198"},
  {"title":"Niebieski ptak · 1957","credit":"Jan Lenica / MoMA","note":"人の顔を持つ鳥が、下端の帯に両足を置く。左の太い題字と右の小さな人名の間にどれだけ空きがあるかを見る。","url":"https://www.moma.org/collection/works/125429"},
  {"title":"Ksiądz Marek · 1963","credit":"Roman Cieślewicz / MoMA","note":"上端の太い題名と細い作者名を、桃色の短い縦線で区切る。同じ色が下では黒い指の隙間いっぱいに広がる。","url":"https://www.moma.org/collection/works/6763"},
  {"title":"Kochanek, Lekki ból · 1970","credit":"Franciszek Starowieyski / MoMA","note":"椅子に見える人体の脚が下端の文字帯に届く。左の作家名一行と、右の二段組みの高さが揃う。","url":"https://www.moma.org/collection/works/6995"},
  {"title":"Polske Surrealister · 1970","credit":"Jan Lenica / MoMA","note":"帽子の丸みに収まる脳のひだと、下の題字の太い曲線を比べる。会場名と日付へ進むほど文字が小さくなる。","url":"https://www.moma.org/collection/works/7207"}
 ],
 'typewriter':[
  {"title":"ACHE · 1976年頃","credit":"Dom Sylvester Houédard / Mudam Luxembourg","note":"細い打鍵の列が重なった正方形を遠目で見る。水色の四文字が左上から右下に階段状に浮かぶ。","url":"https://www.mudam.com/collection/dom-sylvester-houedard"},
  {"title":"Untitled from Typed Writings (Datiloscritos) · 1970年代頃","credit":"Mira Schendel / MoMA","note":"上端を横切る小さな丸の列と、二本の黒線の間を縦に下る大きな丸を見比べる。打鍵と手描きで密度が変わる。","url":"https://www.moma.org/collection/works/114226"},
  {"title":"Typewriter Drawings 2012（組作品より） · 2012","credit":"Lenka Clayton, Michael Crowe / Lenka Clayton 公式サイト","note":"左は斜めの記号を何行も打って面を埋め、右は点と線で輪郭だけを打つ。同じ長方形の内側が正反対の濃さになる。","url":"https://www.lenkaclayton.com/typewriter-drawings-2012"},
  {"title":"Untitled · 1960","credit":"Carl Andre / MoMA","note":"紙の中央に打鍵の列を正方形に収める。右下の小さな署名まで視線を移すと、整列した活字と手の線の違いが際立つ。","url":"https://www.moma.org/collection/works/36548"},
  {"title":"Untitled · 1963","credit":"Carl Andre / MoMA","note":"行を横に読む途中で、そろった語間が紙の上下を貫く白い筋に見えてくる。列ごとに筋の太さを比べる。","url":"https://www.moma.org/collection/works/95385"},
  {"title":"red red · 1967","credit":"Carl Andre / MoMA","note":"左右から文字を打ち、中央に残す空白の幅を行ごとに変える。外側のまっすぐな縁と、内側の段差を見比べる。","url":"https://www.moma.org/collection/works/38552"},
  {"title":"Stillanovel Trial No. 8 · 1972","credit":"Carl Andre / MoMA","note":"一字ごとに広く間を空けた横長の格子を、紙の中心より少し上に置く。字と字の間の白も一つの升目になる。","url":"https://www.moma.org/collection/works/95387"},
  {"title":"Untitled from Typed Writings (Datiloscritos) · 1974","credit":"Mira Schendel / MoMA","note":"上半分の細い罫線から、中央の黒い升目を経て、下の密集した打鍵へ移る。一枚の中で線が面に変わる。","url":"https://www.moma.org/collection/works/114093"},
  {"title":"Untitled (Christopher Knowles, Puevfgbcure Xabjyrf) · 1980","credit":"Christopher Knowles / MoMA","note":"縦長の紙を上からたどる。赤と黒の短い列が左右に分かれ、途中で幅のある長方形にまとまる。","url":"https://www.moma.org/collection/works/96403"},
  {"title":"Where to draw the line · 2011–12","credit":"Simryn Gill / MoMA","note":"細かい打鍵で埋めた紙を横へ連ねる。少し離れて見ると、紙の継ぎ目を境に濃さの異なる縦帯が現れる。","url":"https://www.moma.org/collection/works/160513"}
 ],
 'isotype':[
  {"title":"Handelsmarinen der Erde · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"四つの年の横に同じ大きさの船が並ぶ。左下の凡例で一隻分の値を確かめ、国旗の幅と船の数を対応させる。","url":"https://www.gerdarntz.org/node/705/"},
  {"title":"Wohndichte in Großstädten · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"都市ごとに赤い建物を一つ置き、黒い人型の数だけを変える。小さな都市名が建物の左下の斜辺に沿う。","url":"https://www.gerdarntz.org/node/714/"},
  {"title":"Streiks und Aussperrungen · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"工場の下に三つの国名、左端に年を置く。1926年の英国の行を横に追うと、赤い拳が十個でひと区切りになる。","url":"https://www.gerdarntz.org/node/719/"},
  {"title":"Kraftwagenbestand der Erde · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"右寄りの縦線で米国と他の地域を分ける。左端の年を順に追うと、車の列が線の左右へ伸びていく。","url":"https://www.gerdarntz.org/node/706/"},
  {"title":"Entwicklung der Eisenbahnen · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"年の隣に時代ごとの機関車を置く。右側の線路は同じ長さの区間を繰り返し、路線の総延長を示す。","url":"https://www.gerdarntz.org/node/707/"},
  {"title":"New York · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"同じ範囲の地図を三枚並べ、年号の下に赤い人型を置く。地図の赤い街区と、その下の人口を一緒に追える。","url":"https://www.gerdarntz.org/node/713/"},
  {"title":"Staatsausgaben · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"五か国の支出を一列ずつ、どの国も丸一個を4％として描く。下の凡例で緑を探し、最下段で占める幅を比べる。","url":"https://www.gerdarntz.org/node/712/"},
  {"title":"Arbeitnehmer in der U.d.S.S.R. · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"同じ人型の胸に歯車や天秤を重ねる。上の小見出しと胸の記号を対応させると、行の途中で変わる職種がわかる。","url":"https://www.gerdarntz.org/node/717/"},
  {"title":"Wanderbewegung wichtiger Länder 1920–27 · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"中央の縦線を境に人の向きが変わる。国名ごとに上下の列を見比べ、入国と出国のどちらが多いかを読む。","url":"https://www.gerdarntz.org/node/715/"},
  {"title":"Maschinenausfuhr vor dem Krieg und jetzt · 1930","credit":"Otto Neurath（編集）、Gerd Arntz（美術監督） / Gerd Arntz Web Archive","note":"機械の絵の下に青い丸を敷き、黒い縦線で国別に区切る。二つの時期で線がずれても、下端の国名から同じ国を探せる。","url":"https://www.gerdarntz.org/node/711/"}
 ],
 'plate':[
  {"title":"Kunstformen der Natur, Plate 67 · 1904","credit":"Ernst Haeckel・Adolf Giltsch / The Public Domain Review","note":"中央の大きな形と周囲の変種を対照する。小さな番号と下端の標題が二つの読み方を作る。","url":"https://publicdomainreview.org/collection/ernst-haeckel-s-bats-1904/"},
  {"title":"The American Cowslip · 1807","credit":"Robert John Thornton / The Public Domain Review","note":"暗い風景の下に細い文字のための白場を残す。図版の中心と題名の中心が縦に揃う。","url":"https://publicdomainreview.org/product/the-american-cowslip/"},
  {"title":"Werner’s Nomenclature of Colours, Red","credit":"Patrick Syme / The Public Domain Review","note":"色見本が一つの列に収まり、右側に動物・植物・鉱物の例が続く。目と文字で同じ色を探せる。","url":"https://publicdomainreview.org/collection/werner-s-nomenclature-of-colours-1814"},
  {"title":"雪華図説 · 1832","credit":"土井利位 / 国立国会図書館・The Public Domain Review","note":"二列三段の枠に雪の結晶を一つずつ収める。右下の枠では、二本の罫線の隙間に観察した日付を縦書きで添える。","url":"https://publicdomainreview.org/collection/japanese-snowflake-book/"},
  {"title":"On the Color and Color-Patterns of Moths and Butterflies, Plate 8 · 1897","credit":"Alfred G. Mayer / The Public Domain Review","note":"左に後翅、右に前翅の模様を並べる。左端の番号から右端の学名まで横にたどると、同じ種の前後の模様を比べられる。","url":"https://publicdomainreview.org/collection/mayer-color-patterns/"},
  {"title":"Microscopic Delights, Tab. LXXXI · 1759–63","credit":"Martin Frobenius Ledermüller / The Public Domain Review","note":"上下の円に筆記体で図番号を添える。左上の小さな図の a と、大きな円に重ねた b を手掛かりに拡大前後を見比べる。","url":"https://publicdomainreview.org/collection/microscopic-delights/"},
  {"title":"Eledon Aldrovandi, Pl. 2 · 1851","credit":"Jean Baptiste Vérany / The Public Domain Review","note":"細い枠線の上に分類名と図版番号を置く。下端では太い種名に細い筆記体が続き、腕の曲線と響き合う。","url":"https://publicdomainreview.org/collection/verany-cephalopods/"},
  {"title":"Epochs of Elevation, No. 34 · 1828–40","credit":"Orra White Hitchcock / The Public Domain Review","note":"中央で盛り上がる地層の真下に、字間を広げた題名を置く。短い図番号も同じ中心線に揃えている。","url":"https://publicdomainreview.org/collection/hitchcock-illustrations/"},
  {"title":"Kunstformen der Natur, Plate 63 · 1904","credit":"Ernst Haeckel・Adolf Giltsch / The Public Domain Review","note":"黒地に白い菌類を並べ、図の番号は四辺の白い余白に出す。下端の二つの名称は横線を挟んで書体が切り替わる。","url":"https://publicdomainreview.org/product/plate-63-basimycetes/"},
  {"title":"American Flamingo · 1827–38","credit":"John James Audubon / The Public Domain Review","note":"鳥の背の上にくちばしや足の細部を薄い線で示す。下の余白では、中央の大きな題名を左右の細かな注記が挟む。","url":"https://publicdomainreview.org/product/american-flamingo/"}
 ],
 'fluxus':[
  {"title":"Word Event（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"見出しの下に黒丸と一語だけを置く。右へ寄せた指示から左下の署名までの空白に注目する。","url":"https://www.moma.org/collection/works/156553"},
  {"title":"Chair Event（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"椅子の指定、四つの品目、色の指定へと字下げと行間が変わる。印刷された枠がなくても、段落の役割が読み取れる。","url":"https://www.moma.org/collection/works/156490"},
  {"title":"Mirror（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"題の下で同じ黒丸と一語が縦に二度並ぶ。二行を揃えるだけで、反射という行為を紙の上に示す。","url":"https://www.moma.org/collection/works/156507"},
  {"title":"Event（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"見出しの右下に二行二列を置く。左列を繰り返し、右列の一語だけを替えて開始と停止を対にする。","url":"https://www.moma.org/collection/works/156497"},
  {"title":"Instruction（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"黒丸は一行目だけに打ち、二行目の頭を一行目の本文に揃える。二つの動作が一つの指示として続く。","url":"https://www.moma.org/collection/works/156502"},
  {"title":"No Smoking Event（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"見出しの大文字が本文の途中でもう一度現れる。その下では黒丸を二つ揃え、短い選択肢を並べる。","url":"https://www.moma.org/collection/works/156508"},
  {"title":"Three Window Events（Water Yam より） · 1963","credit":"George Brecht / MoMA","note":"表題から大きく右へ下げて二行を置く。開閉を表す語の入れ替わりが、同じ長さの行を往復させる。","url":"https://www.moma.org/collection/works/156540"},
  {"title":"Reading Work Piece No. 10: fill with own imagination · 1962","credit":"Arthur Köpcke / MoMA","note":"紙の中央に切り抜いた穴を細長い文字の帯が渡る。印刷面と穴の境をまたいで指示を読む。","url":"https://www.moma.org/collection/works/127414"},
  {"title":"Events · 1965","credit":"小杉武久（Takehisa Kosugi） / MoMA","note":"箱の脇に広げたカードを見比べる。短い指示の横に添えた指差しや渦巻きが、一枚ごとに読み始める位置を変える。","url":"https://www.moma.org/collection/works/128091"},
  {"title":"Events and Games · 1964年頃","credit":"塩見允枝子（Mieko Shiomi） / MoMA","note":"ケースの縦いっぱいに伸びる太い線をたどる。左右に離れた小文字が線の曲がり角で一つずつ拾える。","url":"https://www.moma.org/collection/works/128122"}
 ],
 'erasure':[
  {"title":"A Humument, p. 2（第1稿）","credit":"Tom Phillips · 1973 · 作家公式アーカイブ","note":"横顔の下から白く残した語をたどると、細い通路が行をまたいで次の語に続く。","url":"https://www.tomphillips.co.uk/works/humument/slideshow/1-50/9612-page-2"},
  {"title":"Nets（ソネット第20番）","credit":"Jen Bervin · 2004 · 作家公式サイト","note":"灰色の原文から黒い語だけを拾うと、中央の空白を飛び越え、終盤で一気に右端へ進む。","url":"https://www.jenbervin.com/projects/nets"},
  {"title":"Un coup de dés jamais n’abolira le hasard","credit":"Marcel Broodthaers · 1969 · MoMA","note":"語をすべて横棒に置き換えても、左右のページで線の太さと書き出しの位置が詩の強弱を伝える。","url":"https://www.moma.org/collection/works/12805"}
 ],
 'perspective':[
  {"title":"It’s More Than Just Print","credit":"Joseph Egan & Hunter Thomson · 2010 · designboom","note":"廊下の左右の壁と天井の梁に分かれた赤い文字が、手前から見ると左揃えの三行につながる。","url":"https://www.designboom.com/design/joseph-egan-hunter-thomson-anamorphic-typography/"},
  {"title":"Réalité","credit":"Boa Mistura · 2014 · 作家公式サイト","note":"手前の石柱から奥の細い柱まで、水色の帯の上下が揃う位置で白い一語が浮かぶ。","url":"https://boamistura.com/proyectos/realite-2/"},
  {"title":"Eureka Carpark","credit":"emerystudio（Axel Peemoeller ほか） · 2006 · SEGD","note":"分岐点から左の青い壁と右の赤い壁を見比べ、進む方向ごとに形が整うよう引き伸ばした文字を追う。","url":"https://segd.org/projects/eureka-carpark/"}
 ],
 'micro':[
  {"title":"Rothschild Pentateuch, fol. 224v","credit":"Elijah ben Jehiel（微細書） · 1296 · Getty Museum","note":"上半分では微小な文字が大きな字の縁を描き、下半分では四角い枠の中で同心円を描く。","url":"https://www.getty.edu/news/an-introduction-to-the-rothschild-pentateuch-an-illuminated-hebrew-masterpiece/"},
  {"title":"Sukkah Decoration","credit":"Israel David Luzzatto · 1775年頃 · The Jewish Museum","note":"天体観測器の外周を巡る大きな字から、内側で幾重にも交差する細い文字の弧へ目を移す。","url":"https://collections.thejewishmuseum.org/collection/22450-sukkah-decoration"},
  {"title":"“The Burrow” Franz Kafka","credit":"Alice Attie · 2003 · The Jewish Museum","note":"画面中央で文字の列が何度も折り返し、列の間を狭めたところだけが濃い影になる。","url":"https://collections.thejewishmuseum.org/collection/29816-the-burrow-franz-kafka"}
 ],
 'seal':[
  {"title":"天爵堂図書記","credit":"新井白石の蔵書印 · 江戸時代 · 国立国会図書館","note":"縦長の枠の中で三字ずつが二列に並び、画数の違う「天」と「爵」がほぼ同じ幅を取る。","url":"https://www.ndl.go.jp/zoshoin/collection/01.html"},
  {"title":"大","credit":"大野屋惣八の蔵書印 · 江戸〜明治期 · 国立国会図書館","note":"四角い枠の中に黒い円を置き、白く抜いた「大」の左右の払いを円の縁で止める。","url":"https://www.ndl.go.jp/zoshoin/collection/05.html"},
  {"title":"官藩公印譜（第11画像）","credit":"中村元祥 篆刻 · 明治初期の印影 · 京都大学附属図書館","note":"右から二列目だけが白抜きになり、隣の印とほぼ同じ寸法でも朱の重みが変わる。","url":"https://rmda.kulib.kyoto-u.ac.jp/item/rb00013606?page=10"}
 ],
 'banzuke':[
  {"title":"儒者競","credit":"作者不詳 · 19世紀初頭頃 · 玉川大学教育博物館","note":"中央の大きな三文字を境に左右の人名が向き合い、下の段へ進むほど一人分の幅が狭くなる。","url":"https://www.tamagawa.ac.jp/museum/archive/2020/336.html"},
  {"title":"諸国温泉功能鑑","credit":"作者不詳 · 1851年 · Wikimedia Commons（Namazu-tron 提供）","note":"中央の縦長の白場を挟み、温泉名を記す太い列と効能を記す細い列が交互に現れる。","url":"https://commons.wikimedia.org/wiki/File:Shokoku_Onsen_Kounou_Kan-2.jpg"},
  {"title":"全国銀行番附","credit":"東京番附調査会 編 · 1923年 · 『今古大番附』22頁／Wikimedia Commons","note":"最上部の黒い題字帯から一段下がると、左右の銀行名の末尾で「銀行」が横一列に揃う。","url":"https://commons.wikimedia.org/wiki/File:Japan_Biggest_Banks_Ranking_in_1923.jpg"}
 ],
 'spine':[
  {"title":"Penguin Drop Caps Complete Set","credit":"Jessica Hische、Paul Buckley · 2014 · Penguin Random House","note":"巻ごとに厚みが違っても、両端の細い帯が一直線につながり、26冊を色の順で読める。","url":"https://www.penguinrandomhouse.com/books/550371/penguin-drop-caps-complete-set-by-various/"},
  {"title":"Little Black Classics Box Set","credit":"Penguin Books · 2015 · Penguin Shop","note":"黒い背に白い書名が連なる。文字の長短が、細く規則的な境目に不規則な起伏を作る。","url":"https://shop.penguin.co.uk/products/little-black-classics-box-set"},
  {"title":"Little Clothbound Classics, Spring Collection","credit":"Coralie Bickford-Smith · Penguin Shop","note":"横積みの本の両端を同じ長さの模様で押さえ、間に一行ずつ書名を通している。","url":"https://shop.penguin.co.uk/products/little-clothbound-classics-spring-collection-12-books"}
 ],
 'woven':[
  {"title":"Ordine e disordine","credit":"Alighiero Boetti · 1973 · Christie’s","note":"左上から下へ四文字ずつ読むと、別々の色で埋めた十六のマスが一つの句になる。","url":"https://www.christies.com/en/lot/lot-6195499"},
  {"title":"Ammazzare il tempo","credit":"Alighiero Boetti · 1978 · Christie’s","note":"九枚の左上を見比べる。同じ A でも、地と糸の色を替えると隣の文字との境目が動いて見える。","url":"https://www.christies.com/zh/lot/lot-6226948"},
  {"title":"Oggi decimo giorno del quarto mese anno uno nove otto nove","credit":"Alighiero Boetti · 1989 · Christie’s","note":"字の中の小さな三角や穴も色面に変わり、離れると一枚の中に小さな格子が浮かぶ。","url":"https://www.christies.com/en/lot/lot-6195512"}
 ],
 'calendar':[
  {"title":"Stendig Calendar","credit":"Massimo Vignelli · 1966年設計 · Stendig Calendars","note":"一桁が二桁に替わるところで数字の間隔を見る。曜日の列を崩さずに黒の密度が跳ね上がる。","url":"https://stendigcalendars.com/products/stendig-calendar"},
  {"title":"Formosa","credit":"Enzo Mari · 1963 · Danese Milano","note":"上の二桁を一枚ずつ独立させ、下の曜日と月には同じ幅の中で違う字数を収める。","url":"https://onlinestore.danesemilano.com/products/formosa"},
  {"title":"Timor Perpetual Calendar","credit":"Enzo Mari · 1966 · MoMA","note":"左の支点から伸びる短い一行に、大きな日と二段に分けた月・曜日が収まる。","url":"https://www.moma.org/collection/works/1692"}
 ],
 'light':[
  {"title":"Installation for the Solomon R. Guggenheim Museum","credit":"Jenny Holzer · 1989／2024 · Jenny Holzer Studio（撮影 Filip Wolak）","note":"下から見上げると、螺旋の縁を走る一行が吹き抜けを何周もし、奥ほど文字も行間も小さくなる。","url":"https://www.jennyholzer.com/installation-for-the-solomon-r-guggenheim-museum-19892024"},
  {"title":"Installation for Bilbao","credit":"Jenny Holzer · 1997／2017 · Guggenheim Museum Bilbao","note":"九本の縦長の表示板で同じ高さに同じ青い文字が並び、列と列の隙間から赤い壁が見える。","url":"https://www.guggenheim-bilbao.eus/en/the-collection/works/installation-for-bilbao"},
  {"title":"Region No. 43701–No. 43900","credit":"宮島達男 · 1998 · M+","note":"二十列の数字の中で七台ごとに緑が点滅し、赤い横列を斜めに横切るもう一つの並びが現れる。","url":"https://www.mplus.org.hk/en/collection/objects/region-no-43701no-43900-2015299/"}
 ],
 'mail':[
  {"title":"Postcard from Nam June Paik to Jan van der Marck","credit":"Nam June Paik · 1970 · MoMA","note":"中央の緑の縦線を境に、左の短い紫の活字と右の赤い郵便番号枠にまで届く手書きを見比べる。","url":"https://www.moma.org/collection/works/270914"},
  {"title":"I Got Up...","credit":"河原温（On Kawara） · 1977 · MoMA","note":"中央の街の写真を挟む二列のはがきで、右上の切手と右下の青い帯が縦に繰り返される。","url":"https://www.moma.org/collection/works/79546"},
  {"title":"Viaggi postali（Postal Voyages）","credit":"Alighiero Boetti · 1969–70 · MoMA","note":"大小の封筒の右上を順に追うと、色の違う切手が壁の上にもう一つの点の列を作る。","url":"https://www.moma.org/collection/works/137301"}
 ],
 'neon':[
  {"title":"Save Me","credit":"Tracey Emin · 2018 · Art Gallery of South Australia","note":"紫の筆記体の下を走る二本の赤い線が、右へ進むにつれて一本に重なる。","url":"https://www.agsa.sa.gov.au/collection-publications/collection/works/save-me/37253/"},
  {"title":"The True Artist Helps the World by Revealing Mystic Truths (Window or Wall Sign)","credit":"Bruce Nauman · 1967 · Philadelphia Museum of Art","note":"中心から外へ向かう青い筆記体を追うと、赤い螺旋が文字の列と列を区切っている。","url":"https://www.philamuseum.org/objects/31965"},
  {"title":"Rückenfigur","credit":"Glenn Ligon · 2009 · Whitney Museum of American Art","note":"AMERICA の字順を保って一字ずつ裏返すと、左右対称の A・M・I に挟まれた E・R・C だけが逆向きに見える。","url":"https://whitney.org/collection/works/37014"}
 ],
 'rebus':[
  {"title":"江戸名所はんじもの","credit":"重宣 · 1858年 · 国立国会図書館","note":"中央の四枚の葉に一つずつ濁点を振り、右隣では人の頭と黄色い三角の中に「あ」「さ」を置く。","url":"https://ndlsearch.ndl.go.jp/books/R100000039-I1304030"},
  {"title":"新吉原はんじ物","credit":"作者不詳 · 1847〜50年 · 台東区立図書館（CC BY 4.0・縮小）","note":"屋根の絵を何度も使い、各升目で隣の物や生き物を入れ替えて別の屋号を表す。","url":"https://adeac.jp/taito-lib/catalog/mp052590-100050","license":"https://creativecommons.org/licenses/by/4.0/"},
  {"title":"しん板手あそひづくしはんじもの","credit":"一隣斎芳兼 · 刊年不詳 · 国立国会図書館","note":"左上の馬の隣では、魚を武者の頭の位置に載せて二つの絵を一つの輪郭に収める。","url":"https://dl.ndl.go.jp/pid/1304031"}
 ]
};

// Keep the original image index when searching within a direction.
function referenceList(direction,indices=artReferences[direction].keys()){
 const refs=direction==='tokyo'?tokyoSelection:artReferences[direction];
 const list=document.createElement('ul');
 for(const i of indices){
  const ref=refs[i];
  const row=document.createElement('li'),link=document.createElement('a'),by=document.createElement('small'),note=document.createElement('p');
  const image=new Image(),label=document.createElement('span');
  image.className='ref-image';image.loading='lazy';image.decoding='async';
  image.alt=ref.title+'（'+ref.credit+'）';
  image.src='./assets/references/'+(ref.images?.[0]||direction+'-'+i+'.webp');
  link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';
  label.textContent=ref.title+' ↗';
  if(ref.images)row.append(referenceViews(ref,image));
  else link.append(image);
  link.append(label);
  by.textContent=ref.credit;
  if(ref.license){
   const terms=document.createElement('a');
   terms.href=ref.license;terms.target='_blank';terms.rel='noopener noreferrer';terms.textContent='利用条件 ↗';
   by.append(' ',terms);
  }
  note.textContent=ref.note;row.append(link,by,note);
  if(ref.sources?.length){
   const more=document.createElement('div');more.className='ref-sources';
   for(const url of ref.sources){
    const source=document.createElement('a');
    source.href=url;source.target='_blank';source.rel='noopener noreferrer';
    source.textContent=new URL(url).hostname.replace(/^www\./,'')+' ↗';
    more.append(source);
   }
   row.append(more);
  }
  list.append(row);
 }
 return list;
}
function referenceDisclosure(direction){
 const refs=artReferences[direction],panel=document.createElement('details');
 panel.className='art-refs';
 panel.open=new URLSearchParams(location.hash.slice(1)).get('refs')==='all';
 const label=document.createElement('summary');label.textContent='参考作品・資料（'+refs.length+'）';
 panel.append(label,referenceList(direction));return panel;
}
function referenceGallery(entry,indices){
 const section=document.createElement('section'),heading=document.createElement('h3'),lab=document.createElement('a');
 section.className='art-refs ref-direction';
 section.dataset.direction=entry.preset;
 heading.textContent=entry.name;
 if(entry.preset==='tokyo'){
  section.append(heading,referenceList('tokyo',indices));return section;
 }
 if(fieldReferences[entry.preset])section.classList.add('ref-pair');
 lab.href=artLink(entry.sample);lab.target='typography-lab-preview';
 lab.textContent='実験室で試す ↗';lab.setAttribute('aria-label',entry.name+'を実験室で試す');
 heading.append(lab);section.append(heading);
 if(fieldReferences[entry.preset]){
  const prompt=document.createElement('p');prompt.className='ref-prompt';prompt.textContent=entry.description;
  section.append(prompt);
 }
 section.append(referenceList(entry.preset,indices));return section;
}

// A single viewer serves all studies. Keep the URL of the photograph separate
// from the project link: a second view may come from another institution.
function openReference(ref,i=0){
 const viewer=document.getElementById('studyViewer'),body=viewer.querySelector('img');
 const title=viewer.querySelector('h2'),credit=viewer.querySelector('p'),source=viewer.querySelector('a');
 const [close,prev,next]=viewer.querySelectorAll('button');
 function show(index){
  i=(index+ref.images.length)%ref.images.length;
  const position=(i+1)+' / '+ref.images.length;
  body.src='./assets/references/'+ref.images[i];body.alt=ref.title+'（'+position+'）';
  if(ref.captions){
   body.alt+=' '+ref.captions[i];
   credit.textContent=ref.captions[i]+'　｜　'+ref.credit;
  }
  viewer.querySelector('output').textContent=position;
  source.href=ref.imageSources[i];source.textContent='画像の出典 · '+new URL(source.href).hostname.replace(/^www\./,'')+' ↗';
 }
 title.textContent=ref.title;credit.textContent=ref.credit;
 prev.hidden=next.hidden=ref.images.length===1;
 close.onclick=()=>viewer.close();
 prev.onclick=()=>show(i-1);next.onclick=()=>show(i+1);
 viewer.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
   e.preventDefault();show(i+(e.key==='ArrowLeft'?-1:1));
  }
 };
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 viewer.onclose=()=>body.removeAttribute('src');
 show(i);viewer.showModal();
}
function referenceViews(ref,hero){
 const strip=document.createElement('div');
 strip.className='ref-views';
 for(const [i,file] of ref.images.entries()){
  const btn=document.createElement('button');
  btn.type='button';btn.setAttribute('aria-label',ref.title+'の画像 '+(i+1)+' を拡大'+(ref.captions?'　'+ref.captions[i]:''));
  if(ref.captions)btn.title=ref.captions[i];
  btn.onclick=()=>openReference(ref,i);
  if(i===0){
   btn.className='ref-cover';
   const count=document.createElement('span');
   count.textContent=ref.images.length>1?'拡大 · '+ref.images.length+'枚':'拡大';
   btn.append(hero,count);
  }else{
   const thumb=new Image();thumb.loading='lazy';thumb.decoding='async';thumb.alt='';
   thumb.src='./assets/references/'+file;btn.append(thumb);
  }
  strip.append(btn);
 }
 return strip;
}
