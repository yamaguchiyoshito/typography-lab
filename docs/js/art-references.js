// Observation prompts by Typography Lab. These are comparative sources, not
// claims of historical classification. Low-resolution reference images only.
const artReferences={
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
  {"title":"Toronto Pearson Airport · Terminal 1","credit":"Michael Gericke / Pentagram","url":"https://www.pentagram.com/work/toronto-pearson-airport","note":"柱の高い位置に置く大きな識別文字と、低い位置に集める運航情報の差を見る。"}
 ],
 'concrete-poetry':[
  {"title":"alleinsein","credit":"Eugen Gomringer / Museum Modern Art Hünfeld","url":"https://www.museum-modern.art/en/eugen-gomringer-en/","note":"上下の行は同じ綴り。間の三行では空白で語が分かれ、異なる読み方が生まれる。"},
  {"title":"Acrobats · 1964","credit":"Ian Hamilton Finlay / Getty Research Institute","url":"https://www.getty.edu/research/exhibitions_events/exhibitions/concrete_poetry/","note":"展示作品の Acrobats では、左右へ交互に跳ぶ文字を目でつなぐと一語になる。"},
  {"title":"Forsythia · 1966","credit":"Mary Ellen Solt / Indiana University Libraries","url":"https://blogs.libraries.indiana.edu/lilly/2023/03/23/selections-from-flora-fauna-mary-ellen-solts-forsythia-in-flowers-in-concrete/","note":"根元の一語が上へ枝分かれする。円形や渦巻きの草稿と比べ、形を決めた文字の流れを追う。"}
 ],
 'art-deco':[
  {"title":"Étoile du Nord · 1927","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/5807","note":"下段の白い題字から星の下へ収束する線路をたどり、四辺を囲む細い文字と比べる。"},
  {"title":"Nord Express · 1927","credit":"A. M. Cassandre / MoMA","url":"https://www.moma.org/collection/works/105963","note":"上段の太い題字が、機関車と架線の斜線に沿って赤と紙色に切り替わる位置を見る。"},
  {"title":"Tabarin · 1928","credit":"Paul Colin / MoMA","url":"https://www.moma.org/collection/works/4995","note":"踊り手の足元で赤い文字が一字ずつ傾く。下の小さな水平の文字列とリズムを比べる。"}
 ],
 'edo-lettering':[
  {"title":"浅草歌舞伎の看板","credit":"伏木寿亭 / 歌舞伎美人","url":"https://www.kabuki-bito.jp/special/more/lixil-shokunin/post-shokunin-20/3/","note":"演目の太い縦列と細い開演時刻の列を並べ、文字数が違っても看板の高さを揃える。"},
  {"title":"人形町・末廣のビラ · 1966・1970","credit":"橘右近 / 日本芸術文化振興会","url":"https://www2.ntj.jac.go.jp/dglib/contents/learn/edc20/syoutai/hairu/index2.html","note":"上下の段に並ぶ出演者名。文字の右肩が上がり、隣の名前との白が細く残る。"},
  {"title":"木版千社札","credit":"橘右之吉 / UNOS","url":"https://unos.co.jp/%E6%9C%A8%E7%89%88%E5%8D%83%E7%A4%BE%E6%9C%AD/","note":"太細二本の枠の中で、同じ名を墨文字と白抜きにしたときの線の太さを比べる。"}
 ],
 'blackletter':[
  {"title":"Biblia latina · 1455","credit":"Johann Gutenberg / 米国議会図書館","url":"https://www.loc.gov/exhibits/bibles/interactives/gutenberg/text.html","note":"密に並ぶ本文の縦画と、赤を加えた箇所の視線の止まり方を比べる。"},
  {"title":"Gothique Composée · 1835","credit":"Jean Midolle / Letterform Archive","url":"https://letterformarchive.org/news/jean-midolle/","note":"建築装飾で組んだ大文字の白黒版と彩色版を比較し、字の骨格がどこに残るかを探す。"},
  {"title":"Kinzig · 2020","credit":"Jeremy Tribby / Type West","url":"https://typewest.letterformarchive.org/2020/typeface/kinzig/","note":"極端に幅の狭い欧字を並べ、太い縦画と斜めに切った筆端を一続きの模様として読む。"}
 ],
 'dada':[
  {"title":"Kleine Dada Soirée · 1922","credit":"Theo van Doesburg, Kurt Schwitters / MoMA","url":"https://www.moma.org/collection/works/5533","note":"斜めに走る赤い大文字を、向きの違う黒い活字が何度も横切る。"},
  {"title":"Salon Dada 展ポスター · 1921","credit":"Tristan Tzara / MoMA","url":"https://www.moma.org/collection/works/280315","note":"上半分の小さな囲みと、下半分で一字ごとに傾きが変わる展覧会名を見比べる。"},
  {"title":"DADA soulève tout · 1921","credit":"Tristan Tzara / MoMA","url":"https://www.moma.org/collection/works/184054","note":"整列した本文の左で、短い肯定と否定が交互に跳ねる。"}
 ],
 'de-stijl':[
  {"title":"De Stijl · 1917","credit":"Vilmos Huszár / MoMA","url":"https://www.moma.org/collection/works/7893","note":"上の誌名と下の図形に同じ太さの水平・垂直の短い線を探す。"},
  {"title":"De Stijl NB 73/74 · 1926","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/7899","note":"赤い大文字と黒い誌名が交差する。左下の号数と右の縦組みが囲う空白に注目。"},
  {"title":"De Stijl NB 封筒 · 1926","credit":"Theo van Doesburg / MoMA","url":"https://www.moma.org/collection/works/203228","note":"縦向きの誌名を左に寄せ、右側に宛名のための広い余白を残す。"}
 ],
 'new-wave':[
  {"title":"The Modern Poster · 1988","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/4981","note":"右下に三行で組んだ題名と、赤い網点の上で一字ずつ螺旋を描く同じ言葉を見比べる。"},
  {"title":"Das Schweizer Plakat · 1984","credit":"Wolfgang Weingart / MoMA","url":"https://www.moma.org/collection/works/7085","note":"粗い網点の風景に重ねた下端の黒い題字と、隙間に差し込まれた小さな日付を追う。"},
  {"title":"Snow White + the Seven Pixels · 1986","credit":"April Greiman / MoMA","url":"https://www.moma.org/collection/works/7177","note":"画素の角が残る題字と黄色い縞が交差する上部から、左下で向きの変わる細い文字へ視線を移す。"}
 ],
 'letterpress':[
  {"title":"Type Specimen: Aldine","credit":"Hamilton Wood Type & Printing Museum","url":"https://woodtype.org/products/hamilton-specimen-aldine","note":"太いセリフの付いた大文字を五字ずつ組む。段ごとの黒い量と、揃わずに残る行末を見る。"},
  {"title":"Diamond Wooden Type Works 見本帳 · 1975年頃","credit":"Diamond Wooden Type Works / Letterform Archive","url":"https://letterformarchive.org/news/diamond-wooden-type-works/","note":"Pakeezah No. 3 の複数サイズを見比べ、同じ書体で一行の密度が変わる様子を読む。"},
  {"title":"Power of the Press","credit":"Hatch Show Print","url":"https://shop.hatchshowprint.com/products/hatch-show-print-power-of-the-press-poster-14960","note":"長い単語を大きく、短い語を小さく置き、段を追うごとに題字を右へ送る。"}
 ],
 'constructivism':[
  {"title":"Let’s Fulfill the Plan of Great Works · 1930","credit":"Gustav Klutsis / MoMA","url":"https://www.moma.org/collection/works/6487","note":"右下の小さな手から左上の大きな手を追い、腕の両側で白い見出しが同じ角度に傾く様子を見る。"},
  {"title":"Rechevik. Stikhi (Orator. Verse) · 1929","credit":"Aleksandr Rodchenko / MoMA","url":"https://www.moma.org/collection/works/16455","note":"交差する黒い斜線が右の菱形に集まり、赤い題字が右へ行くほど小さくなる。"},
  {"title":"USSR Russische Ausstellung · 1929","credit":"El Lissitzky / MoMA","url":"https://www.moma.org/collection/works/6758","note":"額と建物に重ねた赤い文字を追い、左端の赤い縦帯で読みの方向が変わる位置を見る。"}
 ],
 'futurism':[
  {"title":"Zang Tumb Tumb · 1914","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/31450","note":"大きな題字の下で同じ音が右下へ小さくなり、距離と音量が結びつく。"},
  {"title":"Les mots en liberté futuristes · 1919","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/105575","note":"傾いた黒い三行に、縦方向の赤い活字が差し込む。視線が曲がる位置を追う。"},
  {"title":"Vive la France · 1914–15","credit":"Filippo Tommaso Marinetti / MoMA","url":"https://www.moma.org/collection/works/36625","note":"曲線に沿って連なる小さな文字と、急に現れる大きな文字の速度差を読む。"}
 ],
 'psychedelic':[
  {"title":"Eric Burdon and the Animals, Mother Earth, Hour Glass · 1967","credit":"Bonnie MacLean / MoMA","url":"https://www.moma.org/collection/works/8790","note":"頭飾りの波打つ赤い帯を境に、上下の文字が隙間を埋めるように伸び縮みする。"},
  {"title":"Quicksilver Messenger Service, Mount Rushmore, Big Brother and the Holding Company, Blue Cheer · 1967","credit":"Victor Moscoso / MoMA","url":"https://www.moma.org/collection/works/5418","note":"上下の文字列から伸びる細い線が、青と緑の境で二つの渦へ巻き込まれる。"},
  {"title":"The Sound · 1966","credit":"Wes Wilson / MoMA","url":"https://www.moma.org/collection/works/8896","note":"人物の腕に沿った上部の弧と、腰のくびれに合わせて左右に広がる文字の幅を比べる。"}
 ]
};

// Keep the original image index when searching within a direction.
function referenceList(direction,indices=artReferences[direction].keys()){
 const list=document.createElement('ul');
 for(const i of indices){
  const ref=artReferences[direction][i];
  const row=document.createElement('li'),link=document.createElement('a'),by=document.createElement('small'),note=document.createElement('p');
  const image=new Image(),label=document.createElement('span');
  image.className='ref-image';image.loading='lazy';image.decoding='async';
  image.alt=ref.title+'（'+ref.credit+'）';
  image.src='./assets/references/'+direction+'-'+i+'.webp';
  link.href=ref.url;link.target='_blank';link.rel='noopener noreferrer';
  label.textContent=ref.title+' ↗';link.append(image,label);
  by.textContent=ref.credit;note.textContent=ref.note;row.append(link,by,note);list.append(row);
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
 lab.href=artLink(entry.sample);lab.target='typography-lab-preview';
 lab.textContent='実験室で試す ↗';lab.setAttribute('aria-label',entry.name+'を実験室で試す');
 heading.append(lab);section.append(heading,referenceList(entry.preset,indices));return section;
}
