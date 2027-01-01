// Lyrics found for the song of a player: only when chosen, only for the song
// itself, and nothing typed into the page is sent.
const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1100,height:850}}),errors=[],asked=[];p.on('pageerror',e=>errors.push(e.message));
 const site='https://yamaguchiyoshito.github.io',prefix=site+'/typography-lab/',docs=path.resolve(__dirname,'../../docs'),headers={'access-control-allow-origin':site};
 await p.route(prefix+'**',route=>{const file=path.resolve(docs,decodeURIComponent(new URL(route.request().url()).pathname.slice('/typography-lab/'.length)));return file.startsWith(docs+path.sep)&&fs.existsSync(file)?route.fulfill({path:file}):route.fulfill({status:404})});
 let song={version:1,bridge:4,state:'playing',id:'a',title:'架空の朝 - 2011 Remaster',artist:'架空の四人',album:'部屋',position:5,duration:200},down=false;
 await p.route('http://127.0.0.1:8765/v1/**',route=>route.fulfill({json:song,headers}));
 const lrc='[00:00.00] 窓をひらく\n[00:40.00] 遠い坂道\n[01:20.00] 青い合図',row=(trackName,artistName,duration,more)=>({id:1,trackName,artistName,albumName:'',duration,instrumental:false,plainLyrics:null,syncedLyrics:lrc,...more});
 const shelf=[row('架空の朝','架空の四人',214,{syncedLyrics:'[00:00.00] 別の版'}),row('架空の朝','架空の四人',201),row('架空の朝 (Live)','架空の四人',200,{syncedLyrics:'[00:00.00] 公演'}),row('架空の朝','別の人',200,{syncedLyrics:'[00:00.00] 別人'}),
  row('夜の回廊','架空の四人',190,{syncedLyrics:null,plainLyrics:'時刻のない歌詞'}),row('静かな間奏','架空の四人',100,{syncedLyrics:null,instrumental:true}),row('長い坂','Kaku Band',250)];
 let release;const answer=new Promise(r=>{release=r});await p.route('https://lrclib.net/**',async route=>{const u=new URL(route.request().url()),q=Object.fromEntries(u.searchParams);asked.push({at:u.pathname,q,headers:route.request().headers()});await answer;
  if(down)return route.abort();const hit=shelf.filter(v=>v.trackName.startsWith(q.track_name));
  if(u.pathname==='/api/get'){const one=hit.find(v=>v.trackName===q.track_name&&v.artistName===q.artist_name&&Math.abs(v.duration-q.duration)<=2);return one?route.fulfill({json:one,headers}):route.fulfill({status:404,json:{statusCode:404},headers})}
  return route.fulfill({json:hit,headers})});
 await p.goto(prefix+'theater.html?tech=1285#text=秘密の下書き&axes=font&play=0&lyricsEnabled=1');await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 const rules=await p.evaluate(()=>[['Song - 2011 Remaster','Song'],['Song - Remastered 2009','Song'],['Song (feat. B)','Song'],['Song ft. B','Song'],['Song (Live)','Song (Live)'],['Song - Remix','Song - Remix'],['With You','With You'],['Home (Without You)','Home (Without You)']].filter(([a,b])=>LyricsFind.clean(a)!==b));assert.deepEqual(rules,[]);
 // Lyrics on and a song playing: still nothing is asked.
 await p.click('#musicSettings');await p.click('#sourceMusic');await p.waitForFunction(()=>current.state.text.startsWith('架空の朝'));await p.click('[data-music-tab=lyrics]');
 assert.equal(await p.locator('#lyricsSeek').isChecked(),false);await p.waitForTimeout(3200);assert.deepEqual(asked,[]);
 await p.locator('#lyricsSeek').check();await p.waitForFunction(()=>document.querySelector('#lyricsStatus').textContent.includes('探しています'));release();
 await p.waitForFunction(()=>current.state.lyricVisual?.line==='窓をひらく',null,{timeout:12000});assert((await p.locator('#lyricsStatus').textContent()).includes('3行 · 時間同期 · LRCLIB'));
 assert.deepEqual(asked.map(a=>[a.at,a.q]),[['/api/get',{track_name:'架空の朝 - 2011 Remaster',artist_name:'架空の四人',duration:'200'}],['/api/search',{track_name:'架空の朝',artist_name:'架空の四人'}]]);
 assert(asked.every(a=>!a.headers.referer&&!a.headers.cookie));
 song={...song,position:85};await p.waitForFunction(()=>current.state.lyricVisual?.line==='青い合図',null,{timeout:12000});
 const url=decodeURIComponent(await p.evaluate(()=>theaterUrl()));assert(!url.includes('青い合図')&&!/seek|lrclib/i.test(url));
 if(process.env.SHOW)await p.screenshot({path:process.env.SHOW});
 const status=text=>p.waitForFunction(text=>document.querySelector('#lyricsStatus').textContent.includes(text),text,{timeout:12000});
 // Without times, without a voice, by another length, and with no connection.
 asked.length=0;song={...song,id:'b',title:'夜の回廊',duration:190};await status('見つかりません');assert.equal(asked.length,2);assert.equal(await p.evaluate(()=>!!current.state.lyricVisual),false);await p.waitForTimeout(2500);assert.equal(asked.length,2,'asked once for a song');
 song={...song,id:'c',title:'静かな間奏',duration:100};await status('歌のない曲');
 song={...song,id:'d',title:'長い坂',artist:'KAKU BAND',duration:240,position:3};await status('10秒違う');
 down=true;song={...song,id:'e',title:'届かない曲'};await status('通信を確認');down=false;
 // Songs which are passed over are not asked for; known ones come from memory.
 asked.length=0;song={...song,id:'f',title:'飛ばす曲'};await p.waitForFunction(()=>current.state.text==='飛ばす曲');song={...song,id:'a',title:'架空の朝 - 2011 Remaster',artist:'架空の四人',duration:200,position:50};
 await p.waitForFunction(()=>current.state.lyricVisual?.line==='遠い坂道',null,{timeout:12000});await p.waitForTimeout(2500);assert.deepEqual(asked,[]);
 // One's own file comes first, and what was taken away stays away.
 await p.locator('#lyricsFile').setInputFiles({name:'a.lrc',mimeType:'text/plain',buffer:Buffer.from('[00:00.00] 自分の歌詞')});await p.waitForFunction(()=>current.state.lyricVisual?.line==='自分の歌詞',null,{timeout:12000});
 await p.click('#lyricsClear');await status('解除しました');await p.waitForTimeout(2500);assert.deepEqual(asked,[]);
 // Off is off.
 await p.locator('#lyricsSeek').uncheck();song={...song,id:'g',title:'長い坂',artist:'Kaku Band',duration:250};await p.waitForFunction(()=>current.state.text==='長い坂');await p.waitForTimeout(3200);assert.deepEqual(asked,[]);
 assert(!JSON.stringify(asked).includes('秘密'));await p.setViewportSize({width:360,height:740});assert.equal(await p.evaluate(()=>{const c=document.querySelector('#musicPanel .panel-content');return c.scrollWidth>c.clientWidth}),false);
 assert.deepEqual(errors,[]);console.log('Lyrics found: opt-in, the song itself, remaster names, other lengths, no times, instrumental, offline, skipped songs, own file and privacy passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
