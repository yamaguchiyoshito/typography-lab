// Public IDs 1556–1567. What record covers and a poster do with their words: see
// art-covers.js and art-covers-words.js; the last four are in art-covers-type.js.
// The last number tells how many compositions the direction had before.
for(const [id,direction,category,p1,p2,name,description,first] of [
 [1555,'riso-print','Riso Print','粒の密度','溝の間隔','黒を抜く字','粒と溝を刷った黒い版が、字の中だけ明るいインクに替わる。題名と作者名は色だけで分かれる。',4],
 [1556,'woven','文字の刺繍格子','紙片の幅','下端の乱れ','短冊の字','屋根板のように垂れて重なる紙片で、字を組み立てる。',3],
 [1557,'spine','連作の背表紙','帯の位置','紙片の大きさ','背の帯','細かな紙片の群れが、端から端まで通る静かな帯で止まる。題名はその一本に入る。',3],
 [1558,'concrete-poetry','Concrete Poetry','行の数','字間','歩く区切り','同じ題名を重ね、区切りの印が行ごとに一字ずつ進む。曲の長さが分かれば、曲に合わせて歩く。',4],
 [1559,'map','Typographic Maps','区画の細かさ','丘の高さ','街区の字','語が区画の端まで伸びて家になり、丘の上に街をつくる。一番広い通りが題名を上から読ませる。歌詞の同期中は、歌われた語も家になる。',3],
 [1560,'new-wave','New Wave Typography','部屋の細かさ','崩れの強さ','字の部屋','中央の題名のまわりを見えない部屋に分け、同じ字の向きと濃淡を変えて、部屋の端で切る。',4],
 [1561,'signal','音や脈を、固有の字形にする','線の数','山の高さ','稜線の字','重なる水平線が、字のある所だけ盛り上がる。曲の長さが分かれば、進んだ分だけ線が立つ。',4],
 [1562,'letterpress','Letterpress','かすれ','縦の伸び','同じ幅の三段','題名・罫・副題を一つの幅に揃え、かすれた木活字で刷る。曲の再生中は、ジャケットが下の暗がりから浮かぶ。',3],
 [1563,'swiss','Swiss Modernism','字の大きさ','二つの間','二つの名','題名と作者名を同じ大きさで組み、紙面の上と下に向かい合わせる。',4],
 [1564,'brutalism','Brutalism','はみ出し','縦の位置','断ち落とし','題名の語を紙面より大きく組み、端で断つ。無地の帯に全文を残す。',4],
 [1565,'zuan','近代図案文字','柱の太さ','端からの距離','縦の柱','題名が紙面の上から下まで立つ一本の柱になる。反対側は空ける。',4],
 [1566,'japanese-minimalism','Japanese Minimalism','字の大きさ','縦の位置','静かな一枚','一色の紙面に、小さな題名だけを置く。',4]
])registerArtStudies(id,[[direction,category,p1,p2,[[name,description]]]],{first,covers:true});
