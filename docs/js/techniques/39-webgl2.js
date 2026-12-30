// WebGL2 Lab: selected mask, optical and bounded history operations.
// Registry is usable without a DOM; the GPU is allocated only on first draw.
(()=>{
const specs=[
 ['字形の二重閾値輪郭','画素・字形処理','近傍勾配の二つのしきい値で輪郭の濃淡を選択する。','下限','上限'],
 ['字形の非線形鮮鋭化','画素・字形処理','近傍平均との差を非線形に増幅し、字形の細部を強調する。','半径','強度'],
 ['字形の中央値平滑化','画素・字形処理','3×3近傍の中央値で字形の局所的な凹凸を整理する。','間隔','混合率'],
 ['字形の高周波成分抽出','画素・字形処理','字形の近傍平均との差から細かな構造だけを抽出する。','周波数帯','増幅率'],
 ['字形の交互再標本化','画素・字形処理','交互セルごとにサンプリング座標をずらす。','セル密度','変位量'],
 ['字形の周期的欠損','画素・字形処理','周期的な二次元マスクによって文字の内部を開閉する。','周期','開口率'],
 ['字形の局所ジッタ','画素・字形処理','セル別の疑似乱数で字形の標本位置をずらす。','セル寸法','乱れ'],
 ['字形の局所色差輪郭','画素・字形処理','方向の異なるマスク勾配を色成分に分配する。','色差距離','増幅率'],
 ['文字の集光模様','光学・物質表現','重なる屈折波の集光模様を字形内に描く。','波密度','鋭さ'],
 ['文字の異方性反射','光学・物質表現','方向ごとに異なる鏡面反射幅を字形に与える。','方向比','鋭さ'],
 ['文字の散乱透過','光学・物質表現','複数方向の乱れたサンプルで半透明の散乱像をつくる。','散乱密度','散乱距離'],
 ['文字の透過色影','光学・物質表現','位置の異なる色付き字形を減法的に積層する。','積層数','吸収量'],
 ['文字の微小鏡面反射','光学・物質表現','微小面の反射方向をランダムに変え、光点を生む。','粒度','反射指数'],
 ['文字の斑状照明','光学・物質表現','斑状の遮蔽と距離減衰を持つ照明を字形に当てる。','遮蔽密度','光源範囲'],
 ['文字の環境光遮蔽','光学・物質表現','字形の近接領域を近似的に暗くする。','近接距離','遮蔽強度'],
 ['文字のノイズ発光輪郭','光学・物質表現','輪郭勾配に時間変化するノイズをかけて発光させる。','輪郭幅','ノイズ密度'],
 ['文字の閾値記憶','時間・履歴処理','強度がしきい値を超えた過去の像だけを残す。','保持率','閾値'],
 ['文字の分光記憶','時間・履歴処理','RGB成分ごとに異なる減衰で過去の像を分離する。','保持率','色別減衰差'],
 ['文字の異方性記憶','時間・履歴処理','横方向と縦方向で異なる履歴の拡散を行う。','拡散距離','方向比'],
 ['文字の減算残響','時間・履歴処理','新旧の像の重複部分を減算して残響をつくる。','保持率','減算量'],
 ['文字の非線形減衰','時間・履歴処理','履歴の濃度に応じて非線形な減衰を行う。','保持率','減衰指数'],
 ['文字の記憶分岐','時間・履歴処理','過去像を異なる尺度に分岐させる。','尺度差','保持率'],
 ['文字の位置依存時間','時間・履歴処理','位置ごとに異なる時刻の字形を重ねる。','時間勾配','変位幅'],
 ['文字の履歴エッジ保存','時間・履歴処理','局所の色差を重みとし輪郭を保存しながら履歴を拡散する。','拡散距離','エッジ保存']
];
// Each row names the original WebGL2 Lab operator or primitive (not a parameter preset).
const extraSpecs=[
 ['文字の円筒周期接続','座標・境界処理','左右端が接続する座標で字形を循環させる。','周方向倍率','移動速度','円筒周期境界'],
 ['文字の円環周期再標本化','座標・境界処理','角度と半径を独立した周期座標として字形を読み出す。','環の反復','角度倍率','円環の周期再標本化'],
 ['文字の菱形折返し格子','座標・境界処理','斜交格子上で隣接セルを反転して連続的な字形タイルをつくる。','格子密度','斜交角','菱形折返し格子'],
 ['文字の双極座標再配置','座標・境界処理','二焦点までの距離比と角度差を標本位置に変える。','焦点間隔','写像混合','双極座標変換'],
 ['文字の二焦点距離和差','座標・境界処理','二焦点への距離の和と差を直交座標として字形に対応づける。','焦点間隔','変換量','二焦点の距離差写像'],
 ['文字の非等方レンズ圧縮','座標・境界処理','楕円距離に依存する局所倍率で文字を非一様に圧縮する。','方向比','圧縮強度','非等方レンズ圧縮'],
 ['文字の円弧帯くり抜き','座標・境界処理','動く円弧帯に含まれる字形だけを残す。','帯の間隔','帯幅','円弧帯のくり抜き'],
 ['文字の斜め境界ゲート','座標・境界処理','斜めに移動する周期領域の境界で字形を選別する。','ゲート密度','開口率','斜め帯の境界ゲート'],
 ['文字の極座標縞変調','周波数・信号表現','半径波と角度波の積を文字の明度に変換する。','角度波数','半径波数','極座標の縞変調'],
 ['文字の振幅変調窓','周波数・信号表現','搬送波と低周波の包絡の積を字形内で可視化する。','搬送波数','包絡波数','場の振幅変調窓'],
 ['文字の輝度位相変調','周波数・信号表現','局所的な字形密度で搬送波の位相を変える。','波数','位相偏移','輝度搬送波の位相変調'],
 ['文字の輝度色相搬送','周波数・信号表現','字形の局所平均の明度を周期色の位相に割り当てる。','色相周波数','位相強度','色相搬送の明度制御'],
 ['文字の分光周期透過','周波数・信号表現','波長ごとに異なる周期透過率で字形を彩る。','透過周期','位相差','分光の周期透過率'],
 ['文字の位相・群速度','周波数・信号表現','二つの近接波数による移動縞と包絡の速度差を表す。','波数','波数差','位相速度と群速度風'],
 ['文字の矩形波源干渉','周波数・信号表現','複数の矩形配置の波源からの距離波を字形内で重ねる。','波源間隔','波数','矩形の波源列'],
 ['文字の干渉節点網','周波数・信号表現','二方向の波の相殺点を交差する節線として字形に刻む。','節線密度','交差角','干渉の節点網'],
 ['字形の斜めブラー','画素・字形処理','斜め方向だけのサンプル平均で字形を伸ばす。','距離','方向','斜めマスク平均'],
 ['字形の符号付き方向微分','画素・字形処理','指定方向の明度差の符号によって輪郭の両面を分ける。','サンプル距離','方向','字形の方向微分'],
 ['字形の内側細線抽出','画素・字形処理','中心値と近傍最小値の差で字形の内縁を選ぶ。','近傍幅','抽出強度','字形の局所細線抽出'],
 ['字形の対角形態勾配','画素・字形処理','斜めの最大値と最小値の差から方向性を持つ輪郭を得る。','近傍幅','方向','字形の斜め膨張・字形の対角収縮'],
 ['字形のエッジ保存平滑化','画素・字形処理','近傍明度差を重みに用いて境界を保ちながら平滑化する。','近傍幅','境界保持','先行のエッジ保存平均'],
 ['字形の確率的濃淡間引き','画素・字形処理','局所濃度と疑似乱数によって標本の生存確率を変える。','粒度','残存率','確率的な濃淡間引き'],
 ['字形の確率的階調量子化','画素・字形処理','量子化の境界を乱数で分散し、階調を粒子状に残す。','階調数','乱れ幅','色階調の乱数量子化'],
 ['字形の斜交格子標本化','画素・字形処理','直交しない格子で字形を離散標本に再構成する。','標本密度','斜交量','先行の斜交格子標本化'],
 ['文字の領域別解像度','多尺度・レイヤー','左から右へ非線形にサンプリング解像度を変える。','解像度範囲','変化曲線','領域別解像度'],
 ['文字の離散尺度帯','多尺度・レイヤー','同心帯ごとに離散した倍率で字形を読み出す。','帯の数','倍率差','離散的な尺度帯'],
 ['文字の局所尺度切替','多尺度・レイヤー','セルごとに粗い・細かい標本尺度を切り替える。','セル密度','縮尺差','フラクタル尺度の局所切替'],
 ['文字の方位依存解像度','多尺度・レイヤー','角度ごとに周期的なサンプリング解像度を割り当てる。','角度分割','解像度差','方位依存の解像度'],
 ['文字の中央周辺倍率差','多尺度・レイヤー','視野中央を拡大し周辺を圧縮する連続的な倍率場。','中心範囲','倍率差','中央と周辺の可変視野'],
 ['文字の粗粒・細粒二層','多尺度・レイヤー','異なる空間尺度のノイズを同じ字形内に重ねる。','粗粒尺度','細粒比','細粒と粗粒の色層'],
 ['文字の暖冷色二層','多尺度・レイヤー','暖色と冷色の透過層を空間位置で切り替える。','層密度','色温度差','二重色温度レイヤー'],
 ['文字の局所十字多重露光','多尺度・レイヤー','直交方向へずらした像を局所濃度に応じて加重平均する。','露光距離','露光配分','局所の十字多重露光']
];
const thirdSpecs=[
 ['文字の双方向流線写像','流動・座標場','左右で反対向きの流線に沿って字形の標本位置を運ぶ。','流れの波数','流速','双方向の流線座標'],
 ['文字の異方性揺動場','流動・座標場','横方向と縦方向で異なる強度の揺動を重ねる。','異方比','変位量','異方性揺動場'],
 ['文字のカールノイズ移流','流動・座標場','ノイズ勾配を直交方向に回した流れで字形を運ぶ。','場の密度','移流量','カール風渦座標'],
 ['文字の環状剪断流','流動・座標場','中心からの距離によって角速度が異なる環状流で字形を曲げる。','剪断範囲','回転差','環状の剪断流'],
 ['文字の二領域横移流','流動・座標場','二つの領域を境界に沿って逆方向へ輸送する。','境界位置','流速','二領域横方向移流'],
 ['文字のノイズ方向搬送','流動・座標場','低周波ノイズが決める局所方向にサンプリング位置をずらす。','場の密度','搬送距離','ノイズの局所方向搬送'],
 ['文字の波面追従変位','流動・座標場','移動波面の法線方向に字形を変位させる。','波面間隔','変位量','波面に沿う方向変位'],
 ['文字の二重渦流','流動・座標場','二つの回転中心から生じる渦変位を合成する。','渦の間隔','渦強度','二重の渦流変位'],
 ['文字の剪断層速度勾配','流動・座標場','境界層の速度が連続する剪断場で字形を変形する。','層の厚さ','速度差','せん断層の速度勾配風'],
 ['文字の時間差横断ドリフト','流動・座標場','高さごとの時刻差を横方向の漂移に変換する。','時間差','漂移距離','時間差の横断ドリフト'],
 ['文字の色軸回転','色調・信号変換','輝度を保つ対立色平面上で色成分を回転する。','回転角','初期彩度','色軸回転'],
 ['文字の輝度保持彩度波','色調・信号変換','明度を維持しつつ位置で彩度を変調する。','周期','彩度振幅','輝度保持の彩度波'],
 ['文字の対数トーン圧縮','色調・信号変換','局所明度の広い階調を対数曲線で圧縮する。','測定範囲','圧縮係数','対数トーン圧縮'],
 ['文字の明暗別色偏移','色調・信号変換','局所明度によって暖色・寒色の分岐を作る。','分岐明度','色偏移','明暗別色偏移'],
 ['文字の明度二重帯分離','色調・信号変換','局所密度の二つの帯域だけを異なる色で可視化する。','帯中心','帯幅','明度の二重帯分離'],
 ['文字のシグモイド階調','色調・信号変換','局所密度にS字型トーンカーブを適用する。','中心','傾き','明度のシグモイド曲線'],
 ['文字のRGB混合行列','色調・信号変換','三方向の色信号を循環する混合行列で再構成する。','分離距離','混合比','RGBの混合行列'],
 ['文字の符号付き対立色','色調・信号変換','二方向の局所密度差を正負の色へ変換する。','差分間隔','色差倍率','色差の符号分離'],
 ['文字の露出肩部圧縮','色調・信号変換','明部の露出を指数飽和で柔らかく抑える。','露出','肩部強度','指数露出の肩部'],
 ['文字の色成分循環混合','色調・信号変換','RGBの非対角成分を時間とともに循環混合する。','分光密度','循環量','色成分の循環混合'],
 ['文字の時間鋸歯折返し','時間・履歴処理','連続時刻を鋸歯状周期へ折り返して変位をリセットする。','周期','変位幅','時間の鋸歯状折返し'],
 ['文字の周期緩急','時間・履歴処理','連続時間に周期的な加速減速を与える。','緩急周期','緩急振幅','時間の周期緩急'],
 ['文字の離散時刻標本','時間・履歴処理','空間帯ごとに離散化した時刻で字形をサンプルする。','標本頻度','時間差','時間の離散サンプル列'],
 ['文字の同期・脱同期','時間・履歴処理','位置ごとの位相差を時間変動させて同期状態を遷移する。','基準周期','位相差','位相同期から脱同期'],
 ['文字の履歴膨張','時間・履歴処理','過去像の近傍最大値を反復して残像領域を拡げる。','膨張距離','保持率','履歴の膨張サンプル'],
 ['文字の履歴収縮','時間・履歴処理','過去像の近傍最小値を反復して残像領域を狭める。','収縮距離','保持率','履歴の収縮サンプル'],
 ['文字の履歴分光移流','時間・履歴処理','過去像の各色成分を異なる方向に移流する。','移流距離','保持率','履歴の分光移流'],
 ['文字の履歴斜交セルシフト','時間・履歴処理','過去像を斜交セル単位で交互に変位させる。','セル密度','変位距離','履歴の斜交セルシフト'],
 ['文字の履歴円弧近傍平均','時間・履歴処理','円弧方向の過去像を平均して回転状の残像を形成する。','円弧幅','保持率','履歴の円弧近傍平均'],
 ['文字の履歴回転標本化','時間・履歴処理','過去像を中心周りに異なる角度で再標本化する。','回転角','保持率','履歴の回転近傍標本化'],
 ['文字の薄膜干渉階調','光学・物質表現','局所膜厚に対応する波長別の干渉色で字形を彩る。','膜厚周期','位相差','薄膜干渉色'],
 ['文字の輪郭フレネル反射','光学・物質表現','字形の縁で反射率が増すように明暗を変える。','近傍距離','反射指数','フレネル反射'],
 ['文字の偏光軸変調','光学・物質表現','仮想偏光軸と局所方向が作る角度で透過率を変える。','偏光角','方向密度','偏光軸風の角度変調'],
 ['文字の局所点光照明','光学・物質表現','移動する点光源の照明と距離減衰を字形に適用する。','光源数','減衰範囲','局所点光照明'],
 ['文字の波長別吸収層','光学・物質表現','仮想吸収層の厚さでRGBの透過率を変える。','層密度','吸収係数','波長別吸収層'],
 ['文字の明部ソフト飽和','光学・物質表現','強い光の部分を滑らかな露出上限で圧縮する。','光量','飽和点','明部のソフト飽和'],
 ['文字の露出ブラケット','光学・物質表現','位置に応じて複数の離散露出量を割り当てる。','区画数','露出差','露出の段階ブラケット'],
 ['文字の光量局所反転','光学・物質表現','動く局所レンズの内部だけ光量を反転する。','レンズ径','反転量','光量の局所反転'],
 ['文字のグレア近似','光学・物質表現','強い光の周囲に柔らかい近傍光を広げる。','拡散範囲','光強度','明度のグレア近似'],
 ['文字の二色透過フィルタ','光学・物質表現','二種類の仮想透過フィルタを移動境界で分ける。','境界角','透過差','二色透過フィルタ']
];
const VS=`#version 300 es
out vec2 uv;
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}`;
const FS=`#version 300 es
precision highp float;
in vec2 uv;out vec4 color;
uniform sampler2D maskTex,hist;
uniform vec2 res;
uniform vec3 ink,bg;
uniform float a,b,time,seed;
uniform int mode,pass;
float M(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return 0.;return texture(maskTex,p).a;}
vec3 H(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return vec3(0);return texture(hist,p).rgb;}
float rnd(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed*.01)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}
float mean9(vec2 p,vec2 h){float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=M(p+vec2(x,y)*h);return s/9.;}
vec2 grad(vec2 p,vec2 h){return vec2(M(p+vec2(h.x,0))-M(p-vec2(h.x,0)),M(p+vec2(0,h.y))-M(p-vec2(0,h.y)));}
vec3 shade(float q){return mix(bg,ink,clamp(q,0.,1.));}
vec3 tint(vec3 c,float q){return mix(bg,c,clamp(q,0.,1.));}
float motion(vec2 p,float tm,float amp){return M(p+amp*vec2(sin(tm*2.3+p.y*6.),cos(tm*1.7+p.x*4.)*.45));}
void main(){
 if(pass==2){vec3 h=H(uv);color=vec4(clamp(bg*(1.-max(max(h.r,h.g),h.b))+ink*h,0.,1.),1.);return;}
 vec2 p=uv,h=(1.+a*18.)/res;float m=M(p),v=m;vec3 c=shade(m);
 if(mode==0){float g=length(grad(p,h));float lo=.015+.38*a,hi=lo+.06+.85*b;v=smoothstep(lo,lo+.04,g)*(1.-smoothstep(hi,hi+.08,g));c=shade(v);}
 else if(mode==1){float d=m-mean9(p,h);v=clamp(m+d*(.5+5.*b)*(1.+abs(d)),0.,1.);c=shade(v);}
 else if(mode==2){float s[9];int k=0;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){s[k]=M(p+vec2(x,y)*h);k++;}for(int i=0;i<9;i++)for(int j=i+1;j<9;j++){if(s[j]<s[i]){float z=s[j];s[j]=s[i];s[i]=z;}}c=shade(mix(m,s[4],b));}
 else if(mode==3){float d=abs(m-mean9(p,h));c=shade(clamp(d*(1.+5.*b),0.,1.));}
 else if(mode==4){vec2 n=vec2(6.+a*44.,(6.+a*44.)*res.y/res.x),g=floor(p*n);float k=mod(g.x+g.y,2.)*2.-1.;c=shade(M(p+k*vec2(b*.09,b*.045)*sin(time+1.3+g.y*.1)));}
 else if(mode==5){vec2 f=fract(p*vec2(8.+a*70.,(8.+a*70.)*res.y/res.x)+vec2(time*.26,0));c=shade(m*smoothstep(.5*(1.-b),.5*(1.-b)+.04,abs(f.x-.5))*smoothstep(.5*(1.-b),.5*(1.-b)+.04,abs(f.y-.5)));}
 else if(mode==6){vec2 n=vec2(6.+a*75.,(6.+a*75.)*res.y/res.x),g=floor(p*n);vec2 r=vec2(rnd(g),rnd(g+19.))-.5;c=shade(M(p+r*b*.12*(.65+.35*sin(time+g.x))));}
 else if(mode==7){vec2 g=abs(grad(p,h));vec3 chrom=vec3(g.x,(g.x+g.y)*.5,g.y);c=clamp(shade(m*.45)+chrom*(.2+2.6*b),0.,1.);}
 else if(mode==8){vec2 q=p*(8.+a*38.);float s=abs(sin(q.x+sin(q.y*1.3+time)*1.7)+sin(q.y-sin(q.x+time*.8)*1.8));v=pow(1.-min(s*.5,1.),2.+b*14.);c=tint(mix(ink*.42,mix(ink,vec3(1),.55),v),m);}
 else if(mode==9){vec2 q=p-.5;float ang=time*.33+.7;vec2 r=vec2(cos(ang)*q.x-sin(ang)*q.y,sin(ang)*q.x+cos(ang)*q.y);float l=exp(-pow(r.x*(2.+a*13.),2.)-pow(r.y*2.,2.));float fine=.77+.23*sin(r.y*res.y*1.5);c=tint(mix(ink*.24,vec3(1),pow(l,1.+b*12.)*fine),m);}
 else if(mode==10){vec3 s=vec3(0);float amp=.003+b*.05;for(int i=0;i<9;i++){float k=float(i);vec2 q=p+amp*(vec2(noise(p*(5.+a*55.)+k*3.+time*.1),noise(p*(5.+a*55.)+k*7.-time*.1))-.5);s+=vec3(M(q));}c=shade(s.r/9.);}
 else if(mode==11){vec3 trans=vec3(1.);float count=2.+floor(a*7.);for(int i=0;i<9;i++){if(float(i)>=count)break;float z=float(i);vec2 shift=vec2(cos(z*2.4+time*.2),sin(z*2.4+time*.2))*(.012+.016*z);vec3 dye=mix(vec3(.16,.65,.85),vec3(.85,.24,.4),fract(z*.61));trans*=mix(vec3(1),dye,M(p+shift)*(.2+.7*b));}c=mix(bg,ink,1.-dot(trans,vec3(.333)))+(.8*b)*(1.-trans)*.4;}
 else if(mode==12){vec2 g=floor(p*(25.+a*170.));float s=pow(max(0.,sin(rnd(g)*6.283+time*1.5)),2.+b*26.);c=tint(mix(ink*.3,vec3(1),s),m);}
 else if(mode==13){float n=noise(p*(4.+a*45.)+vec2(time*.17,0));vec2 center=.5+vec2(sin(time*.55),cos(time*.41))*.25;float l=exp(-dot(p-center,p-center)/(0.015+b*.45));c=tint(ink*(.15+.85*smoothstep(.25,.8,n)*l),m);}
 else if(mode==14){float occ=mean9(p,h*1.5);float edge=length(grad(p,h));c=tint(ink*(1.-(.15+.82*b)*occ*.75)+vec3(.12)*edge,m);c=mix(c,bg,clamp(occ-m,0.,1.)*b);}
 else if(mode==15){float edge=length(grad(p,h));float n=noise(p*(10.+b*120.)+time*.7);c=tint(mix(ink,vec3(1),.5),clamp(edge*1.5*n+.10*m,0.,1.));}
 else if(mode==24){float scale=.6+a*2.8;vec2 q=vec2(fract((p.x-.5)*scale+.5+time*(.06+.30*b)),p.y);c=shade(M(q));}
 else if(mode==25){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float r=length(q),ang=atan(q.y,q.x)/6.2831853+.5;vec2 s=vec2(fract(ang*(1.+floor(b*5.))+time*.08),fract(r*(1.3+a*5.)));c=shade(M(s));}
 else if(mode==26){float den=1.5+a*5.;mat2 skew=mat2(1.,0.,.2+b*.75,1.);vec2 q=skew*(p-.5)*den+vec2(.5+time*.04,.5);vec2 f=1.-abs(mod(q,2.)-1.);c=shade(M(inverse(skew)*(f-.5)+.5));}
 else if(mode==27){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float f=.08+a*.34;vec2 x=q-vec2(f,0),y=q+vec2(f,0);float l=log(max(length(x),.006)/max(length(y),.006));float ang=atan(x.y,x.x)-atan(y.y,y.x);vec2 coord=vec2(.5+.22*l,.5+.18*sin(ang+time*.12));c=shade(M(mix(p,coord,.2+.8*b)));}
 else if(mode==28){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float f=.08+a*.35;float l=length(q-vec2(f,0)),r=length(q+vec2(f,0));vec2 coord=vec2(.5+(l-r)*.65,.5+sign(q.y)*(l+r-2.*f)*.72);c=shade(M(mix(p,coord,.25+.75*b)));}
 else if(mode==29){vec2 q=p-.5;float ratio=.35+a*3.;float r=length(q*vec2(ratio,1./ratio));float k=1.+b*3.*exp(-r*r*9.);c=shade(M(q*k+.5));}
 else if(mode==30){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float r=length(q);float f=fract(r*(3.+a*15.)-time*.18);float ang=atan(q.y,q.x)+time*.37;float arc=smoothstep(-.7,-.45,sin(ang*2.));c=shade(m*arc*(1.-smoothstep(.05+b*.4,.09+b*.4,abs(f-.5))));}
 else if(mode==31){float f=fract(dot(p,vec2(.8,1.4))*(4.+a*28.)-time*.7);c=shade(m*(1.-smoothstep(.08+.72*b,.12+.72*b,f)));}
 else if(mode==32){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float r=length(q),ang=atan(q.y,q.x);float z=.5+.5*sin(ang*(2.+floor(a*20.))+time)*cos(r*(8.+b*80.)-time);c=shade(m*(.18+.82*z));}
 else if(mode==33){float x=p.x*6.2831853;float carrier=.5+.5*sin(x*(8.+a*54.)-time*3.);float env=.5+.5*cos(x*(1.+b*8.)+time*.7);c=shade(m*(.1+.9*carrier*env));}
 else if(mode==34){float v=mean9(p,vec2(6.)/res);float wave=.5+.5*sin(p.x*(25.+a*250.)+p.y*30.+v*(1.+b*22.)+time*2.);c=shade(m*(.12+.88*wave));}
 else if(mode==35){float v=mean9(p,vec2(2.+a*15.)/res);float k=v*(1.+b*4.)+time*.17;vec3 hue=.5+.5*cos(6.2831853*(k+vec3(0,.33,.67)));c=tint(mix(ink,hue,.7),m*(.35+.65*v));}
 else if(mode==36){float x=(p.x+.25*p.y)*(12.+a*80.)-time*2.;vec3 trans=.5+.5*sin(x+vec3(0.,1.,2.)*(.3+b*2.7));c=tint(mix(ink*.2,trans,.8),m);}
 else if(mode==37){float k=20.+a*100.,dk=2.+b*32.;float s=sin(p.x*k-time*3.)+sin(p.x*(k+dk)-time*(3.+dk*.18));c=shade(m*(.12+.88*abs(s)*.5));}
 else if(mode==38){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float d=.06+a*.42,s=0.;for(int i=0;i<4;i++){vec2 pos=vec2(mod(float(i),2.)-.5,floor(float(i)/2.)-.5)*d;s+=sin(length(q-pos)*(22.+b*110.)-time*3.);}c=shade(m*(.2+.8*abs(s)*.25));}
 else if(mode==39){float angle=.25+b*1.3;vec2 d=vec2(cos(angle),sin(angle));float k=20.+a*145.;float w=sin(p.x*k-time)+sin(dot(p,d)*k+time);c=shade(m*(.1+.9*exp(-abs(w)*6.)));}
 else if(mode==40){float ang=.2+b*2.7;vec2 d=vec2(cos(ang),sin(ang))*(1.+a*24.)/res;float s=0.;for(int i=-4;i<=4;i++)s+=M(p+d*float(i)*.25)/9.;c=shade(s);}
 else if(mode==41){float ang=b*3.14159265;vec2 d=vec2(cos(ang),sin(ang))*(1.+a*20.)/res;float g=M(p+d)-M(p-d);c=tint(mix(ink,vec3(.25,.7,1.),step(0.,g)*.8),abs(g));}
 else if(mode==42){float mn=m;for(int i=0;i<8;i++){float angle=float(i)*.78539816;mn=min(mn,M(p+h*vec2(cos(angle),sin(angle))));}c=shade((m-mn)*(.25+.75*b));}
 else if(mode==43){float ang=.4+b*2.6;vec2 d=vec2(cos(ang),sin(ang))*(1.+a*16.)/res;float l=M(p-d),r=M(p+d);c=shade(max(max(l,r),m)-min(min(l,r),m));}
 else if(mode==44){float total=0.,weight=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){float q=M(p+vec2(x,y)*h);float w=exp(-abs(q-m)*(1.+b*22.));total+=w*q;weight+=w;}c=shade(total/max(weight,.001));}
 else if(mode==45){float n=12.+a*150.;vec2 g=floor(p*vec2(n,n*res.y/res.x));float density=mean9(p,vec2(4.)/res);float prob=clamp((.1+.9*b)*(.3+.7*density),0.,1.);c=shade(m*step(rnd(g),prob));}
 else if(mode==46){float n=2.+floor(a*11.);float q=mean9(p,vec2(8.)/res);float d=(rnd(floor(p*res))-.5)*b;float val=clamp(floor(clamp(q+d,0.,.999)*n+.5)/n,0.,1.);c=shade(val*smoothstep(0.,.12,q));}
 else if(mode==47){float n=12.+a*95.;mat2 skew=mat2(1.,0.,b*.8,1.);vec2 q=skew*p*vec2(n,n*res.y/res.x);vec2 coord=inverse(skew)*((floor(q)+.5)/vec2(n,n*res.y/res.x));c=shade(M(coord)*(1.-smoothstep(.38,.49,max(abs(fract(q.x)-.5),abs(fract(q.y)-.5)))));}
 else if(mode==48){float n=mix(10.+a*35.,65.+a*120.,pow(clamp(p.x,0.,1.),.35+b*3.));vec2 grid=vec2(n,n*res.y/res.x);c=shade(M((floor(p*grid)+.5)/grid));}
 else if(mode==49){vec2 q=p-.5;float r=length(q*vec2(res.x/res.y,1.));float k=floor(r*(3.+floor(a*17.)));float sc=.8+b*.8*sin(k*2.3+time*.4);c=shade(M(q*max(.22,sc)+.5));}
 else if(mode==50){vec2 cell=floor(p*(3.+floor(a*18.)));float n=mix(18.,150.,step(.5,rnd(cell))*b);vec2 grid=vec2(n,n*res.y/res.x);c=shade(M((floor(p*grid)+.5)/grid));}
 else if(mode==51){vec2 q=p-.5;float ang=atan(q.y,q.x);float wave=.5+.5*sin(ang*(2.+floor(a*14.))+time*.35);float n=mix(130.,10.+120.*(1.-b),wave);vec2 grid=vec2(n,n*res.y/res.x);c=shade(M((floor(p*grid)+.5)/grid));}
 else if(mode==52){vec2 q=p-.5;float r=length(q*vec2(res.x/res.y,1.));float k=mix(.45+.45*(1.-b),1.+b*1.7,smoothstep(.03+.22*a,.2+.45*a,r));c=shade(M(q*k+.5));}
 else if(mode==53){float coarse=noise(p*(4.+a*32.)+time*.08),fine=noise(p*(55.+b*175.)-time*.14);vec3 layer=mix(ink*.28,mix(ink,vec3(1),.28),coarse);c=tint(layer*(.52+.48*fine),m);}
 else if(mode==54){float w=.5+.5*sin((p.x+p.y*.35)*(4.+a*35.)+time*.4);vec3 warm=mix(ink,vec3(1.,.55,.19),b*.85),cool=mix(ink,vec3(.19,.63,1.),b*.85);c=tint(mix(warm,cool,w),m);}
 else if(mode==55){vec2 d=vec2(.007+a*.09);float x=.5*(M(p+vec2(d.x,0))+M(p-vec2(d.x,0))),y=.5*(M(p+vec2(0,d.y))+M(p-vec2(0,d.y)));float mixv=mix(x,y,b);c=shade(m*.35+mixv*.65);}
 else{
 float now=time,source=motion(p,now,.07),keep=.68+.29*a;vec3 prev=H(p),fresh=vec3(source);
 if(mode==16){prev*=smoothstep(.08+b*.6,.18+b*.6,max(max(prev.r,prev.g),prev.b))*keep;c=max(fresh,prev);}
 else if(mode==17){prev*=clamp(vec3(keep,keep-.43*b,keep-.75*b),0.,1.);c=max(fresh,prev);}
 else if(mode==18){vec2 d=vec2((1.+a*15.)*(.2+b), (1.+a*15.)*(1.15-b))/res;prev=(H(p+d)+H(p-d)+H(p+vec2(d.x,-d.y))+H(p+vec2(-d.x,d.y)))*.25;c=max(fresh,prev*.94);}
 else if(mode==19){c=clamp(abs(prev*keep-fresh*(.35+b*.65))+.18*fresh,0.,1.);}
 else if(mode==20){c=max(fresh,pow(max(prev,vec3(0)),vec3(1.+b*1.8))*keep);}
 else if(mode==21){vec2 q=p-.5;prev=max(H(q*(1.+a*.11)+.5),H(q*(1.-a*.14)+.5));c=max(fresh,prev*(.63+b*.34));}
 else if(mode==22){source=motion(p,now-(p.x-.5)*(1.+a*9.),.025+b*.17);c=max(vec3(source),prev*.76);}
 else {vec2 d=vec2(1.+a*16.)/res;vec3 s=prev;float weight=1.;for(int i=0;i<4;i++){float ang=float(i)*1.5707963;vec3 q=H(p+vec2(cos(ang),sin(ang))*d);float w=exp(-length(q-prev)*(1.+b*30.));s+=w*q;weight+=w;}c=max(fresh,s/weight*.94);}
 }
 color=vec4(clamp(c,0.,1.),1.);
}`;
const FS2=`#version 300 es
precision highp float;
in vec2 uv;out vec4 color;
uniform sampler2D maskTex,hist;
uniform vec2 res;
uniform vec3 ink,bg;
uniform float a,b,time,seed;
uniform int mode,pass;
float M(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return 0.;return texture(maskTex,p).a;}
vec3 H(vec2 p){if(any(lessThan(p,vec2(0)))||any(greaterThan(p,vec2(1))))return vec3(0);return texture(hist,p).rgb;}
float rnd(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7))+seed*.01)*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}
float mean9(vec2 p,vec2 h){float s=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=M(p+vec2(x,y)*h);return s/9.;}
vec2 grad(vec2 p,vec2 h){return vec2(M(p+vec2(h.x,0))-M(p-vec2(h.x,0)),M(p+vec2(0,h.y))-M(p-vec2(0,h.y)));}
vec3 shade(float q){return mix(bg,ink,clamp(q,0.,1.));}
vec3 tint(vec3 c,float q){return mix(bg,c,clamp(q,0.,1.));}
float motion(vec2 p,float tm,float amp){return M(p+amp*vec2(sin(tm*2.3+p.y*6.),cos(tm*1.7+p.x*4.)*.45));}
void main(){
 if(pass==2){vec3 h=H(uv);color=vec4(clamp(bg*(1.-max(max(h.r,h.g),h.b))+ink*h,0.,1.),1.);return;}
 vec2 p=uv,h=(1.+a*18.)/res;float m=M(p),v=m;vec3 c=shade(m);
 if(mode==56){vec2 q=p-.5;float v=sin(p.y*(5.+a*30.)+time*1.6)*tanh(q.x*8.);c=shade(M(p+vec2(v*b*.12,cos(p.x*12.+time)*b*.035)));}
 else if(mode==57){vec2 q=p;float ratio=.2+a*2.;q+=vec2(sin(p.y*19.+time),cos(p.x*15.-time)*ratio)*(.01+b*.065);c=shade(M(q));}
 else if(mode==58){vec2 q=p*(4.+a*18.)+time*.25;float d=.08;vec2 n=vec2(noise(q+vec2(d,0))-noise(q-vec2(d,0)),noise(q+vec2(0,d))-noise(q-vec2(0,d)));c=shade(M(p+vec2(n.y,-n.x)*b*.7));}
 else if(mode==59){vec2 q=(p-.5)*vec2(res.x/res.y,1.);float r=length(q),ang=atan(q.y,q.x)+b*2.8*exp(-r*(2.+a*9.))*sin(time*.6+1.);c=shade(M(vec2(cos(ang),sin(ang))*r/vec2(res.x/res.y,1.)+.5));}
 else if(mode==60){float border=.2+.6*a;float signv=tanh((p.y-border)*22.);c=shade(M(p+vec2(signv*b*.19*sin(time*.8+1.),0)));}
 else if(mode==61){float angle=noise(p*(3.+a*28.)+time*.17)*6.2831853;c=shade(M(p+vec2(cos(angle),sin(angle))*b*.10));}
 else if(mode==62){vec2 q=p-vec2(.5,.5);float radius=max(length(q),.001);float v=sin(radius*(12.+a*55.)-time*2.5);c=shade(M(p+q/radius*v*b*.085));}
 else if(mode==63){float f=.08+a*.28;vec2 q=p-.5,x=q-vec2(f,0),y=q+vec2(f,0);vec2 push=vec2(-x.y,x.x)*exp(-dot(x,x)*18.)-vec2(-y.y,y.x)*exp(-dot(y,y)*18.);c=shade(M(p+push*b*1.5*sin(time*.7+1.)));}
 else if(mode==64){float d=p.y-.5;float flow=tanh(d/(.015+a*.23));c=shade(M(p+vec2(flow*(.01+b*.19)*sin(time*.8+1.),0)));}
 else if(mode==65){float tm=time-p.y*(1.+a*9.);c=shade(M(p+vec2(sin(tm*2.)*b*.18,cos(tm*.8)*b*.02)));}
 else if(mode==66){float z=(.5+.5*sin(p.x*24.+p.y*14.+time))*b;vec3 rgb0=mix(vec3(dot(ink,vec3(.333))),ink,z);float ang=a*6.2831853+time*.2;vec3 axis=normalize(vec3(1));vec3 rgb1=rgb0*cos(ang)+cross(axis,rgb0)*sin(ang)+axis*dot(axis,rgb0)*(1.-cos(ang));rgb1+=vec3(.16*b*sin(p.y*18.+ang),-.10*b*sin(p.y*18.+ang),-.06*b*sin(p.y*18.+ang));c=tint(clamp(rgb1,0.,1.),m);}
 else if(mode==67){float v=(.5+.5*sin((p.x+p.y*.45)*(5.+a*60.)+time))*b;vec3 base=mix(ink,vec3(.8,.45,.55),.55);float lum=dot(base,vec3(.299,.587,.114));c=tint(mix(vec3(lum),base,v),m);}
 else if(mode==68){float q=mean9(p,vec2(3.+a*24.)/res);float k=1.+b*38.;float val=log(1.+k*q)/log(1.+k);c=shade(val);}
 else if(mode==69){float q=mean9(p,vec2(12.)/res);float w=smoothstep(.15+.6*a,.22+.6*a,q);vec3 warm=mix(ink,vec3(1.,.40,.20),b),cool=mix(ink,vec3(.20,.58,1.),b);c=tint(mix(cool,warm,w),m);}
 else if(mode==70){float q=mean9(p,vec2(14.)/res);float center=.15+a*.55,width=.035+b*.19;float lo=exp(-pow((q-center)/width,2.)),hi=exp(-pow((q-min(center+.20,.97))/width,2.));c=tint(mix(ink,vec3(.3,.8,1.),hi/(.01+lo+hi)),max(lo,hi)*smoothstep(0.,.1,q));}
 else if(mode==71){float q=mean9(p,vec2(12.)/res),mid=.15+a*.7,k=3.+b*24.;float base=1./(1.+exp(k*mid)),top=1./(1.+exp(-k*(1.-mid)));float value=(1./(1.+exp(-k*(q-mid)))-base)/max(top-base,.001);c=shade(value);}
 else if(mode==72){vec2 d=vec2((.5+a*13.)/res.x,0);vec3 sig=vec3(M(p-d),m,M(p+d));vec3 rot=sig.gbr;vec3 v=mix(sig,rot,b*.9);float cover=max(max(v.r,v.g),v.b);c=bg*(1.-cover)+v*mix(ink,vec3(.95,.83,1.),.35);}
 else if(mode==73){vec2 d=vec2((1.+a*18.))/res;float g=mean9(p+vec2(d.x,0),d*.4)-mean9(p-vec2(d.x,0),d*.4);vec3 col=mix(ink,g>0.?vec3(.95,.35,.24):vec3(.22,.65,1.),b);c=tint(col,clamp(abs(g)*(1.+b*3.),0.,1.));}
 else if(mode==74){float q=mean9(p,vec2(7.)/res);float exposure=.6+a*4.,k=.3+b*4.;float value=1.-exp(-q*exposure);value=(1.-exp(-k*value))/(1.-exp(-k));c=shade(value);}
 else if(mode==75){float f=(p.x+p.y*.4)*(8.+a*80.)+time;vec3 sig=.5+.5*cos(f+vec3(0,2.094,4.188));vec3 rot=mix(sig,sig.brg,.5+.5*sin(time));c=tint(mix(ink,rot,b),m);}
 else if(mode==76){float tm=fract(time*(.3+a*2.));c=shade(M(p+vec2((tm-.5)*b*.3,.035*b*sin(tm*6.2831853))));}
 else if(mode==77){float tm=time+sin(time*(1.+a*7.))*(.2+b*1.4);c=shade(motion(p,tm,.07+.07*b));}
 else if(mode==78){float fps=2.+floor(a*15.);float tm=floor((time+p.y*b*3.)*fps)/fps;c=shade(motion(p,tm,.07+.06*b));}
 else if(mode==79){float ph=time*(.5+a*3.)+sin(time*.7)*p.x*(b*15.);c=shade(M(p+vec2(sin(ph)*.09,cos(ph)*.045)));}
 else if(mode>=80&&mode<=85){
  float source=motion(p,time,.06);vec3 fresh=vec3(source),prev=H(p);float keep=.62+b*.35;vec2 d=vec2(1.+a*15.)/res;
  if(mode==80){for(int i=0;i<4;i++){float ang=float(i)*1.5707963;prev=max(prev,H(p+vec2(cos(ang),sin(ang))*d));}c=max(fresh,prev*keep);}
  else if(mode==81){for(int i=0;i<4;i++){float ang=float(i)*1.5707963;prev=min(prev,H(p+vec2(cos(ang),sin(ang))*d*.6));}c=max(fresh,prev*keep);}
  else if(mode==82){prev=vec3(H(p+vec2(d.x,0)).r,H(p-vec2(d.x*.5,d.y*.6)).g,H(p+vec2(-d.x*.5,d.y*.6)).b);c=max(fresh,prev*keep);}
  else if(mode==83){vec2 q=p+vec2(p.y*.5,0);vec2 cell=floor(q*(5.+a*40.));float dir=mod(cell.x+cell.y,2.)*2.-1.;prev=H(p+vec2(dir,-dir*.5)*b*.035);c=max(fresh,prev*.91);}
  else if(mode==84){vec2 q=p-.5;vec3 s=vec3(0.);for(int i=-2;i<=2;i++){float ang=float(i)*(.012+a*.12);mat2 r=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));s+=H(r*q+.5)/5.;}c=max(fresh,s*keep);}
  else {vec2 q=p-.5;float ang=.01+a*.16;mat2 r=mat2(cos(ang),sin(ang),-sin(ang),cos(ang));prev=max(H(r*q+.5),H(transpose(r)*q+.5)*.76);c=max(fresh,prev*keep);}
 }
 else if(mode==86){float thickness=.5+.5*sin(p.x*(6.+a*45.)+p.y*5.+time*.5);vec3 interference=.5+.5*cos(thickness*(3.+b*16.)*vec3(1.,1.3,1.72));c=tint(mix(ink*.45,interference,.76),m);}
 else if(mode==87){float q=mean9(p,vec2(1.+a*20.)/res);float fres=pow(clamp(1.-q,0.,1.),.3+b*5.);c=tint(mix(ink*.25,mix(ink,vec3(1.),.72),fres),m);}
 else if(mode==88){float ang=noise(p*(3.+b*35.))*6.2831853;float pol=pow(cos(ang-a*6.2831853-time*.4),2.);c=tint(ink*(.18+.82*pol),m);}
 else if(mode==89){float n=1.+floor(a*6.),v=0.;for(int i=0;i<7;i++){if(float(i)>=n)break;float k=float(i);vec2 origin=.5+.33*vec2(cos(k*2.4+time*.6),sin(k*2.4+time*.6));v+=exp(-dot(p-origin,p-origin)/(.008+b*.13));}c=tint(mix(ink*.16,mix(ink,vec3(1.),.25),1.-exp(-v)),m);}
 else if(mode==90){float thick=.25+.75*noise(p*(3.+a*32.)+time*.15);vec3 tr=exp(-thick*(.3+b*5.)*vec3(.3,1.,1.7));c=tint(mix(ink*.25,tr,.72),m);}
 else if(mode==91){float q=(.25+.75*noise(p*13.+time*.2))*(1.+a*7.);float sat=.3+b*2.4;float v=q/(q+sat);c=tint(mix(ink*.25,mix(ink,vec3(1),.45),v),m);}
 else if(mode==92){float n=2.+floor(a*8.);float zone=floor(fract(p.x+time*.04)*n)/(n-1.);float val=1.-exp(-(.15+zone*(1.+b*6.)));c=tint(mix(ink*.45,mix(ink,vec3(1.),.65),val),m);}
 else if(mode==93){vec2 center=.5+.22*vec2(sin(time*.7),cos(time*.6));float rad=.06+a*.46;float gate=1.-smoothstep(rad*.75,rad,length(p-center));float val=clamp((.4+.6*noise(p*18.))*(1.-b*gate)+b*gate*(1.-noise(p*18.)),0.,1.);c=tint(mix(ink*.22,vec3(1),val),m);}
 else if(mode==94){float radius=1.+a*28.;float halo=mean9(p,vec2(radius)/res);float v=clamp(m*.68+halo*(.35+2.*b),0.,1.);c=shade(v);}
 else if(mode==95){float angle=a*6.2831853;float gate=smoothstep(-.03,.03,dot(p-.5,vec2(cos(angle),sin(angle)))+.08*sin(time));vec3 x=mix(ink,vec3(.92,.35,.16),b*.85),y=mix(ink,vec3(.18,.65,.96),b*.85);c=tint(mix(x,y,gate),m);}
 color=vec4(clamp(c,0.,1.),1.);
}`;
let gpu=null,unavailable=false;
function setup(){
 const surface=document.createElement('canvas'),gl=surface.getContext('webgl2',{alpha:false,antialias:false,preserveDrawingBuffer:true});
 if(!gl)throw Error('WebGL2 非対応');
 const compile=(type,source)=>{let s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s};
 const vs=compile(gl.VERTEX_SHADER,VS);
 const makeProgram=source=>{const fs=compile(gl.FRAGMENT_SHADER,source),program=gl.createProgram();gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.deleteShader(fs);const u={};for(let n of ['maskTex','hist','res','ink','bg','a','b','time','seed','mode','pass'])u[n]=gl.getUniformLocation(program,n);return {program,u};};
 const programs=[makeProgram(FS),makeProgram(FS2)];gl.deleteShader(vs);gl.bindVertexArray(gl.createVertexArray());
 const texture=()=>{let x=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x};
 const maskTexture=texture(),history=[texture(),texture()],fb=[gl.createFramebuffer(),gl.createFramebuffer()];
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();gpu=null;unavailable=true});surface.addEventListener('webglcontextrestored',()=>{gpu=null;unavailable=false});
 return {surface,gl,programs,maskTexture,history,fb,w:0,h:0,key:'',last:''};
}
const rgb=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)/255);
function drawGPU(a,b){
 if(unavailable){glyphFallback();return}
 try{
 const g=gpu||(gpu=setup()),{gl,programs,surface,maskTexture,history,fb}=g,m=mode-1000,{program,u}=programs[m>=56?1:0];
 const isHistory=(m>=16&&m<24)||(m>=80&&m<=85),cap=activeRasterRatio>1.08?(isHistory?1920:4096):(isHistory?480:900),scale=Math.min(activeRasterRatio,cap/Math.max(W,H),activeRasterRatio>1.08?Math.sqrt((isHistory?2000000:8000000)/(W*H)):1),w=Math.max(1,Math.round(W*scale)),h=Math.max(1,Math.round(H*scale));
 if(w!==g.w||h!==g.h){surface.width=g.w=w;surface.height=g.h=h;gl.viewport(0,0,w,h);g.key='';g.last='';for(let i=0;i<2;i++){gl.bindTexture(gl.TEXTURE_2D,history[i]);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);gl.bindFramebuffer(gl.FRAMEBUFFER,fb[i]);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,history[i],0);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Framebuffer incomplete');}gl.bindFramebuffer(gl.FRAMEBUFFER,null);}
 const key=JSON.stringify([W,H,word(),$('weight').value,$('font').value,$('size').value,w,h,activeRasterRatio>1.08,mask.width,mask.height,typeof maskRevision==='number'?maskRevision:0]);
 if(key!==g.key){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,maskTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,getGPUDetailMask(w,h));g.key=key;g.last='';}
 const stamp=JSON.stringify([key,m,a,b,t,seed,ink(),bg()]);
 if(g.last!==stamp){
 gl.useProgram(program);gl.uniform1i(u.maskTex,0);gl.uniform1i(u.hist,1);gl.uniform2f(u.res,w,h);gl.uniform3fv(u.ink,rgb(ink()));gl.uniform3fv(u.bg,rgb(bg()));gl.uniform1f(u.a,a);gl.uniform1f(u.b,b);gl.uniform1i(u.mode,m);gl.uniform1f(u.seed,seed);
 gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,maskTexture);gl.activeTexture(gl.TEXTURE1);
 if(!isHistory){gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,history[0]);gl.uniform1i(u.pass,0);gl.uniform1f(u.time,t);gl.drawArrays(gl.TRIANGLES,0,3);}
 else{
 // Deterministic bounded history: replay 10 samples over 1.2 seconds.
 // Reversing time, thumbnail requests and GIF exports cannot leak old frames.
 gl.bindFramebuffer(gl.FRAMEBUFFER,fb[0]);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let read=0;gl.uniform1i(u.pass,1);
 for(let i=0;i<10;i++){let write=1-read;gl.bindFramebuffer(gl.FRAMEBUFFER,fb[write]);gl.bindTexture(gl.TEXTURE_2D,history[read]);gl.uniform1f(u.time,t-(9-i)*.1333333);gl.drawArrays(gl.TRIANGLES,0,3);read=write;}
 gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.bindTexture(gl.TEXTURE_2D,history[read]);gl.uniform1i(u.pass,2);gl.drawArrays(gl.TRIANGLES,0,3);
 }
 const error=gl.getError();if(error!==gl.NO_ERROR)throw Error('WebGL error '+error);
 g.last=stamp;
 }
 ctx.drawImage(surface,0,0,W,H);
 }catch(error){console.warn('Typography WebGL2:',error);unavailable=true;glyphFallback();}
}
function glyphFallback(){ctx.fillStyle=ink();ctx.font=font(fs);ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(word(),W/2,H/2);ctx.font='12px sans-serif';ctx.fillText('WebGL2 を利用できません',W/2,H-20);}
registerTechniques(specs.map(([name,category,desc,p1,p2],i)=>[1000+i,name,category,desc,p1,p2,'WebGL2 Labからの移植。'+(i>=16?'10回の固定サンプル履歴を再構成するため、時間逆行・GIF出力でも再現可能。':'文字マスクへのGLSL画素処理。光学表現は視覚的近似。')]),drawGPU);
registerTechniques(extraSpecs.map(([name,category,desc,p1,p2,source],i)=>[1024+i,name,category,desc,p1,p2,"WebGL2 Labの演算を字形マスクに適用した移植・再構成。移植元："+source+"。"]),drawGPU);
registerTechniques(thirdSpecs.map(([name,category,desc,p1,p2,source],i)=>[1056+i,name,category,desc,p1,p2,"WebGL2 Labの演算を字形マスクに適用した移植・再構成。移植元："+source+"。"+(i>=24&&i<=29?"固定10サンプルの履歴を再構成。":"")]),drawGPU);
})();

