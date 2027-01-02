// Public IDs 1556–1559. What record covers do with their words: see art-covers.js.
// The last number tells how many compositions the direction had before.
for(const [id,direction,category,p1,p2,name,description,first] of [
 [1555,'riso-print','Riso Print','粒の密度','溝の間隔','黒を抜く字','粒と溝を刷った黒い版が、字の中だけ明るいインクに替わる。題名と作者名は色だけで分かれる。',4],
 [1556,'woven','文字の刺繍格子','紙片の幅','下端の乱れ','短冊の字','屋根板のように垂れて重なる紙片で、字を組み立てる。',3],
 [1557,'spine','連作の背表紙','帯の位置','紙片の大きさ','背の帯','細かな紙片の群れが、端から端まで通る静かな帯で止まる。題名はその一本に入る。',3],
 [1558,'concrete-poetry','Concrete Poetry','行の数','字間','歩く区切り','同じ題名を重ね、区切りの印が行ごとに一字ずつ進む。曲の長さが分かれば、曲に合わせて歩く。',4]
])registerArtStudies(id,[[direction,category,p1,p2,[[name,description]]]],{first,covers:true});
