import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),docs=resolve(root,'docs');
let html=readFileSync(resolve(docs,'lab.html'),'utf8');
html=html.replace(/<link rel="stylesheet" href="\.\/([^"]+)">/g,(_,f)=>'<style>\n'+readFileSync(resolve(docs,f.split("?")[0]),'utf8')+'\n</style>');
html=html.replace(/<script(?: defer)? src="\.\/([^"]+)"><\/script>/g,(_,f)=>'<script>\n'+readFileSync(resolve(docs,f.split("?")[0]),'utf8').replace(/<\/script/gi,'<\\/script')+'\n</script>');
html=html.replace('href="./favicon.svg"','href="data:image/svg+xml,'+encodeURIComponent(readFileSync(resolve(docs,'favicon.svg'),'utf8'))+'"');
// Package the same display faces and their license notices for offline exports.
const notices=new Set();
html=html.replace(/'\.\/assets\/fonts\/([\w-]+)\.(ttf|woff2)'/g,(_,name,ext)=>{
 const font=readFileSync(resolve(docs,'assets/fonts',name+'.'+ext));
 const license=name.replace(/-Regular$/,'')+'-OFL.txt';
 notices.add(readFileSync(resolve(docs,'assets/fonts',license),'utf8'));
 return "'data:font/"+ext+";base64,"+font.toString('base64')+"'";
});
const licenses=[...notices].map(s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;')).join('\n');
html=html.replace('</body>',()=>'<pre hidden id="font-licenses">'+licenses+'</pre></body>');
mkdirSync(resolve(root,'dist'),{recursive:true});writeFileSync(resolve(root,'dist/TypographyLab.html'),html);console.log('dist/TypographyLab.html');
