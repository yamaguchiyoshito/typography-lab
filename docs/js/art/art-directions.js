'use strict';
// An Art Direction states an intent and refers to what fulfils it: one look and
// a list of compositions. It owns neither, so both can be shared and extended.
const artDirectionGroups=["構成・秩序","色彩・刺激","余白・静寂","物質・印刷","運動・時間","抽象・実験"];
// Each field has one role. intent: what happens to the reader. composition: the
// detail taken from the reference works, then every composition by its name.
// type: character, weight and setting of the lettering. color: every colour set
// of the look and the role of its accents. surface: planes, lines and paper.
// avoid: faults one can see in the picture. input (optional): what the title,
// subtitle, sliders and pointer do, and what the piece does not measure.
const artDirections=[
 {
  id:"swiss",name:"Swiss Modernism",group:artDirectionGroups[0],
  look:"swiss",compositions:["swiss-1","swiss-2","swiss-3","swiss-4","swiss-5"],
  intent:"離れた文字の端や基線を揃えて、視線を次の行へ送る。",
  composition:"《Der Film》の離れた活字が左端を共有する点に着目。「左端揃え」は主題と副題の左端、「共通基線」は主題の一行目と右の副題の基線、「行末折り返し」は上段の右端と下段の始点を揃え、「吊り線」は大小の語の頭を一本の線に揃え、「二つの名」は主題と副題を同じ大きさで紙面の上下に向かい合わせる。",
  type:"太い角ゴシックとサンセリフ。字面の端を実測して揃え、和文の助詞や欧文の単語が不自然に分かれない位置で改行する。",
  color:"五組。生成り・白・朱の地に黒、淡い灰青に濃紺、黒地に紙白。主題は一色で組み、三組では副題だけを朱・青・橙に変える。",
  surface:"無地。文字の位置と余白だけで段組みを示す。",
  avoid:"文字が寄りかからない罫線、助詞だけの行、回転や影、画面外への裁ち落とし。",
  input:"副題が空なら主題だけで組み直す。主題が小さくなりすぎるときは副題を折り返す。"
 },
 {
  id:"bauhaus",name:"Bauhaus",group:artDirectionGroups[0],
  look:"bauhaus",compositions:["bauhaus-1","bauhaus-2","bauhaus-3","bauhaus-4"],
  intent:"円や帯の形から、題字が始まる場所と一行の長さを決める。",
  composition:"《Bauhaus Exhibition》の円と文字の接点に着目。「接線と円」は題字の左端を円の接線に、「斜軸構成」は行を帯の傾きに、「円弧の内側」は行幅を円の内側に合わせる。「円形組版」は題字そのものを円周に並べ、文字と地の二色で組む。",
  type:"均一な太さのゴシック。副題の位置も主題と同じ軸で決める。",
  color:"三組。生成り地と黄の地に墨、群青地に生成り。朱の円と帯を主役に、群青か黄の細い面で釣り合いを取る。",
  surface:"平らな色面を輪郭で切り分け、その境界を文字の基準線に使う。",
  avoid:"文字と接点を持たない図形、立体的な陰影、飾りの罫線。",
  input:"「円形組版」は二字以上の題名で候補に入る。"
 },
 {
  id:"pop-art",name:"Pop Art",group:artDirectionGroups[1],
  look:"pop-art",compositions:["pop-art-1","pop-art-2","pop-art-3","pop-art-4","pop-art-5","pop-art-6"],
  intent:"一語を画面いっぱいに拡大したり、同じ形を刷り重ねたりして、活字を一枚の絵にする。",
  composition:"《OOF》の一語が占める面積と《Marilyn Monroe》の色の置換に着目。「Monumental Pop」は面積、「Serial Pop」は四回の反復、「Color Field Pop」は色面の横断、「Screenprint Pop」は版の重なり、「Cropped Pop」は裁ち落とし、「Negative Pop」は正負の反転で組む。",
  type:"極太のサンセリフ。実測した行幅とインクの境界で組み、大小や角度を一字ずつ変えない。裁ち落とすときは全文の小さな活字面を残す。",
  color:"八組。橙・黄緑の地に黒、生成り・桃・淡青の地に青か紺、淡黄の地に臙脂、深緑・紫の地に生成り。彩度は高くても一画面を三〜四色に抑える。",
  surface:"無地の色面そのものを構図にする。版を重ねる構図にだけ紙の微細な粒子を加える。",
  avoid:"太い縁取り、二重輪郭、擬似立体影、漫画の集中線、放射、ジグザグ、全面網点、跳ねる基線。"
 },
 {
  id:"op-art",name:"Op Art",group:artDirectionGroups[1],
  look:"op-art",compositions:["op-art-1","op-art-2","op-art-3","op-art-4"],
  intent:"縞の太さと間隔の変化だけで、文字を地から浮かび上がらせる。",
  composition:"《Current》の線の屈曲と《Capella 4B》の密度の変化に着目。「波の屈折」は縦縞のたわみ、「線幅の反転」は横縞の太さ、「交差する格子」は斜線の重なり、「同心の波紋」は楕円の間隔で文字を出す。",
  type:"太いサンセリフ。字面を境に、線が曲がる量や太る場所を反転する。",
  color:"三組。紙白に黒、白に紺、黒地に生成り。線と地の明度差だけで見せ、別の色を足さない。",
  surface:"画面の端から端まで線を通す。小さい画面では縞の本数を抑える。",
  avoid:"文字の外側だけを覆う縞、独立した影、細かすぎて潰れる線。"
 },
 {
  id:"japanese-minimalism",name:"Japanese Minimalism",group:artDirectionGroups[2],
  look:"japanese-minimalism",compositions:["japanese-minimalism-1","japanese-minimalism-2","japanese-minimalism-3","japanese-minimalism-4","japanese-minimalism-5"],
  intent:"一字の重みと、そこから次の文字までの空白を読む。",
  composition:"《JAPAN HOUSE》の文字のまとまりと無印良品「地平線」の空きに着目。「一字の余白」は先頭の一字を離し、「二列の間」は重さの違う二列の間を取り、「紙端の署名」は片側の端に寄せる。「文字の余白による焦点移動」は一字だけを濃く大きく残し、その両脇を空ける。「静かな一枚」は一色の紙面に小さな主題だけを置く。",
  type:"明朝を軸に、強い一字と細い行を対置する。副題は小さく離す。",
  color:"三組。生成りと白の地に墨、濃緑の地に生成り。朱を使うのは紙端の小さな印だけ。",
  surface:"平らな地を広く残し、視線の止まる場所を一つに絞る。",
  avoid:"余白を埋める小物、飾りの落款、均等な全面配置。"
 },
 {
  id:"riso-print",name:"Riso Print",group:artDirectionGroups[3],
  look:"riso-print",compositions:["riso-print-1","riso-print-2","riso-print-3","riso-print-4","riso-print-5"],
  intent:"紙の上で二つの版が重なる場所に、第三の色を生む。",
  composition:"《Riso colors and overprint》の重なりに着目。「二色刷り」は網点を横切る題字、「重ね活字」は傾きの違う二版、「分版見本」は升目ごとのインクの入れ替えで第三の色を作る。「三つの円盤」は三色の円を重ね、題字を紙の色で残す。「黒を抜く字」は黒い版を一枚足し、字の中だけ明るいインクに替える。",
  type:"太い字の中に網点や下の版が見える面積を確保する。",
  color:"三組。生成りの紙に、青と朱、紺と桃、深緑と橙の二色を刷る。「三つの円盤」だけは三色目も使い、「黒を抜く字」は色の面の上に黒を刷る。",
  surface:"インクを重ねた領域の濃さと、紙が見える版の縁を描き分ける。",
  avoid:"一律の色収差、発光、紙全体を一様に汚すノイズ。"
 },
 {
  id:"brutalism",name:"Brutalism",group:artDirectionGroups[3],
  look:"brutalism",compositions:["brutalism-1","brutalism-2","brutalism-3","brutalism-4","brutalism-5"],
  intent:"活字を押し縮め、行の密度と画面の端に緊張を作る。",
  composition:"《The Public Theater, 95–96 Season》の太さと幅の衝突に着目。「圧縮見出し」は両端を揃え、「切断面」は巨大な一字を画面の端で断ち、「反転ブロック」は塊から文字を抜く。「文字の空間予算の交換」は隣り合う字に幅を奪い合わせ、押された字を縦に伸ばす。「断ち落とし」は語を紙面より大きく組み、無地の帯に全文を残す。",
  type:"極太字の幅を行ごとに変える。一字を裁ち落とすときは別の位置に全文を残す。",
  color:"三組。灰白に墨、黄緑に黒、黒地に生成り。文字と面の二色だけで明暗を分ける。",
  surface:"文字の外縁をそのまま面の境界に使う。",
  avoid:"装飾のための破損、細い飾り線、全文の裁ち落とし。"
 },
 {
  id:"cinematic",name:"Cinematic",group:artDirectionGroups[4],
  look:"cinematic",compositions:["cinematic-1","cinematic-2","cinematic-3"],
  intent:"暗い画面のどこに光を通すかで、題字の現れ方を変える。",
  composition:"《Alien》の離れた文字と《The Dead Zone》の文字型の窓に着目。「残光の水平線」は細い光、「字面の窓」は字の中だけに映る遠景、「輪郭の灯り」は縁からにじむ光で題字を出す。",
  type:"セリフ体の字間を開ける。窓になる字には奥の景色が見える太い画を使う。",
  color:"三組。赤褐色の闇に琥珀、濃紺の闇に青白い光、葡萄色の闇に赤。光の色は一画面に一系統だけ。",
  surface:"暗部を広く残し、光源と文字の距離で明るさを変える。",
  avoid:"全面の白い光、字幕を模した余計な文字、均一なドロップシャドウ。"
 },
 {
  id:"organic",name:"Organic",group:artDirectionGroups[5],
  look:"organic",compositions:["organic-1","organic-2","organic-3"],
  intent:"文字と葉脈や花弁が一続きに見えるよう、輪郭を同じ曲線に沿わせる。",
  composition:"《Floraform》の縁のうねりと《The Yardbirds, The Doors》の曲線に着目。「流線の帯」は上下の曲線、「植物標本」は縦に伸びる茎、「花弁の環」は中心の空白を囲むひだに文字を沿わせる。",
  type:"丸みのある字を、曲線の間隔に従って伸縮させる。中心に抜けを残す。",
  color:"三組。淡い若草の地に深緑、深緑の地に淡黄、桃の地に紫。隣り合う線や葉の明度をずらす。",
  surface:"曲線の間隔や分岐を少しずつ変え、文字から背景に同じ流れを通す。",
  avoid:"均一な波形、文字から離れた植物の飾り、読めないほどの飛散。"
 },
 {
  id:"glitch",name:"Glitch",group:artDirectionGroups[5],
  look:"glitch",compositions:["glitch-1","glitch-2","glitch-3","glitch-4","glitch-5","glitch-6","glitch-7","glitch-8","glitch-9","glitch-10","glitch-11","glitch-12","glitch-13","glitch-14","glitch-15","glitch-16","glitch-17","glitch-18"],
  intent:"情報のずれを一部に集め、残った文字から何が欠けたかを感じさせる。",
  composition:"《Magnet TV》の局所変形と《Se7en》の残像に着目。「走査のずれ」は横帯、「欠けた画素」は矩形の粒、「信号の残像」は色の遅れを、それぞれ一か所に絞って使う。ほかの十五は、壊れる仕組みそのものを一つずつ変える。並べ替えの「画素の整列」、予測だけが残る「動きだけの残り」、映像信号の「垂直同期の流れ」「摩耗したテープ」「二つのフィールド」「復号された帯」、データの「壊れた圧縮」「固着した一列」「標本数の階段」「読み幅のずれ」、画面と文字の「消えない窓」「文字化け」、再生と表示の「音飛び」「磁石」「参照違い」。",
  type:"太い等幅書体を基準に、切断や遅れの前後で同じ字形を追える範囲を残す。",
  color:"三組。暗い地に生成り・若草・青白の文字。青緑・緑・水色と桃の信号色は、ずれた断片にだけ使う。",
  surface:"乱れを起こす帯や粒の外側を平らに保ち、ずれた量を見比べられるようにする。",
  avoid:"全面の点滅、全行を覆うノイズ、常時三重に見える字。"
 },
 {
  id:"wayfinding",name:"Wayfinding",group:artDirectionGroups[0],collection:"editions",example:["北口 →","North Exit"],
  look:"wayfinding",compositions:["wayfinding-1","wayfinding-2","wayfinding-3","wayfinding-4"],
  intent:"遠くから行き先と方向を読み、近づくと補足を読めるようにする。",
  composition:"《JR新宿駅サイン計画》の案内欄に着目。「吊り下げ標識」は横長の標識、「駅入口」は上からの標札と下の丸い標識、「誘導柱」は上の矢印と下の行き先に分け、「曲がる案内線」は題名を通路の線に乗せて矢印へ運ぶ。",
  type:"主題は太いゴシックでまとめ、副題の先頭を主題と揃える。",
  color:"三組。黒地に白と黄、生成り地に濃紺と青、青地に白と黄緑。差し色は方向を知らせる欄にだけ使う。",
  surface:"矢印の線と地の境をくっきり保ち、反射や影を加えない。",
  avoid:"入力にない駅名や番号、飾りの路線記号、反射や影。",
  input:"主題の末尾に矢印（→ ↗ など）を書くと、その向きを案内欄と線の行き先に移す。"
 },
 {
  id:"concrete-poetry",name:"Concrete Poetry",group:artDirectionGroups[2],collection:"editions",example:["ここではきものをぬぐ",""],
  look:"concrete-poetry",compositions:["concrete-poetry-1","concrete-poetry-2","concrete-poetry-3","concrete-poetry-4","concrete-poetry-5"],
  intent:"同じ文字列に空白を開け、区切り方から別の読みを引き出す。",
  composition:"《alleinsein》の動く空白、《Acrobats》の飛び石、《Forsythia》の枝分かれに着目。「一字の間」は空白を一字分送り、「飛び石の詩」は左右へ踏み替え、「分かれる語」は下の一語から枝を開く。「文字の改行位相」は同じ字数で改行して行の始まりを左右にずらし、文字と地の二色で組む。「歩く区切り」は題名を端から端まで重ね、読みを分ける印を行ごとに一字ずつ進める。",
  type:"等幅を軸に一字ずつの位置を決める。副題は反復の外に一度だけ置く。",
  color:"三組。紙白に墨と朱、薄青に紺と青、黄に焦茶と赤茶。差し色は区切りの一字にだけ置く。「歩く区切り」だけは、行ごとに色を替える。",
  surface:"文字が置かれていない部分にも、行をまたいで追える輪郭を残す。",
  avoid:"文字の外に描く図形、読み順を失う散布、読みを分けない記号の挿入。",
  input:"「文字の改行位相」は和文の題名、「歩く区切り」は二字以上の題名で候補に入る。"
 },
 {
  id:"art-deco",name:"Art Deco",group:artDirectionGroups[0],collection:"editions",example:["NIGHT EXPRESS","夜行便"],
  look:"art-deco",compositions:["art-deco-1","art-deco-2","art-deco-3","art-deco-4"],
  intent:"手前の題字と遠くの一点を結び、画面の奥行きを作る。",
  composition:"《Étoile du Nord》の線路が集まる一点に着目。「夜行線」は正面の遠近、「斜光の走路」は片側へ寄せた消失点、「扇の舞台」は弧に沿う題字と扇状の光で組み、「段の塔」は一段に一字を積んで光の集まる先を塔の頂にする。",
  type:"幾何学的なサンセリフ。太い見出しの字間を測り、副題は細く外縁に配する。",
  color:"三組。深い紺・葡萄色・深緑の地に象牙色の文字。黄銅色を光源と線に、地に近い明るい面を奥行きに使う。",
  surface:"一点に集まる明暗の面と、細く先細りする線で距離を示す。",
  avoid:"金属の縁取り、題字から離れた飾り罫、均一な放射線。"
 },
 {
  id:"edo-lettering",name:"Edo Lettering",group:artDirectionGroups[3],collection:"editions",example:["花見小路","春の寄席"],
  look:"edo-lettering",compositions:["edo-lettering-1","edo-lettering-2","edo-lettering-3","edo-lettering-4"],
  intent:"縦札いっぱいに名前を組み、隣り合う字の間に細い白を残す。",
  composition:"《浅草歌舞伎の看板》の列の高さ、《人形町・末廣のビラ》の右肩上がり、《木版千社札》の白抜きに着目。「芝居看板」は上下端を揃え、「寄席ビラ」は右肩を上げ、「抜き千社札」は二本の枠の中で名を抜き、「提灯」は胴の丸みに沿って名を曲げる。",
  type:"極太の明朝を太らせて使う。縦札の幅いっぱいに組み、脇の細い列に副題を通す。",
  color:"三組。生成り地に墨と朱、紙白に墨と深緑、黒地に生成りと朱。墨と紙を軸に、色は枠と脇の列に絞る。",
  surface:"平らな墨と紙の間に細い白を残す。内へ丸めた字面と右肩を持ち上げた字面は構図ごとに分ける。提灯だけは夜の地に置き、内側から灯す。",
  avoid:"架空の屋号や落款、入力した名前の無意味な反復。"
 },
 {
  id:"blackletter",name:"Blackletter",group:artDirectionGroups[3],collection:"editions",example:["Midnight","夜半"],
  look:"blackletter",compositions:["blackletter-1","blackletter-2","blackletter-3"],
  intent:"太い縦画とその間の細い白を、単語の端までリズムよく連ねる。",
  composition:"《Biblia latina》の彩色頭文字、《Gothique Composée》の装飾頭字、《Kinzig》の狭い字幅に着目。「彩色頭文字」は色を差した頭字、「装飾頭字」は細い縁取り、「狭幅連字」は縦画の密な帯で組む。",
  type:"頭字と後続の文字に寸法差をつけ、和文の副題は下端に小さく組む。",
  color:"三組。生成り地に墨と臙脂、黒地に生成りと朱、灰白に濃紺と青。差し色は頭字と細い罫にだけ置く。",
  surface:"縦画の太さを保ちながら横幅を詰め、筆端の折れを揃える。",
  avoid:"意味のない紋章、読めないほど重なった縦画、和文の欧字への置換。",
  input:"ブラックレターは欧文に使う。和文は明朝で組むので、主題を欧文、副題を和文にすると字形の対比が出る。"
 },
 {
  id:"dada",name:"Dada",group:artDirectionGroups[5],collection:"editions",example:["声を出す 声を消す","YES NO"],
  look:"dada",compositions:["dada-1","dada-2","dada-3"],
  intent:"声の違う活字を衝突させ、主題を読む順番に揺さぶりをかける。",
  composition:"《Kleine Dada Soirée》の斜めの大文字と黒い活字の交差に着目。「声の交差」は大活字を短い声が横切り、「切り抜き活字」は紙片を角度違いで継ぎ、「欄外の応答」は整列した主題の脇から声を返す。",
  type:"太い見出しと細いセリフ体を語のまとまりで切り替え、全文を一度は通して読めるようにする。",
  color:"三組。紙色に黒と朱、黄に黒と臙脂、灰白に濃紺と群青。差し色は一つの声にだけ刷る。",
  surface:"見出し、切り抜きの縁、余白の短い活字が異なる角度で接する。",
  avoid:"無作為な一字ごとの散乱、画素の欠け、入力にない記号の追加。"
 },
 {
  id:"de-stijl",name:"De Stijl",group:artDirectionGroups[0],collection:"editions",example:["水平と垂直","HORIZONTAL VERTICAL"],
  look:"de-stijl",compositions:["de-stijl-1","de-stijl-2","de-stijl-3","de-stijl-4"],
  intent:"文字の縦画と横画を、紙面を分割する線の一部にする。",
  composition:"《De Stijl》の誌名と図形に共通する線幅、《NB 73/74》の交差に着目。「活字の分割」は字画に縦横の切れ目を通し、「直交する語」は縦横の語を交わらせ、「封筒の余白」は左辺に立てた題字で紙面を区切り、「升目の住人」は一字ずつ大きさの違う部屋に入れる。",
  type:"太い活字に縦横の切れ目を通す。漢字は細い画が残る幅で切る。",
  color:"三組。温かい白・灰白・紙白の地に墨。差し色は組ごとに赤・青・黄の一色だけで、「升目の住人」だけは二色目を一部屋に使う。",
  surface:"水平線と垂直線の太さを揃え、紙端へつながる大きな余白を取る。",
  avoid:"斜線、曲線の飾り、無関係な色面の散布、細い画を消す分割。"
 },
 {
  id:"new-wave",name:"New Wave Typography",group:artDirectionGroups[1],collection:"editions",example:["別の読み方","SECOND READING"],
  look:"new-wave",compositions:["new-wave-1","new-wave-2","new-wave-3","new-wave-4","new-wave-5"],
  intent:"同じ言葉を異なる角度と密度で二度読ませる。",
  composition:"《The Modern Poster》にある二つの題名に着目。「回転する再読」は螺旋の活字と水平の題名、「傾斜する版」は網点の斜面、「画素と活字」は粗い画素と鋭い輪郭を対置する。「文字の遠景と近景の交差」は薄く小さな同じ題名を背後に置き、文字と地の二色で組む。「字の部屋」は題名のまわりを部屋に分け、同じ字の断片を入れる。",
  type:"水平な主題は太く、もう一つの主題は字間を広げて傾ける。副題は二つの読み筋の隙間に置く。",
  color:"三組。生成り地に濃紺・赤・青、紺地に淡青・朱・薄緑、灰白に黒・黄・青。二つの差し色を面ごとに分ける。「字の部屋」は墨の濃淡だけで組み、差し色は副題の札に置く。",
  surface:"網点の粗さと画素の大きさを変え、活字の置かれた層を読み分ける。",
  avoid:"意味のない記号、両方の題名を覆うノイズ、文字列の欠落。"
 },
 {
  id:"letterpress",name:"Letterpress",group:artDirectionGroups[3],collection:"editions",example:["PRINT THE PRINT","一枚ずつ刷る"],
  look:"letterpress",compositions:["letterpress-1","letterpress-2","letterpress-3","letterpress-4"],
  intent:"段ごとの字幅の違いと、同じ活字に繰り返し現れる欠けを見せる。",
  composition:"《Type Specimen: Aldine》の太い段組、《Diamond Wooden Type Works 見本帳》の大小、《Power of the Press》の段送りに着目。「木活字見本」は両端を揃え、「大小見本」は大きな段と色の段を挟み、「段送り」は右へずらす。「同じ幅の三段」は題名・罫・副題の両端を一つの幅に揃える。",
  type:"語ごとに活字の縦横比を変え、副題は版の下端に小さく置く。",
  color:"三組。生成り地に墨と朱、紙色に紺と橙朱、黒地に生成りと朱。別色は強調する一段にだけ刷る。",
  surface:"字形ごとに固定した欠けをインクの内側だけに残す。",
  avoid:"紙全体の汚し、時間でちらつく傷、単語の途中での改行。",
  input:"「同じ幅の三段」は二字以上の題名で候補に入る。"
 },
 {
  id:"constructivism",name:"Constructivism",group:artDirectionGroups[0],collection:"editions",example:["声を届ける","遠くまで"],
  look:"constructivism",compositions:["constructivism-1","constructivism-2","constructivism-3","constructivism-4"],
  intent:"一字から広がる見出しで、声の届く方向を示す。",
  composition:"《Rechevik. Stikhi》の斜線と題字の尺度に着目。「声の起点」は頭文字から開く面、「交差する声」は逆向きの二つの斜面、「縦帯からの発声」は端の帯から立ち上がる見出しで組む。「アフィンせん断」は題字の一行を右上がりに傾け、文字と地の二色で組む。",
  type:"極太のゴシック。起点に置く一字と、斜線に沿って大きさの変わる文字を組む。",
  color:"三組。紙色に墨と朱、朱地に紙色と黒、黒地に紙色と朱。題字の通る面を最も強い色にする。",
  surface:"切り出した平面と斜線を突き合わせる。副題は画面の外縁で向きを変える。",
  avoid:"字ごとにばらばらの傾き、影、無関係な記号。"
 },
 {
  id:"futurism",name:"Futurism",group:artDirectionGroups[4],collection:"editions",example:["ドン ドン ドン","遠雷"],
  look:"futurism",compositions:["futurism-1","futurism-2","futurism-3","futurism-4"],
  intent:"発音の反復から、遠ざかる音の距離と速度を描く。",
  composition:"《Zang Tumb Tumb》の小さくなる音と《Vive la France》の曲がる文字列に着目。「遠ざかる音」は斜めの反響、「放射する活字」は扇、「音の軌道」は弧に沿って語を送る。「文字の遠近配列」は右奥へ進むほど字を小さく薄くし、文字と地の二色で組む。",
  type:"太い活字を起点に置き、字間を広げながら反復ごとに字幅と高さを絞る。",
  color:"三組。黄土の地に黒と赤錆、紙白に黒と朱、濃紺に生成りと橙。差し色は反復の一列にだけ使う。",
  surface:"紙面の起点に副題を残し、文字の進行先へ空白を広げる。",
  avoid:"進行方向の混在、飾りの速度線、画面全体の揺れ。"
 },
 {
  id:"psychedelic",name:"Psychedelic",group:artDirectionGroups[1],collection:"editions",example:["波のうえ 波のした","TIDAL FORMS"],
  look:"psychedelic",compositions:["psychedelic-1","psychedelic-2","psychedelic-3","psychedelic-4"],
  intent:"上下の行の輪郭を噛み合わせ、言葉を一枚の模様にする。",
  composition:"《Eric Burdon and the Animals》の頭飾りに沿う文字に着目。「うねりの継ぎ目」は一本の波を上下で分け合い、「双つの渦」は左右のふくらみを入れ替え、「くびれたアーチ」は中央をしぼり、「膨らむ円」は題字を球の縁まで押し広げる。",
  type:"丸みのある太字。隣の行が伸びた部分で一方を縮め、字の内側に空間を残す。",
  color:"三組。紫地に黄、青地に桃、橙地に濃紫。文字と地の明度差を保ち、上下の境界と外側の線に別の色を通す。",
  surface:"輪郭が続く曲面に文字を刷り、副題を波の外へ出す。球の外の輪はゆっくり波打つ。",
  avoid:"一字ずつの不規則な回転、読めないほどの圧縮、激しい明滅。"
 },
 {
  id:"chirashi",name:"かなの散らし書き",group:artDirectionGroups[2],collection:"folios",example:["なつのよはまだ宵ながら","月のありか"],
  look:"chirashi",compositions:["chirashi-1","chirashi-2","chirashi-3"],
  intent:"行頭の高低差で、右上から左下へと次の句を探す時間をつくる。",
  composition:"《継色紙》の離れた行頭に着目。「流れの二行」は右上から左下へ、「雁行」は三句を段々に、「折り返し」は中央を深く下げて左端を高く戻す。",
  type:"細い行書体や明朝体。句ごとにまとめて縦に組み、短い句の周りには筆を置く間を残す。",
  color:"三組。生成り・淡黄・薄紅の紙に墨。墨の濃さを一定に保ち、くすんだ金を砂子としてごく薄く散らす。",
  surface:"金の砂子を右上から左下への斜めに置き、句と句の空白と同じ流れを紙に通す。",
  avoid:"文字ごとの無作為な散布、偽の落款、入力にない和歌の挿入。"
 },
 {
  id:"jazz",name:"Jazz Sleeves",group:artDirectionGroups[1],collection:"folios",example:["BLUE HOURS","Midnight Session"],
  look:"jazz",compositions:["jazz-1","jazz-2","jazz-3","jazz-4"],
  intent:"一字の拡大像と題名が占める面積を入れ替えて、演奏の強弱を見せる。",
  composition:"《Blue Train》の近接した像と《Hub-Tones》の反復に着目。「片袖の肖像」は片側の拡大像、「鍵盤の切れ目」は縦に刻んだ像、「反復するコーラス」は上下に重ねた反復へ題名を組む。「大小対比組版」は題名の一字ずつに大小の差を付け、文字と地の二色で組む。",
  type:"太いサンセリフ。一字を大胆に裁ち落とし、別の位置に題名の全文を置く。",
  color:"三組。生成り地に墨、そこへ赤・青・紅のうち一色を大きな面で当てる。",
  surface:"写真の役を拡大した字面に持たせる。小さな副題は題名から一段離す。",
  avoid:"架空のレーベル、演奏者の補完、楽器のアイコン、題名全体の裁ち落とし。"
 },
 {
  id:"map",name:"Typographic Maps",group:artDirectionGroups[5],collection:"folios",example:["街の記憶","CITY OF WORDS"],
  look:"map",compositions:["map-1","map-2","map-3","map-4"],
  intent:"遠くからは街路、近くからは言葉が見える密度で、文字の街区を組む。",
  composition:"《Boston Typographic Map》の水際に着目。「川の両岸」は蛇行する川、「環状街区」は広場を囲む環、「三角州」は分かれる水路で文字の街区を分ける。「街区の字」は語を区画の端まで伸ばして家にし、丘の上に空を残す。",
  type:"大きな題名を幹線に、繰り返す小さな語を支線に見立てる。",
  color:"三組。淡い紙色に墨か濃紺の文字。題名を朱か赤茶、一部の街区を青緑か群青にする。「街区の字」だけは、家ごとに色を塗り替える。",
  surface:"川・広場・道は線で描かず、文字を置かない帯で示す。",
  avoid:"入力にない地名や縮尺、どこを見ても同じ密度の反復。",
  input:"「街区の字」は二字以上の題名で候補に入る。歌詞の同期中は、歌われた語も家になる。"
 },
 {
  id:"cartouche",name:"浮世絵の題簽",group:artDirectionGroups[3],collection:"folios",example:["大橋あたけの夕立","名所江戸百景"],
  look:"cartouche",compositions:["cartouche-1","cartouche-2","cartouche-3","cartouche-4"],
  intent:"風景に残った余白を選んで主札と脇札を差し、絵と字の読み順を作る。",
  composition:"《大はしあたけの夕立》の橋と《神奈川沖浪裏》の波に着目。「雨の大橋」は橋の斜線、「波間の札」は波の縁、「山の端」は山の稜線、「月に薄」は満月と風に揺れる穂に札を対置する。",
  type:"太い明朝体か行書体を縦に組む。主札を大きく、脇札の列を細く扱う。",
  color:"三組。藍・群青・深緑の風景に、朱か赤茶の主札。最も強い色を主札だけに使う。",
  surface:"紙の色を残し、重なる面を限られた色で分ける。",
  avoid:"版元や署名の創作、札の無関係な増殖、主札で橋・波・峰・月を隠す構図。"
 },
 {
  id:"zuan",name:"近代図案文字",group:artDirectionGroups[0],collection:"folios",example:["認識のかたち","都市と文字"],
  look:"zuan",compositions:["zuan-1","zuan-2","zuan-3","zuan-4","zuan-5"],
  intent:"語と語の間にある小さな一字を、看板の柱や梁に見立てて画面をつなぐ。",
  composition:"杉浦非水の地下鉄開通ポスターで、建物と字の縦軸が重なる点に着目。「助詞の柱」は縦の柱、「看板の梁」は横の梁、「左右の扉」は中央の縦帯で二つの語をつなぐ。「文字の橋渡し文字」は上下二段に分けた題名を大きな一字と細い線でつなぎ、文字と地の二色で組む。「縦の柱」は題名そのものを、紙面の上から下まで立つ一本の柱にする。",
  type:"極太のゴシックで両側の語を揃え、「の」などの小さな接続部を区別する。",
  color:"三組。黄味の紙に濃紺・柿色・深緑が二組、薄い肌色に焦茶・赤・群青が一組。接続する一字の帯に最も強い色を使う。",
  surface:"字画と色面が同じ辺を共有するように合わせる。",
  avoid:"入力にない助詞や屋号、陰影による擬似的な厚み。",
  input:"「文字の橋渡し文字」は三字以上の題名で候補に入る。"
 },
 {
  id:"nouveau",name:"Art Nouveau",group:artDirectionGroups[1],collection:"folios",example:["FLORA BELLA","夜の庭"],
  look:"nouveau",compositions:["nouveau-1","nouveau-2","nouveau-3","nouveau-4"],
  intent:"曲線の内側を文字の基線にし、題名で一つの空間を包む。",
  composition:"《Salon des Cent》の輪郭と題字の関係に着目。「花冠の余白」は上下の弧、「片蔓の横顔」は片側へ流れる蔓、「双葉の窓」は左右の葉の内側に題名を置く。「ベジェ曲線組版」は題名の一行を、上へ膨らむ一本の弧に載せる。",
  type:"縦横に強弱のある書体を使い、文字の向きを曲線に沿わせる。",
  color:"三組。生成り地にオリーブとくすんだ金が二組、淡い桃色の地に赤紫と金が一組。",
  surface:"文字と輪郭の間に細い空白を保ち、中央を開く。",
  avoid:"意味のない額縁、文字を覆い尽くす植物、金属光沢。"
 },
 {
  id:"secession",name:"Vienna Secession",group:artDirectionGroups[0],collection:"folios",example:["SECESSION WIEN","Ausstellung"],
  look:"secession",compositions:["secession-1","secession-2","secession-3","secession-4"],
  intent:"揃えた活字の面から一画だけを伸ばし、空白の広さを測る。",
  composition:"分離派展ポスターで文字の塊が正方形の一辺に揃う点に着目。「天に伸びる字」は下から上、「垂れる行」は上から下、「側面の活字」は横から内へ一画を延ばし、「市松の門」は市松の帯で塊の四辺を囲む。",
  type:"幾何学的な角ゴシックで段の幅を揃え、行間を狭く取る。",
  color:"三組。白に近い紙に墨か青墨。渋金を線の先端の印と門の石に、細い罫に墨を使う。",
  surface:"四角い活字面と、その外に残す広い余白の割合を変える。",
  avoid:"全面に広がる金の装飾、文字の端を揃えない配置。"
 },
 {
  id:"polish",name:"Polish Poster",group:artDirectionGroups[1],collection:"folios",example:["声の入口","THE VOICE"],
  look:"polish",compositions:["polish-1","polish-2","polish-3","polish-4"],
  intent:"題名から一字か全文を取り出して大きな形に変え、文字で読み直す。",
  composition:"《Wozzeck》の強い一形に着目。「切り抜いた声」は字の内側、「椅子の上の一字」は折れた座面、「反転する入口」は紙の裂け目、「瞳の切り紙」は題名を収めた瞳を一つの形にする。",
  type:"Klee や行書体の手書きの揺れを活かす。大きな一字を図にしても、小さい題字には元の一字を含む全文を残す。",
  color:"三組。紙色に墨、そこへ朱が二組、青が一組。強い色は大きな一形にだけ使う。",
  surface:"色面を切った隙間に紙を見せる。",
  avoid:"意味の異なる記号の寄せ集め、均一な汚し、元の題の欠落。"
 },
 {
  id:"typewriter",name:"Typewriter Art",group:artDirectionGroups[3],collection:"folios",example:["AFTER IMAGE","打鍵のあと"],
  look:"typewriter",compositions:["typewriter-1","typewriter-2","typewriter-3"],
  intent:"打鍵を重ねたところだけを黒くして、文字の集まりから大きな図を浮かべる。",
  composition:"《ACHE》の行の密度と《Typed Writings》の反復に着目。「打鍵の肖像」は頭文字の像、「紙送りの波」は波の稜線、「折り返す打鍵」は対角線の折り返しを濃淡で打つ。",
  type:"等幅書体。一打の幅を揃え、行の送りを変えて文字の重なりを作る。",
  color:"三組。生成り・白・淡い青灰の紙に墨。濃淡は打鍵の重なりで作り、リボンの赤と青を添える。",
  surface:"一字ごとの跡が読み取れる大きさを保つ。",
  avoid:"無関係な記号で作る濃淡、文字を潰すぼかし、打鍵幅のばらつき。"
 },
 {
  id:"isotype",name:"Isotype",group:artDirectionGroups[0],collection:"folios",example:["ことば の かたち","WORDS IN UNITS"],
  look:"isotype",compositions:["isotype-1","isotype-2","isotype-3"],
  intent:"語の長さを同じ大きさの記号に置き換え、一文字ずつ数えられるようにする。",
  composition:"《Handelsmarinen der Erde》の同じ単位の反復に着目。「語の物差し」は横に並べ、「積み上げる語」は下から積み、「連なる単位」は全文を一続きにする。",
  type:"語と対応する記号を近づけ、句切りと一段の上限を区別する。",
  color:"三組。紙地に墨と赤・青が二組、墨と緑・茶が一組。色の変わり目で語の境を示す。",
  surface:"記号の面積を固定し、入り切らない列は折り返す。",
  avoid:"記号自体の大小による量の表現、無関係な統計値の創作。"
 },
 {
  id:"plate",name:"Specimen Plates",group:artDirectionGroups[0],collection:"folios",example:["識の標本","Anatomy of Type"],
  look:"plate",compositions:["plate-1","plate-2","plate-3"],
  intent:"一字を標本として眺め、部分を拡大して元の字画と見比べる。",
  composition:"《Kunstformen der Natur》の全体図と部分図の配置に着目。「解剖図」は片側に並べ、「環状標本」は取り囲み、「標本帯」は下辺の一列にまとめる。",
  type:"線の強弱がわかる明朝体やセリフ体。一字を大きく見せ、見出しで入力した語に戻る。",
  color:"三組。温かな紙色か灰白に墨。弁柄を番号と引き出し線に、藍か青緑を部分図に使う。",
  surface:"余白を使って接写と全体の縮尺を分ける。",
  avoid:"原字と対応しない装飾図、根拠のない学名や単位、拡大時の画素の荒れ。"
 },
 {
  id:"fluxus",name:"Fluxus Event Cards",group:artDirectionGroups[2],collection:"folios",example:["Listen to the room","耳をすます"],
  look:"fluxus",compositions:["fluxus-1","fluxus-2","fluxus-3"],
  intent:"一行のあとで手を止める時間を、次の行までの空白で示す。",
  composition:"《Water Yam》の短いカードに着目。「一つの指示」は黒丸一個に続く言葉、「段落の階段」は深くなる字下げ、「向かい合う行」は左右の端の応答で組む。",
  type:"細く小さな活字で入力順を保つ。大きさでは差をつけない。",
  color:"三組。生成り・白・青みのある淡い紙に墨。差し色は使わない。",
  surface:"黒丸、空行、字下げだけで視線の方向を作る。",
  avoid:"指示文の自動補完、架空の署名、装飾的なアイコン。",
  input:"副題は署名の位置に置く。空なら何も補わない。"
 },
 {
  id:"erasure",name:"消去詩",group:artDirectionGroups[2],collection:"readings",example:["認識のかたち",""],
  look:"erasure",compositions:["erasure-1","erasure-2","erasure-3"],
  intent:"隠した文章の隙間に言葉を残し、行をまたぐ一文を読ませる。",
  composition:"《A Humument》の通路と《Nets》の薄い本文に着目。「段落を渡る窓」は段落の中、「欄外へ抜ける文」は行の端、「左右の見開き」は二つの版面に読み口を作る。",
  type:"明朝体やセリフ体。入力を読む順に区切り、窓の幅を語ごとに測る。副題は本文と離して添える。",
  color:"三組。生成りに墨、薄青に濃紺、暗い紙に生成りの帯。窓の中は地の色と文字の色だけにする。",
  surface:"帯の下に細かい活字を置き、墨の濃さで読める量を変える。",
  avoid:"語順の変更、主題にかかる墨、無関係な引用。"
 },
 {
  id:"perspective",name:"視点でつながる文字",group:artDirectionGroups[5],collection:"readings",example:["認識のかたち",""],
  look:"perspective",compositions:["perspective-1","perspective-2","perspective-3","perspective-4"],
  intent:"手前と奥に分けた言葉を、正面の一点でつなぐ。",
  composition:"《Réalité》の柱の列と《Eureka Carpark》の壁に着目。「折れ壁」は左右の壁と奥の面、「片側の柱列」は手前の柱、「床から壁へ」は床の折れ目で文字を分割する。「文字の遮蔽物への投影」は正面に立つ題名の影を、手前の床へ斜めに落とす。",
  type:"太い角ゴシック。同じ一行を面ごとに切り分け、正面から見たときだけ字画がつながる。",
  color:"三組。群青・赤・深緑を明暗三段に分けて壁と床に塗り、白に近い文字を浮かせる。",
  surface:"壁の向きごとに明暗を変え、奥ほど視点によるずれを大きくする。",
  avoid:"正面での字画のずれ、主題と接しない装飾。",
  input:"「視点の左右」を50に合わせると文字がつながり、離すほど面ごとにずれる。"
 },
 {
  id:"micro",name:"微細書",group:artDirectionGroups[5],collection:"readings",example:["認識のかたち",""],
  look:"micro",compositions:["micro-1","micro-2","micro-3"],
  intent:"離れると輪郭、近づくと一字ずつ読める文章になる。",
  composition:"《Rothschild Pentateuch》の細かな字の縁と《The Burrow》の折り返しに着目。「眼の輪郭」は眼と虹彩、「渦巻く気流」は中心を避ける渦、「二重の横顔」は向き合う顔の間の白場を文字列で描く。",
  type:"曲線の接線に向きを合わせ、表と裏で字が重ならない間隔を取る。",
  color:"三組。水色に濃紺、紙色に焦茶、濃紫に淡黄。中心や稜線に朱か珊瑚色を一色添える。",
  surface:"塗りつぶしを使わず、小さな文字の列だけで輪郭と陰影を描く。",
  avoid:"輪郭を代用する太線、判別できない密集。"
 },
 {
  id:"seal",name:"朱文と白文",group:artDirectionGroups[3],collection:"readings",example:["認識のかたち",""],
  look:"seal",compositions:["seal-1","seal-2","seal-3","seal-4"],
  intent:"印面の字と地を反転し、細い余白の通り方を比べる。",
  composition:"《官藩公印譜》の反転に着目。「朱白の対」は朱文と白文を並べ、「一字の入れ子」は大きな一字に残りを添え、「長方印」は細長い枠に詰める。「局所的な図地反転」は斜めの境で紙面を割り、題名の途中で朱文と白文を入れ替える。",
  type:"太い明朝の字面を印面の枠に合わせて伸縮させる。詰めても字の穴が残るように調整する。",
  color:"三組。朱・墨・赤茶のどれか一色と、温かな紙色だけで刷る。",
  surface:"外枠と文字のあいだを狭め、朱と白の面積を調整する。",
  avoid:"篆書の模倣、無関係な落款、判読を妨げる欠け。"
 },
 {
  id:"banzuke",name:"番付",group:artDirectionGroups[0],collection:"readings",example:["認識のかたち",""],
  look:"banzuke",compositions:["banzuke-1","banzuke-2","banzuke-3"],
  intent:"左右の同じ高さを同じ順位として、上段から下段へ字を細くする。",
  composition:"《儒者競》の左右の対応に着目。「東西の対」は両脇の列の高さ、「柱を挟む三段」は中央の列、「下段の密集」は下ほど増える列数で順位を見せる。",
  type:"太い明朝の縦書き。中央を最も太く広く、両脇の小さな列ほど字幅を狭める。",
  color:"三組。黄味の紙に藍、生成りに墨、濃藍に白。差し色を使わず、中央の柱を反転して目立たせる。",
  surface:"外枠と段の境を細い罫で区切る。上段は地を多く残し、下段ほど字で埋めて濃く見せる。",
  avoid:"架空の順位や実名の追加、すべての段を同じ字幅にすること。"
 },
 {
  id:"spine",name:"連作の背表紙",group:artDirectionGroups[0],collection:"readings",example:["認識のかたち",""],
  look:"spine",compositions:["spine-1","spine-2","spine-3","spine-4"],
  intent:"各巻の背をひと続きの面にし、巻をまたいで一行を読む。",
  composition:"《Penguin Drop Caps》の色の順と《Little Clothbound Classics》の横積みに着目。「横一列」は並んだ背、「平積み」は積んだ背、「抜き取った一冊」は引き出した一冊をまたいで題を読む。「背の帯」は紙片の群れを数本の帯で止め、その一本を背表紙にする。",
  type:"太い明朝を一冊に一字ずつ置く。巻ごとの厚みに合わせ、文字の位置を隣の巻と揃える。",
  color:"三組。暗い地に、背を暖色から寒色へ順に並べる。朱から青、紅から紫、黄から緑。字は背の明るさに合わせて黒か白を選ぶ。",
  surface:"本の境目と横断する文字列を同時に見せる。",
  avoid:"入力にない書名や著者名、過度な立体影。"
 },
 {
  id:"woven",name:"文字の刺繍格子",group:artDirectionGroups[1],collection:"readings",example:["認識のかたち",""],
  look:"woven",compositions:["woven-1","woven-2","woven-3","woven-4"],
  intent:"文字の内側と外側で色を受け渡し、語と模様を交互に読ませる。",
  composition:"《Ordine e disordine》の四角い文字面に着目。「四角い一節」は一節ごとの升、「連続する縦糸」は縦の列、「九枚の組」は九つの面に同じ言葉を配る。「短冊の字」は升を垂れた紙片に替え、字の中と外で色の強さを分ける。",
  type:"角ゴシックの字面を升に合わせ、列の中では読む順を保つ。",
  color:"三組。濃紺・黄土・青緑、濃紫・朱・青、深緑・桃・若草に、それぞれ淡い地色を加える。隣り合う升で字と地の色を交換する。",
  surface:"細い縫い目を残し、文字の穴も小さな色面として扱う。",
  avoid:"無関係な柄の重ね掛け、隣り合う文字の同化。",
  input:"「短冊の字」は十字（欧文は十語）までの題名で候補に入る。"
 },
 {
  id:"calendar",name:"暦の文字組み",group:artDirectionGroups[0],collection:"readings",example:["認識のかたち",""],
  look:"calendar",compositions:["calendar-1","calendar-2","calendar-3"],
  intent:"定期的に折り返す日付の列に文字を入れ、次の語を探す。",
  composition:"《Stendig Calendar》の曜日の柱と《Formosa》の独立した日付に着目。「月間」は七日ごとの折り返し、「日めくり二桁」は二つの枠、「縦長の年表」は一年分の細い列に主題を入れる。",
  type:"太い角ゴシック。数字と文字の中心を揃え、日付の升に一字ずつ入れる。",
  color:"三組。紙白に黒と朱、淡い青に濃紺と青、黒地に白と赤茶。差し色は主題が入る日だけに敷く。",
  surface:"升目の罫を引かず、数字の列と月初めの空白だけで七日の区切りを見せる。",
  avoid:"曜日と日付の食い違い、端末の今日の日付に依存した表示。",
  input:"副題に YYYY-MM を入れると、その月の暦になる。入れないときは2026年12月。"
 },
 {
  id:"light",name:"電光の列",group:artDirectionGroups[4],collection:"readings",example:["認識のかたち",""],
  look:"light",compositions:["light-1","light-2","light-3","light-4"],
  intent:"同じ言葉を少しずつ異なる時刻に流し、隣の列でも読めるようにする。",
  composition:"《Installation for Bilbao》の並行する表示板に着目。「水平帯」は横の帯、「縦の柱群」は縦の柱、「円周の折り返し」は同心の輪に同じ言葉を流す。「文字の時間の分層」は同じ題名を時刻ごとにずらして縦に重ね、文字と地の二色で組む。",
  type:"太いゴシックを小さな発光点に置き換える。一字の太さを保ち、帯ごとの送りをずらす。",
  color:"三組。暗い地に橙と青緑、青緑と珊瑚色、淡黄と薄紫。二色目は一列か一つの輪だけに使う。",
  surface:"点のない暗い余白で帯の境目を作る。明るい山が文字を読む向きにゆっくり進み、灯った点の周りににじみと、流れた跡の光の尾が残る。",
  avoid:"高速の点滅、無関係なノイズ、白飛び。",
  input:"露光を上げると、点の芯、にじみ、光の尾の順に明るくなる。帯ごとの遅れは文字と光の両方をずらす。「文字の時間の分層」には露光がない。"
 },
 {
  id:"mail",name:"メールアート",group:artDirectionGroups[3],collection:"readings",example:["認識のかたち",""],
  look:"mail",compositions:["mail-1","mail-2","mail-3"],
  intent:"固定した宛名の上に印が重なる順序で、時間の経過を見せる。",
  composition:"《I Got Up...》の定位置の反復と《Viaggi postali》の切手の列に着目。「一枚の往信」は一通のはがき、「消印の列」は同じ位置に続く印、「返信の転写」は裏返って重なる返信で組む。",
  type:"整った明朝か等幅書体の宛名と、回転する日付印の小さな字を組み分ける。",
  color:"三組。生成り・淡黄・青みの灰白の紙に濃い宛名。消印は朱か紅で、宛名と別の層に見せる。",
  surface:"掛け合わせた位置では線と文字が透ける。",
  avoid:"実在の住所、ランダムな汚れ、無関係な地名。"
 },
 {
  id:"neon",name:"ネオン管の筆跡",group:artDirectionGroups[1],collection:"readings",example:["認識のかたち",""],
  look:"neon",compositions:["neon-1","neon-2","neon-3","neon-4"],
  intent:"管がどこから点き、どこで折り返すかで、文字を書く順序を見せる。",
  composition:"《Save Me》の下線と《Rückenfigur》の字ごとの反転に着目。「二色の筆跡」は字と下線、「折り返し」は行末の管、「一字ずつの反転」は字ごとの向き、「環の看板」は題名を囲む円い管で線をつなぐ。",
  type:"選んだ書体の輪郭を生かし、字の内側に暗い空間を残す。",
  color:"三組。暗い地に青紫と赤、橙と水色、青緑と桃色。一色目を字に、二色目を戻りの管に使う。",
  surface:"明るい芯と周囲の淡い光を分ける。光の先端が文字を左から右へ走り、通った後に残光がゆっくり消える。",
  avoid:"激しい点滅、面全体を覆うにじみ、管の色が抜ける白飛び、安易な鏡文字の連続。",
  input:"露光を上げると、管の芯、近くの光、壁に届く光の順に明るくなる。点灯の長さを短くすると、先の管は消えたまま輪郭だけを残す。"
 },
 {
  id:"rebus",name:"判じ絵",group:artDirectionGroups[5],collection:"readings",example:["認識のかたち",""],
  look:"rebus",compositions:["rebus-1","rebus-2","rebus-3"],
  intent:"絵と字を順に音へ戻すと、主題が浮かぶ。",
  composition:"《江戸名所はんじもの》の絵と仮名の接続に着目。「一列の謎」は左から順に、「上下二段」は二段をつないで、「欄外の答え」は中央の絵と端の手掛かりを往復して読ませる。",
  type:"明朝体やセリフ体。絵や記号は隣の字と同じ大きさに揃え、読み仮名を小さく添える。",
  color:"三組。生成りと淡青の地に墨と朱、濃紫の地に淡黄と橙。差し色は絵の手掛かりと読み仮名に使う。",
  surface:"語の切れ目に空きを取り、読み仮名の濃度を変える。",
  avoid:"勝手な語順の変更、主題と関係のない記号、読み仮名のない絵の連続。",
  input:"絵に変わるのは「認識」「かたち」「太陽」「山」「海」や sun・rain など登録済みの語だけ。残りは入力のまま組む。"
 },
 {
  id:"tempo",name:"二つの速度で読む",group:artDirectionGroups[4],collection:"emerging",example:["いつもの場所で","朝の便り"],
  look:"tempo",compositions:["tempo-1","tempo-2","tempo-3"],
  intent:"変わらない主題の隣で、短い知らせだけを更新する。",
  composition:"《Yale School of Art Website》が常設欄と掲示を分ける点に着目。「右端の速報」は側欄、「足元の時報」は下端の帯、「余白の伝言」は題の周りで知らせを更新する。",
  type:"主題は太い明朝かセリフ体で固定する。時刻は等幅、知らせは一字ずつ切り出して組む。",
  color:"三組。紙白に墨と朱、淡青に濃紺と青、黒地に生成りと橙。差し色は更新欄に限る。",
  surface:"主題の上下に細い罫を引き、更新欄の色面と固定した面を分ける。",
  avoid:"更新に合わせて主題まで動くこと、主題に重なる知らせ。",
  input:"副題の文字を一字ずつ知らせとして流す。空なら主題の文字を使う。"
 },
 {
  id:"suspended",name:"吊られた文字",group:artDirectionGroups[4],collection:"emerging",example:["風のかたち",""],
  look:"suspended",compositions:["suspended-1","suspended-2","suspended-3"],
  intent:"吊った粒が揺れから戻る瞬間に、言葉を読ませる。",
  composition:"《Beads》の糸と《Swing Display》の結晶に着目。「ビーズの暖簾」は上辺から下げた糸、「結晶の弧」は弧を描く鎖、「二重の吊り幕」は前後二枚の幕に文字を吊る。",
  type:"太いゴシックの字画を、間隔を保った粒に置き換える。",
  color:"三組。紙白に墨・朱・青緑、深緑の地に淡緑・金・青緑、淡紫に紫紺・青紫・紅。差し色は後ろの幕や鎖の先に使う。",
  surface:"糸を薄く残し、長さに応じて振れ方を変える。",
  avoid:"支点まで流れる揺れ、粒が重なって塞がる隙間、字画が途切れるほど小さな粒。"
 },
 {
  id:"verso",name:"裏側まで組む",group:artDirectionGroups[3],collection:"emerging",example:["紙のむこう","水の記憶"],
  look:"verso",compositions:["verso-1","verso-2","verso-3"],
  intent:"表の余白に、向こう側に刷った言葉を透かす。",
  composition:"《Ourouboros Wings》の袋とじと《Picalso》の薄紙に着目。「縦の折り目」は左右、「横開き」は上下、「蛇腹の頁」は山折りと谷折りの面ごとに裏刷りの向きを返す。",
  type:"細い明朝かセリフ体。表の主題は正立させ、裏の言葉は折り目を軸に反転する。",
  color:"三組。紙白に墨と藍、生成りに焦茶と赤茶、淡緑に深緑と藍。裏刷りは紙を透かした薄さにする。",
  surface:"折り目に淡い影を付ける。紙が厚いほど裏刷りだけが薄くなる。",
  avoid:"表裏を一緒にぼかすこと、裏刷りが消えるほど厚い紙。",
  input:"副題が裏刷りになる。空なら主題を裏にも刷る。"
 },
 {
  id:"captions",name:"声の調子を読む字幕",group:artDirectionGroups[4],collection:"emerging",example:["そこにいる？","ここにいるよ。"],
  look:"captions",compositions:["captions-1","captions-2","captions-3"],
  intent:"声の持ち主を色で、発話が続く時間を線で示す。",
  composition:"《Caption with Intention》と《Drafts》の字幕の置き方に着目。「二人の応答」は左右の対話、「声の輪」は向かい合う弧、「一行の持続」は同じ位置の一行で声を見せる。",
  type:"太いゴシック。主題と副題を二人の台詞と見立て、大きさを揃えて行ごとに発話を示す。",
  color:"三組。濃紺に黄と水色、淡桃に臙脂と青、深緑に黄緑と珊瑚色。二色を二つの声に一つずつ割り当てる。",
  surface:"平らな地に文字と下線だけを置く。線の長さが発話の続く時間を示す。",
  avoid:"音声を分析したかのような波形、単語ごとの時刻表示、二つの声の同色。",
  input:"主題と副題を一定の周期で交互に読む。副題が空なら主題を二つに分ける。実際の音声は使わない。"
 },
 {
  id:"gesture",name:"身振りで組む",group:artDirectionGroups[4],collection:"emerging",example:["合図を送る",""],
  look:"gesture",compositions:["gesture-1","gesture-2","gesture-3"],
  intent:"最初の一字の身振りを、距離に応じた遅れで伝える。",
  composition:"《Orkest Phion》の指揮に着目。「最初の一字」は直線、「指揮の弧」は弧、「二列の反響」は逆向きに応える二列へ合図を送る。",
  type:"太いゴシック。先頭の一字の色と角度を変え、後ろの字が順番に応える。",
  color:"三組。珊瑚色に紫紺、紫に生成り、黄緑に墨。差し色は合図を送る一字だけに使う。",
  surface:"平らで鮮やかな地に文字だけを置き、傾きの差を見せる。",
  avoid:"すべての字が一斉に傾くこと、手話に見える手の図。",
  input:"画面を左右にドラッグすると、先頭の字が指の動きを追う。"
 },
 {
  id:"signatures",name:"一人ひとりの字形",group:artDirectionGroups[5],collection:"emerging",example:["ひとつの声","凪 × 澪"],
  look:"signatures",compositions:["signatures-1","signatures-2","signatures-3"],
  intent:"書き手ごとに違う線の癖を、一語の中に残す。",
  composition:"《Tattour》と《Common Sounds》の、一語に複数の書き手が残る点に着目。「交互の署名」は一字ずつ、「呼び交わす二行」は行ごと、「連名の見本帳」は三段で個性を比べる。",
  type:"太いゴシックを書き手ごとに違う傾きと太さに変える。同じ書き手の傾きと印は揃える。",
  color:"三組。生成りに青と赤、淡緑に赤茶と緑、濃紫に水色と桃。書き手が変わると色も替わる。",
  surface:"平らな地に文字と短い署名の線だけを置く。",
  avoid:"実在の人物の筆跡に見える署名、同じ書き手の印の不一致。",
  input:"副題に書き手の名前を「・」「&」「、」で区切って入れると、名前ごとに傾きと印が決まる。"
 },
 {
  id:"vernacular",name:"街から一字ずつ採集",group:artDirectionGroups[3],collection:"emerging",example:["まちの記憶","通りの看板"],
  look:"vernacular",compositions:["vernacular-1","vernacular-2","vernacular-3"],
  intent:"一つの通りに集まった看板の違いを一字ずつ読む。",
  composition:"《The ABCC of CACB》と《Kingston Riverside》の採集した文字に着目。「軒先の一列」は軒下の横並び、「袖看板」は通りの左右、「街の活字箱」は格子に文字板を掛ける。",
  type:"太いゴシックを一枚の看板に一字ずつ入れる。板の形は変え、字の大きさを揃える。",
  color:"三組。紙色の地に、濃緑・朱・青、墨・臙脂・緑、紺・茶・青の塗り板。無塗装の板を一枚混ぜる。",
  surface:"丸・角・二重枠の板に段差を付けながら、読む順を揃える。",
  avoid:"入力にない地名や日付、板の外へはみ出す字、汚しや錆の描き込み。",
  input:"採集した場所や日付は副題に入れる。"
 },
 {
  id:"syntax",name:"機械の記法で組む",group:artDirectionGroups[0],collection:"emerging",example:["残り時間","COUNTDOWN"],
  look:"syntax",compositions:["syntax-1","syntax-2","syntax-3","syntax-4"],
  intent:"括弧の間隔で残り時間を見積もれるようにする。",
  composition:"《SHAPESHIFT Festival》の格子と《OpenAI DevDay 2025》の時計に着目。「縮む角括弧」は数字の両側、「桁の分解」は分・秒・小数ごと、「残量の格子」は点灯した升の数で残り時間を示す。「文字列の区間木」は題名を半分ずつに割って枝の先へ下ろし、文字と地の二色で組む。",
  type:"太い等幅書体。数字の位置を固定し、その外側で括弧を動かす。",
  color:"三組。深緑の地に黄緑、淡青に濃紺と青、焦茶に生成りと橙。濃く灯した升を残量、薄い升を経過分にする。",
  surface:"平らな地に数字・括弧・細い線だけを置く。",
  avoid:"動く括弧に押し潰された数字、桁が変わるたびにずれる数字。",
  input:"残り時間は再生時刻から計算し、終わると最初に戻る。「文字列の区間木」は時刻を示さない。二字以上の題名で候補に入る。"
 },
 {
  id:"toolpath",name:"道具の通り道で描く",group:artDirectionGroups[3],collection:"emerging",example:["線を彫る",""],
  look:"toolpath",compositions:["toolpath-1","toolpath-2","toolpath-3","toolpath-4"],
  intent:"刃先や糸がどこを通ったか、線からたどれるようにする。",
  composition:"《Milling》の平行な切削と《Radical Textiles》の折り返しに着目。「平行な切削」は字画の芯、「横糸の折り返し」は左右の往復、「試し彫り」は一度目と重ね彫りの比較で道筋を見せる。「文字の削り出しの工程」は彫り終えた字と、工具跡だけの字を一行に並べ、文字と地の二色で組む。",
  type:"太いゴシックの字画に、細い経路を通す。",
  color:"三組。濃い青緑に生成り、生成りに紺、紺に白。差し色は折り返しの点や一度目の線に使う。",
  surface:"刃先の丸みを線の端に残し、隣り合う線の隙間から地を見せる。",
  avoid:"隙間が埋まって塗り面に見える線、加工図に見える寸法の付記。",
  input:"「文字の削り出しの工程」は二字以上の題名で候補に入る。"
 },
 {
  id:"duplex",name:"改行を保ったまま濃淡を動かす",group:artDirectionGroups[4],collection:"emerging",example:["言葉の間を光が渡る。",""],
  look:"duplex",compositions:["duplex-1","duplex-2","duplex-3"],
  intent:"句読点と改行の位置を動かさずに、段落に明暗を走らせる。",
  composition:"《Pezzi》と《Marjoree》が太さを変えても送り幅を保つ点に着目。「斜めに渡る影」は斜め、「同心の波」は中心から外、「折り返す強調」は行末で向きを変えて波を送る。",
  type:"ゴシック。字を置く位置を先に決め、細字から太字まで見かけの太さだけを変える。",
  color:"三組。紙白に墨、濃紫に生成り、淡い肌色に紺。差し色を使わず、文字と地の中間の濃さで波を作る。",
  surface:"平らな地に段落だけを置き、波の幅が変わっても基線を保つ。",
  avoid:"太さが変わるたびにずれる改行、波が見えないほど小さい濃淡の差。"
 },
 {
  id:"coalesce",name:"字になる途中を見せる",group:artDirectionGroups[5],collection:"emerging",example:["生まれる文字",""],
  look:"coalesce",compositions:["coalesce-1","coalesce-2","coalesce-3"],
  intent:"集まり始めた粒を、いつ文字として読めるか試す。",
  composition:"《cosmo-typesetting automaton》の粒と《Symbol Proliferation》の反復に着目。「粒から線へ」は全体を同時に、「左右の出会い」は一字を両側から、「語の連鎖」は左の字から順に結ぶ。",
  type:"太いゴシックの字形を着地点にする。",
  color:"三組。生成りに墨・朱・青、濃紺に淡青・青緑・橙、淡桃に紫紺・臙脂・青紫。差し色は散った粒と結び目に使う。",
  surface:"粒と、粒をつなぐ短い線だけで字を作る。散った粒は字の周囲に残す。",
  avoid:"完成しきって粒の残らない字、どこにも読める字のない散らばり。"
 },
 {
  id:"lenticular",name:"読む位置を選ぶ文字",group:artDirectionGroups[5],collection:"emerging",example:["こちらから","むこうへ"],
  look:"lenticular",compositions:["lenticular-1","lenticular-2","lenticular-3"],
  intent:"同じ面から、見る位置に応じて二つの言葉を届ける。",
  composition:"《傾》と《Sasu 28》の、見る角度で変わる面に着目。「縦のひだ」は細い縦の面、「針の先端」は点と線、「両側の見本」は上下に並べた二語で見え方を比べる。",
  type:"太いゴシック。左から見る主題と右から見る副題を、同じ位置と幅に重ねる。",
  color:"三組。濃紺に淡青と橙、灰白に紺と朱、葡萄色に生成りと桃。二つの言葉に一色ずつ割り当てる。",
  surface:"地に細いひだや点列を通す。正面に近づくほど字がほどけて点になる。",
  avoid:"二つの言葉が同時に重なって濁ること、読めない正面で止まる初期位置。",
  input:"「縦のひだ」と「針の先端」は、左右へドラッグするか左右キーで動かす。左で主題、右で副題が読める。副題が空なら同じ語を使う。"
 },
 {
  id:"aspect",name:"和文の正方形をほどく",group:artDirectionGroups[0],collection:"conditions",example:["認識のかたち","字の余白"],
  look:"aspect",compositions:["aspect-1","aspect-2","aspect-3"],
  intent:"背の縦組みと帯の横組みで、一字の幅と高さを反対向きに変える。",
  composition:"《百千鳥》と『書評飛行』の字幅の変化に着目。「背と表紙と帯」は本の三つの面、「三つの字幅」は縦長・標準・横長、「伸び縮みする升」は隣り合う升の比率を反対向きに変える。",
  type:"角ゴシックを縦長から横長まで変形する。線の太さを別に補正して、字の内側の白を守る。",
  color:"三組。生成りに紺と朱、濃緑に淡緑と黄、淡桃に葡萄色と紅。差し色は帯や基準の行など、比べる相手の側に置く。",
  surface:"平らな色面を隙間なく突き合わせ、字幅の違いを面の幅で見せる。",
  avoid:"一つの方向に縮め続けて閉じた、かなの輪。",
  input:"字形の補正は画面上の近似で、百千鳥の書体データは使っていない。"
 },
 {
  id:"phototone",name:"写真が一画の太さを決める",group:artDirectionGroups[5],collection:"conditions",example:["光と影","LIGHT / SHADE"],
  look:"phototone",compositions:["phototone-1","phototone-2","phototone-3"],
  intent:"写真を横切る一画の中で、明るさに応じて点径と線幅を変える。",
  composition:"《A Type of Image》の一画の細部と《Photomaton》の肖像に着目。「明暗を拾う網点」は点の大きさ、「影を刻む平行線」は線の太さ、「二色の露光」は明部と暗部の色で写真を移す。",
  type:"極太のゴシック。太い画線の中に、写真の明部と暗部を一緒に収める。",
  color:"三組。生成りに墨、紺に淡緑、桃に濃紫。明部に地色を残し、二色で刷る構図だけ差し色を二つ使う。",
  surface:"網点か平行線だけで濃度を作る。網の目は字画の幅より細かくする。",
  avoid:"明暗の変化が見えない均一な網、字画の輪郭を崩す粗い網。",
  input:"「写真を選ぶ」で手元の画像を使える。画像はこのタブの中だけで使い、共有URLには入らない。未選択なら明暗を生成する。"
 },
 {
  id:"coverage",name:"塗る面積から字を逆算する",group:artDirectionGroups[3],collection:"conditions",example:["余白","INK"],
  look:"coverage",compositions:["coverage-1","coverage-2","coverage-3"],
  intent:"字の内側を削るか外側を広げるかを、先に決めた塗り率から逆算する。",
  composition:"《Sans Waste》の字の内側と《Chillboards》の屋根の全面という、分母の違いに着目。「波形の溝」は字の中を削り、「文字で覆う屋根」は外へ広げ、「二つの分母」は同じ割合を並べる。",
  type:"極太のゴシック。削っても広げても字の穴が残る太さを使う。",
  color:"三組。淡い灰緑に深緑と朱、紺に生成りと珊瑚色、黄に焦茶と臙脂。差し色は塗り率の目盛りにだけ使う。",
  surface:"字の塗りと地の二値だけで面積を見せ、中間の濃さを使わない。",
  avoid:"分母を示さない割合の表示、塗り率と合わない目盛り。",
  input:"塗り率は画面上の面積で計算する。実物のインク量や反射率の測定には使えない。"
 },
 {
  id:"inlay",name:"一画の中に、もう一本の線を引く",group:artDirectionGroups[5],collection:"conditions",example:["&","INSIDE"],
  look:"inlay",compositions:["inlay-1","inlay-2","inlay-3"],
  intent:"字の骨格を保ちながら、画線の内部で別の線を巻き、面を折る。",
  composition:"Underware の《Herby》と《Flux》の画線の内側に着目。「画線の中の螺旋」は巻く線、「折れた画線」は小さな三角の面、「三つの巻き方」は輪の数の違いで内側を組む。",
  type:"極太の書体で、一字か短い語を大きく置く。字の輪郭と内側の線を別々に見せる。",
  color:"三組。濃紺に淡黄・朱・水色、生成りに紺・赤茶・青緑、濃紫に淡緑・黄・桃。差し色は画線の内側にだけ使う。",
  surface:"字の輪郭で内側の線と面を切り、外の地を平らに保つ。",
  avoid:"画線の外まで続く模様、輪郭が読めなくなる内側の線。"
 },
 {
  id:"signal",name:"音や脈を、固有の字形にする",group:artDirectionGroups[4],collection:"conditions",example:["響","PULSE STUDIES"],
  look:"signal",compositions:["signal-1","signal-2","signal-3","signal-4","signal-5"],
  intent:"速さや強弱の異なる信号を、字幅・傾き・太さの違いに置き換える。",
  composition:"《Rejenerated》と《Types per Minute》の、入力が字形を変える点に着目。「三つの波形」は一列、「脈の輪」は円、「時差の活字」は時間をずらした七段で信号と字を対応させる。「文字の波形包絡」は信号の山が通る字だけを濃くし、文字と地の二色で組む。「稜線の字」は重ねた水平線を、字のある所だけ盛り上げる。",
  type:"太いゴシック。同じ語を、信号の速さや強弱に応じて幅・傾き・太さだけ変える。",
  color:"三組。濃紫に淡黄・桃・青紫、淡黄緑に深緑・臙脂・青、深緑に淡緑・橙・水色。波形と対応する字を同じ色にする。",
  surface:"平らな地に字と細い波形だけを置き、現在の位置を点で示す。",
  avoid:"対応する波形のない揺れ、平らで強弱の読めない波形。",
  input:"三つの模擬信号で動く。マイクや身体のセンサーは使わない。「文字の波形包絡」は再生時刻で動く。二字以上の題名で候補に入る。「稜線の字」の起伏は音の記録ではなく、曲の進みだけを示す。八字（欧文は八語）までの題名で候補に入る。"
 },
 {
  id:"decline",name:"失われる量を、字の残り方で示す",group:artDirectionGroups[4],collection:"conditions",example:["氷","移ろう輪郭"],
  look:"decline",compositions:["decline-1","decline-2","decline-3"],
  intent:"同じ輪郭から段階ごとに粒を減らし、残量を読める部分の違いとして示す。",
  composition:"《Zael》の段階と《The Climate Crisis Font》の比較に着目。「残量の標本」は四段階の標本、「後退する境界」は元の輪郭と現在の境界、「欠けていく地層」は六段の層で残りを見せる。",
  type:"太いゴシック。元の形と見比べられるように、同じ言葉を同じ位置や幅で反復する。",
  color:"三組。濃紺に淡青と水色、淡い青灰に紺と青緑、葡萄色に淡桃と橙。差し色は最終段か境界だけに置く。",
  surface:"字を粒に分け、欠けた部分に地色を通す。「後退する境界」では元の輪郭を薄く残す。",
  avoid:"減ったことが分からない段階、どの段階も読めないほどの欠け。",
  input:"数値は作例のための模擬値で、統計や視覚の症状を再現したものではない。"
 },
 {
  id:"exposure",name:"光に当たった履歴を残す",group:artDirectionGroups[3],collection:"conditions",example:["記憶","陽のあたる場所"],
  look:"exposure",compositions:["exposure-1","exposure-2","exposure-3"],
  intent:"同じ文字に二度光を当て、途中で覆いを動かした跡を残す。",
  composition:"《HEATWAVE》の折り返しと《Certified by the Sun》の看板に着目。「ずらした帯」は紙帯、「窓枠の影」は窓枠、「丸い日陰」は円の覆いを、一度目と二度目の間で動かす。",
  type:"太いゴシックを大きく置き、覆いの境界が複数の字の途中を通るように組む。",
  color:"三組。生成りに赤茶と朱、淡桃に紺と赤紫、黄土に深緑。光が当たった回数だけ紙と印刷面を薄くする。",
  surface:"二度とも覆われた所、一度だけ当たった所、二度当たった所の三段の濃さを残す。",
  avoid:"一律の退色、覆いの境界のぼかし、紙全体の汚し。"
 },
 {
  id:"footnote",name:"脚注が本文を追い越す",group:artDirectionGroups[2],collection:"conditions",example:["海まで歩いた","潮が満ちるまで"],
  look:"footnote",compositions:["footnote-1","footnote-2","footnote-3","footnote-4"],
  intent:"注の出発点を本文の一字に残し、注そのものに一頁分の面積を与える。",
  composition:"《Footnote》の一行への応答と《Size Matters》の大きな脚注に着目。「一字からの引き出し」は引き出し線、「向かいのページ」は見開き、「欄外の折り返し」は上の大きな欄で注へ渡す。「文字の注釈残響」は本文の一字を濃くして同じ字を小さく三度上へ送り、文字と地の二色で組む。",
  type:"太い明朝。主題を小さな本文、副題を大きな注として組む。",
  color:"三組。紙白に墨と朱、生成りに濃紺と青、濃紫に生成りと珊瑚色。本文の参照位置と注番号を同じ差し色で結ぶ。",
  surface:"平らな面を本文と注に分け、注に一頁分の面積を与える。",
  avoid:"どの字から始まったか分からない注、本文と同じ大きさの注。",
  input:"副題が注になる。空なら、選んだ一字を拡大する。「文字の注釈残響」では副題を下に小さく添える。二字以上の題名で候補に入る。"
 },
 {
  id:"binding",name:"背を開くと、目次になる",group:artDirectionGroups[0],collection:"conditions",example:["窓・波・夜・灯","光の目次"],
  look:"binding",compositions:["binding-1","binding-2","binding-3","binding-4"],
  intent:"一冊の背を索引にして、選んだ語を隣の見開きで読む。",
  composition:"《Anthology for Listening Vol. II》の背の内側と《Everything Is a Projection》の背の外側に着目。「背に挟んだ栞」は左の背、「二つの扉」は中央の背、「天綴じの索引」は上辺の目次から見開きを開く。「文字の折込ページ」は右端の頁を折り込んで題名の終わりを折り目の先へ送り、文字と地の二色で組む。",
  type:"太い明朝。目次の項目は小さく揃え、選んだ項目だけを頁いっぱいに組む。",
  color:"三組。生成りに深緑と朱、深緑に生成りと黄、淡紫に濃紫と臙脂。選んだ項目と開いた頁を同じ差し色でつなぐ。",
  surface:"綴じ目に淡い影を置き、背と頁の境を示す。",
  avoid:"見開きを切り替えると隠れる目次、選んだ項目と違う頁の色。",
  input:"主題を「・」で区切ると目次になる。区切りがなければ一字が一項目になる。目次の並ぶ向きにドラッグするか、矢印キーで選ぶ。「文字の折込ページ」は目次を作らず、題名を一行で組む。"
 },
 {
  id:"emboss",name:"点字と活字を一枚に組む",group:artDirectionGroups[3],collection:"conditions",example:["ひかり","hikari"],
  look:"emboss",compositions:["emboss-1","emboss-2","emboss-3"],
  intent:"点の位置を保ち、盛り上がる面とその下の活字の関係を比べる。",
  composition:"《点字フォント》と《The Unsceen》の、点と活字の位置の関係に着目。「浮き上がる版」は字の上の透明な版、「縦の照合」は字の隣の点、「打刻の見本」は一字ごとの見本で対照する。",
  type:"太いゴシック。一字に六点の一升を対応させ、字と点を同じ順に並べる。",
  color:"三組。淡青に紺と青緑、濃紺に生成りと青緑、淡紫に濃紫と赤紫。盛り上がった点にだけ差し色を使う。",
  surface:"光と影の対で点の盛り上がりを見せ、打たない位置は小さな印で残す。",
  avoid:"小さくて数えられない点、未対応の文字にあてた架空の点字。",
  input:"かな・英字に対応し、未対応の字は×で示す。漢字の主題は、副題にかなで読みを入れると読みで対照する。点訳や触読性の検証には使えない。"
 },
 {
  id:"ligature",name:"二つの語形を一字に編む",group:artDirectionGroups[5],collection:"conditions",example:["lecteur","lectrice"],
  look:"ligature",compositions:["ligature-1","ligature-2","ligature-3"],
  intent:"二つの綴りを比べ、異なる部分だけを同じ字面の中で分岐させる。",
  composition:"《LEADER PRIDE 2》と《Multi-Gender Hebrew》の、二つの語形が一つの字面に入る点に着目。「綴りの分かれ道」は上下の枝、「縞で編む合字」は縦の縞、「合流する三行」は中央の行で違いを見せる。",
  type:"太い明朝かセリフ体。共通する語頭や語尾を一度だけ組み、違う部分だけを分ける。",
  color:"三組。淡い肌色に赤紫と青、濃紫に桃と水色、淡緑に赤茶と緑。違う部分に二色、共通部分に文字色を使う。",
  surface:"平らな地に文字と細い分岐線だけを置く。",
  avoid:"元の二つの綴りが読み取れない重なり、共通部分の色分け。",
  input:"主題と副題に二つの綴りを入れる。違う部分を重ねて見せるもので、文法に沿った語形は作らない。"
 },
 {
  id:"rephrase",name:"書体が言葉を言い換える",group:artDirectionGroups[5],collection:"conditions",example:["ぜったい、晴れる","ぜったい→たぶん"],
  look:"rephrase",compositions:["rephrase-1","rephrase-2","rephrase-3"],
  intent:"原文を残したまま、指定した一語だけを別の語や記号に置き換えて読ませる。",
  composition:"《NotWithMyType》の星印と《The Polite Type》の置き換えに着目。「言い換えの境界」は左からの幕、「星印の扉」は開く星印、「校正の行間」は行ごとの差で原文と表示を往復する。",
  type:"太いゴシック。原文と置き換えた文を同じ大きさと位置に組み、別の場所に原文を残す。",
  color:"三組。生成りに墨と朱、濃紺に生成りと橙、黄緑に黒と臙脂。置き換えた部分だけを差し色の面に載せる。",
  surface:"平らな色面の縁を、原文と置き換えの境界にする。",
  avoid:"原文がどこにも残らない画面、置き換えた箇所が分からない同色の表示。",
  input:"副題に「原語→置換語」と書く。一語だけなら主題全体と入れ替える。空なら先頭の一字を星印にする。入力した文は変わらない。"
 }
];
// Retired directions still open old shared URLs but never appear in the picker
// or in random playback. They draw from loose pools instead of compositions.
// id, name, description, group, effects, layouts, typography, backgrounds,
// look whose fonts they borrow, ink/ground pairs, weight and size range,
// slider range and density cap
const retiredArtDirections=[
 ["editorial","Editorial","活字の主従と洗練された誌面",0,"1285 1285 1285 1285 82 83","editorial-asym editorial-stack editorial-reading editorial-spread","optical-spacing keyword-emphasis word-spaces original","plain grain local-plane","cinematic","26231f/f6f1e6 4b3140/f8f0e9 18344a/eff4f6","400 800 72 115","20 65 15"],
 ["vaporwave","Vaporwave","人工色とデジタル的郷愁",1,"1285 1285 1285 1285 20 73 49","editorial-overlay editorial-depth grid diagonal offset","wide stretch optical-spacing original","scanlines perspective light-band horizon","bauhaus","ffd1e4/3d246b 91ebf5/27345d 9cf5e9/443053","400 800 75 120","35 80 35"],
 ["neo-pop","Neo Pop","明快な記号と現代的な色面",1,"1285 1285 1285 1285 32 62 34","editorial-scale editorial-dual-scale editorial-fullbleed editorial-block","compact-ink tight initial","plain split asymmetric local-plane","dada","181818/b8f542 f8f1ce/1e67df 262329/ff8bc8","800 900 95 140","35 78 29"],
 ["minimalism","Minimalism","要素を削ぎ落とした明快さ",2,"1285 1285 1285 1285 47","original editorial-margin editorial-upper editorial-baseline","original refined-air optical-spacing","plain plain plain local-plane","swiss","141414/f6f6f2 f0f0eb/181818 333333/eeeeea","300 600 45 85","10 45 8"],
 ["quiet-luxury","Quiet Luxury","低彩度・活字・繊細な質感",2,"1285 1285 1285 1285 47","editorial-margin editorial-center-stack editorial-upper original","refined-air wide optical-spacing","plain grain fiber vignette","cinematic","5d5144/eee5d5 ddcfba/34322f 43463f/e6e4d8","300 500 48 87","15 45 12"],
 ["monastic","Monastic","静謐・孤立・厳かな余白",2,"1285 1285 1285 1285 31","editorial-margin editorial-center-stack original editorial-upper","wide original refined-air","plain spot vignette","cinematic","d6cbb5/24241f 3e4039/eae6da ddd9ce/33352e","300 500 44 78","10 42 12"],
 ["nordic","Nordic","自然な均衡・明るい紙面",2,"1285 1285 1285 1285 83","editorial-grid editorial-margin editorial-stack editorial-asym","optical-spacing refined-air word-spaces","plain fiber local-plane grain","swiss","35544a/eaf0e7 374452/eaf0f1 66564b/f6eee2","400 700 64 96","20 55 13"],
 ["collage","Collage","断片・切断・異質な文字群",3,"1285 1285 1285 1285 229 34 26","editorial-islands editorial-overlay editorial-asym split","scale-junction rhythm keyword-weight","asymmetric triptych paper-wear misregister","cinematic","1d252c/eaddbe f5e7d2/9d3f37 283753/deb69b","500 900 85 128","32 78 35"],
 ["archive","Archive","記録・古紙・時間の蓄積",3,"1285 1285 1285 1285 16 65","editorial-marginalia editorial-grid editorial-stack editorial-spread","original word-spaces optical-spacing","paper-wear time-aging fiber stain","cinematic","4d3b2c/eee0c1 4b5052/ddd8c8 58443c/e5d3b5","400 700 60 98","20 65 24"],
 ["kinetic","Kinetic","文字の運動を主題に",4,"13 13 13 14 15 47 197","editorial-arc diagonal sine editorial-oblique-cross","wave rhythm ascending","light-band rings plain","swiss","f0ede6/272c31 f4d7a6/1d3c3b b1e2e2/263b5b","500 800 82 118","40 80 24"],
 ["musical","Musical","リズム・波動・音響の可視化",4,"13 13 14 43 15 47 199","editorial-echo sine circle editorial-arc","rhythm wave alternating","rings ripples light-band optic-diffraction","organic","ffd7b2/392e52 92e6c9/183c44 f4c0db/3c2847","500 800 78 118","35 79 32"],
 ["temporal","Temporal","記憶・消失・残響の時間差",4,"1285 1285 1285 1285 15 79 262","editorial-echo editorial-islands editorial-depth editorial-overlay","wide descending original","time-exposure time-memory time-section echo","cinematic","dfd2ba/303132 e6c4ae/442e32 c2d6d9/2a3e43","400 700 68 105","25 70 29"],
 ["generative","Generative","生成規則・多尺度・反復",5,"1285 1285 1285 1285 18 46 231","grid editorial-grid circle editorial-spiral","original alternating word-density","org-voronoi org-division info-network grid","concrete-poetry","d1e6d6/1d3834 eedba2/292b3b 3b5263/e5eeed","400 800 70 112","32 78 35"],
 ["surrealism","Surrealism","尺度・遠近・文脈の非連続",5,"1285 1285 1285 1285 71 85 86","editorial-depth editorial-scale editorial-diagonal-void editorial-overlay","scale-junction ascending original","horizon perspective distant oblique","cinematic","ead6b8/283f4b 705439/e6d8a9 f1d6bd/493747","400 800 65 118","23 72 25"],
 ["deconstructivism","Deconstructivism","境界・解体・構造の再接続",5,"1285 1285 1285 1285 106 229 26","editorial-oblique-cross editorial-section editorial-islands diagonal","stair asymmetric-space scale-junction","diagonal figure-hollow info-axes split","dada","e4ddd0/343137 242528/d4c8b3 ecd8a7/3c5252","600 900 83 125","35 78 30"]
].map(([id,name,description,group,effects,layouts,typography,backgrounds,look,pairs,range,params])=>{
 const split=s=>s.split(' '),nums=s=>split(s).map(Number),[min,max,maxBg]=nums(params);
 return {id,name,description,group:artDirectionGroups[group],effects:nums(effects),layouts:split(layouts),
  typography:split(typography),backgrounds:split(backgrounds),look,
  palettes:split(pairs).map(p=>p.split('/').map(c=>'#'+c)),range:nums(range),params:[min,max],maxBg};
});
