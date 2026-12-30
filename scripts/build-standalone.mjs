import {readFileSync,mkdirSync,writeFileSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'..'),docs=resolve(root,'docs');
let html=readFileSync(resolve(docs,'index.html'),'utf8');
html=html.replace(/<link rel="stylesheet" href="\.\/([^"]+)">/g,(_,f)=>'<style>\n'+readFileSync(resolve(docs,f.split("?")[0]),'utf8')+'\n</style>');
html=html.replace(/<script defer src="\.\/([^"]+)"><\/script>/g,(_,f)=>'<script>\n'+readFileSync(resolve(docs,f.split("?")[0]),'utf8').replace(/<\/script/gi,'<\\/script')+'\n</script>');
html=html.replace('href="./favicon.svg"','href="data:image/svg+xml,'+encodeURIComponent(readFileSync(resolve(docs,'favicon.svg'),'utf8'))+'"');
mkdirSync(resolve(root,'dist'),{recursive:true});writeFileSync(resolve(root,'dist/TypographyLab.html'),html);console.log('dist/TypographyLab.html');
