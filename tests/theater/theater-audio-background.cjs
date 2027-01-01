const {chromium}=require('playwright'),assert=require('node:assert/strict'),path=require('node:path');
(async()=>{const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox']});try{
 const p=await browser.newPage({viewport:{width:1000,height:700}}),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{
  window.mockLevel=.05;window.mockStopped=0;window.mockSource='';window.mockNoAudio=false;
  class Track extends EventTarget{stop(){window.mockStopped++}}
  const stream=system=>{const a=new Track(),v=new Track();return {getTracks:()=>system?[a,v]:[a],getAudioTracks:()=>window.mockNoAudio?[]:[a]}};
  Object.defineProperty(navigator,'mediaDevices',{configurable:true,value:{getDisplayMedia:async opts=>{window.mockSource='system';return stream(true)},getUserMedia:async()=>{window.mockSource='mic';return stream(false)}}});
  window.AudioContext=class{sampleRate=48000;resume(){return Promise.resolve()}close(){return Promise.resolve()}createMediaStreamSource(){return {connect(){},disconnect(){}}}createAnalyser(){return {fftSize:2048,frequencyBinCount:1024,getByteFrequencyData(a){a.fill(Math.round(window.mockLevel*255))},getFloatTimeDomainData(a){a.fill(window.mockLevel)}}}};
 });
 const url='file://'+path.resolve(__dirname,'../../docs/theater.html')+'?tech=1285#duration=3&axes=params&play=0';
 await p.goto(url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);
 await p.click('#musicSettings');await p.click('[data-music-tab=audio]');assert.equal(await p.locator('[data-audio-pattern]').count(),12);
 await p.click('[data-audio-pattern=music-terrain]');await p.waitForFunction(()=>current.state.background==='music-terrain');
 assert(await p.evaluate(()=>musicSignalDecode(current.state.bgSignal)));
 await p.click('#audioSystem');await p.waitForFunction(()=>document.querySelector('#audioBgStatus').textContent==='システム音声');
 await p.waitForFunction(()=>!audioBgUpdating);assert.equal(await p.evaluate(()=>mockSource),'system');
 await p.click('#closeMusic');await p.click('#play');let old=await p.evaluate(()=>current.state.bgSignal);
 await p.evaluate(()=>mockLevel=.8);await p.waitForFunction(old=>current.state.bgSignal!==old&&musicSignalDecode(current.state.bgSignal).energy>.75,old);
 await p.evaluate(()=>setPlaying(false));const paused=await p.evaluate(()=>[current.state.bgSignal,history.length]);
 await p.evaluate(()=>mockLevel=.1);await p.waitForFunction(old=>current.state.bgSignal!==old&&musicSignalDecode(current.state.bgSignal).energy<.6,paused[0]);assert.equal(await p.evaluate(()=>history.length),paused[1]);
 // A link and a reload start without sound backgrounds, also links of before.
 const old_link=await p.evaluate(()=>{const u=new URL(theaterUrl()),q=new URLSearchParams(u.hash.slice(1));const clean=q.get('background')==='plain'&&!q.has('bgSignal')&&!q.has('audioBgMode');q.set('background',current.state.background);q.set('bgSignal',current.state.bgSignal);q.set('bgStrength','100');q.set('audioBgMode','random');u.hash=q;return {clean,url:u.href,address:location.href}});assert(old_link.clean);assert(!/music-|audioBgMode|bgSignal/.test(old_link.address));
 await p.click('#musicSettings');await p.click('#audioStop');assert.equal(await p.evaluate(()=>mockStopped),2);
 await p.click('[data-audio-pattern=random]');await p.waitForFunction(()=>!audioBgUpdating);await p.click('#closeMusic');const before=await p.evaluate(()=>current.state.background);await p.click('#next');await p.waitForFunction(before=>current.state.background!==before,before);
 await p.click('#musicSettings');await p.evaluate(()=>mockNoAudio=true);await p.click('#audioSystem');await p.waitForFunction(()=>document.querySelector('#audioBgDetail').textContent.includes('音声トラックがありません'));assert.equal(await p.evaluate(()=>mockStopped),4);
 await p.evaluate(()=>mockNoAudio=false);await p.click('#audioMic');await p.waitForFunction(()=>document.querySelector('#audioBgStatus').textContent==='マイク');assert.equal(await p.evaluate(()=>mockSource),'mic');await p.click('#audioStop');
 const normal=()=>p.evaluate(()=>[current.state.background,current.state.bgStrength,current.state.bgSignal??null,document.querySelector('[data-audio-pattern][aria-pressed=true]').dataset.audioPattern]);
 await p.reload();await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);assert.deepEqual((await normal()).slice(2),[null,'normal']);
 await p.goto('about:blank');await p.goto(old_link.url);await p.waitForFunction(()=>typeof current!=='undefined'&&current!==null);assert.deepEqual(await normal(),['plain',30,null,'normal']);await p.click('#next');await p.waitForFunction(()=>history.length>1);assert.equal((await normal())[0],'plain');assert.equal(await p.evaluate(()=>playing),false);
 assert.deepEqual(errors,[]);console.log('Audio backgrounds: permission, sample, live response, pause, off after a reload or a link, random, disconnect, missing audio and mic passed');
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
