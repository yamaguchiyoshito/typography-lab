// ios/install.command from beginning to end with stand-ins for the tools of a Mac:
// every thing which may be missing is named with the way to mend it, and the account
// and the name of the app reach the build. GitHub runs it with the tools themselves.
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),{spawnSync}=require('node:child_process');
const top=fs.mkdtempSync(path.join(os.tmpdir(),'install-')),ios=path.join(top,'ios'),bin=path.join(top,'bin'),state=path.join(top,'state');
try{
 for(const d of [ios,bin,state])fs.mkdirSync(d);
 fs.copyFileSync(path.resolve(__dirname,'../../ios/install.command'),path.join(ios,'install.command'));
 const tool=(name,text)=>fs.writeFileSync(path.join(bin,name),'#!/bin/bash\necho "'+name+' $*" >> "$STATE/calls"\nhas() { [ -f "$STATE/$1" ]; }\n'+text+'\n',{mode:0o755});
 tool('uname','echo Darwin');tool('open',':');tool('sleep',':');
 tool('defaults','cat "$STATE/teams"');
 tool('security','printf \'<?xml version="1.0"?><plist version="1.0"><dict><key>ExpirationDate</key><date>2027-01-09T01:00:00Z</date></dict></plist>\'');
 tool('xcodebuild',`case "$*" in
  -version) has noxcode && exit 1; echo "Xcode $(cat "$STATE/version")";;
  -checkFirstLaunchStatus) ! has unready;;
  *build*) has broken && { cat "$STATE/broken"; exit 65; }; exit 0;;
 esac`);
 tool('xcrun',`case "$*" in
  "devicectl list devices"*) cp "$STATE/devices" "\${@: -1}";;
  *"install app"*) ! has full || { echo "The maximum number of apps for free development profiles has been reached."; exit 1; };;
  *--console*) echo "NOTES=$DEVICECTL_CHILD_NOTES"; echo "1曲目";;
  *launch*) if has distrusted; then rm "$STATE/distrusted"; echo "its profile has not been explicitly trusted by the user"; exit 1; fi;;
 esac`);
 const phone=(name,hard={},soft={},link={})=>({identifier:'CORE-'+name,hardwareProperties:{udid:'UDID-'+name,platform:'iOS',reality:'physical',marketingName:'iPhone 16',...hard},deviceProperties:{name,osVersionNumber:'18.5',developerModeStatus:'enabled',...soft},connectionProperties:{pairingState:'paired',tunnelState:'connected',...link}});
 const teams=list=>'<?xml version="1.0"?><plist version="1.0"><dict><key>IDEProvisioningTeamByIdentifier</key><dict><key>A</key><array>'+list.map(([id,name,free])=>`<dict><key>isFreeProvisioningTeam</key><${free}/><key>teamID</key><string>${id}</string><key>teamName</key><string>${name}</string></dict>`).join('')+'</array></dict></dict></plist>';
 const mine=['ABCDE12345','自分 (Personal Team)',true];
 // files: what differs from a Mac on which all is well.
 const run=({files={},devices=[phone('私の電話')],own=[mine],input='',args=[],keep=false}={})=>{
  fs.rmSync(state,{recursive:true});fs.mkdirSync(state);if(!keep)fs.rmSync(path.join(ios,'dist'),{recursive:true,force:true});
  for(const [name,text] of Object.entries({version:'26.1',teams:teams(own),devices:JSON.stringify({result:{devices}}),...files}))fs.writeFileSync(path.join(state,name),text);
  const r=spawnSync('bash',[path.join(ios,'install.command'),...args],{input,encoding:'utf8',env:{...process.env,PATH:bin+path.delimiter+process.env.PATH,STATE:state,WAIT:'3',XCODE:path.join(top,'none')}});
  const calls=fs.existsSync(path.join(state,'calls'))?fs.readFileSync(path.join(state,'calls'),'utf8'):'';
  return {...r,calls,build:calls.split('\n').find(l=>/^xcodebuild -project/.test(l))||''};
 };
 const stops=(name,options,...words)=>{const r=run(options);assert.equal(r.status,1,name+': '+r.stdout+r.stderr);for(const w of words)assert(r.stdout.includes(w),name+' does not say '+w+':\n'+r.stdout+r.stderr);return r};
 stops('no Xcode',{files:{noxcode:''}},'Xcodeが入っていません');
 stops('old Xcode',{files:{version:'15.4'}},'Xcode 15.4 は古すぎます');
 stops('a new Xcode',{files:{unready:''}},'最初の準備');
 stops('no device',{devices:[]},'端末が見つかりません','ケーブルでつなぎ');
 stops('far away',{devices:[phone('a',{},{},{tunnelState:'unavailable'})]},'端末が見つかりません');
 stops('a simulator and a watch',{devices:[phone('a',{reality:'simulated'}),phone('b',{platform:'watchOS'})]},'端末が見つかりません');
 stops('not trusted',{devices:[phone('a',{},{},{pairingState:'unpaired'})]},'このコンピュータを信頼');
 stops('no developer mode',{devices:[phone('a',{},{developerModeStatus:'disabled'})]},'デベロッパモード');
 stops('an old system',{devices:[phone('a',{},{osVersionNumber:'16.7.2'})]},'17以降');
 assert.equal(stops('no account',{own:[]},'Apple IDが入っていません','Accounts').build,'');
 for(const [text,word] of [['error: iOS 26.1 is not installed. Please download and install the platform','downloadPlatform'],['error: No Account for Team "ABCDE12345".','入り直す'],['error: Developer Mode disabled','デベロッパモード'],['error: errSecInternalComponent','常に許可'],['Wall.swift:3: error: cannot find x','cannot find x']])stops(text,{files:{broken:text}},word);
 stops('three apps',{files:{full:''}},'3つまで');

 let r=run();assert.equal(r.status,0,r.stdout+r.stderr);
 assert(r.build.includes('id=UDID-私の電話')&&r.build.includes('DEVELOPMENT_TEAM=ABCDE12345')&&r.build.includes('PRODUCT_BUNDLE_IDENTIFIER=io.github.yamaguchiyoshito.theater.abcde12345'),r.build);
 assert(/install app --device CORE-私の電話 .*Theater\.app/.test(r.calls)&&/launch --terminate-existing --device CORE-私の電話 io\.github\.yamaguchiyoshito\.theater\.abcde12345/.test(r.calls),r.calls);
 assert(r.stdout.includes('使える期限: 1月')&&r.stdout.includes('7日で期限')&&r.stdout.includes('✓ 入りました'),r.stdout);
 // What was installed is opened again to be written about, without a build.
 r=run({args:['notes'],keep:true});assert.equal(r.status,0,r.stdout+r.stderr);assert.equal(r.build,'');assert.equal(fs.readFileSync(path.join(ios,'dist/notes.txt'),'utf8'),'NOTES=1\n1曲目\n');
 stops('nothing to write about',{args:['notes']},'まだ入れていません');
 // The first time the phone asks for trust: after Enter it is tried again.
 r=run({files:{distrusted:''},input:'\n'});assert.equal(r.status,0,r.stdout+r.stderr);assert(r.stdout.includes('VPNとデバイス管理'));
 // Two of each are asked for once, and the account is remembered.
 const two={devices:[phone('電話'),phone('板',{marketingName:'iPad Air'})],own:[mine,['ZZZZZ99999','会社',false]]};
 r=run({...two,input:'2\n2\n'});assert.equal(r.status,0,r.stdout+r.stderr);assert(r.build.includes('UDID-板')&&r.build.includes('DEVELOPMENT_TEAM=ZZZZZ99999'),r.build);
 r=run({...two,input:'1\n',keep:true});assert(r.build.includes('UDID-電話')&&r.build.includes('DEVELOPMENT_TEAM=ZZZZZ99999'),r.build);
 stops('no answer',{...two,input:'9\n'},'選ばれませんでした');
 console.log('Installer: 16 things which may be missing, one and two devices and accounts, trust, and the notes');
}finally{fs.rmSync(top,{recursive:true,force:true})}
