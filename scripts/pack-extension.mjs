// Packs docs/tools/youtube-bridge for the download. The same files always give
// the same bytes, so that --check can tell whether the archive is up to date. Without
// a folder inside: Windows and macOS make one when they unpack it, named like the file.
import {readFileSync,readdirSync,writeFileSync,existsSync} from 'node:fs';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {crc32} from 'node:zlib';
const tools=resolve(dirname(fileURLToPath(import.meta.url)),'../docs/tools'),name='youtube-bridge',target=resolve(tools,name+'.zip');
const parts=[],index=[];let offset=0;
for(const file of readdirSync(resolve(tools,name)).sort()){
 const data=readFileSync(resolve(tools,name,file)),path=Buffer.from(file);
 // Stored, not compressed: compression may differ from one Node to the next.
 const common=Buffer.alloc(26);common.writeUInt16LE(20,0);common.writeUInt16LE(0x800,2);common.writeUInt16LE(0x21,8);
 common.writeUInt32LE(crc32(data),10);common.writeUInt32LE(data.length,14);common.writeUInt32LE(data.length,18);common.writeUInt16LE(path.length,22);
 const head=Buffer.concat([Buffer.from('PK\x03\x04'),common,path]),entry=Buffer.alloc(14);entry.writeUInt32LE(0o100644*65536,6);entry.writeUInt32LE(offset,10);
 index.push(Buffer.concat([Buffer.from('PK\x01\x02\x14\x03'),common,entry,path]));parts.push(head,data);offset+=head.length+data.length;
}
const list=Buffer.concat(index),end=Buffer.alloc(18);end.writeUInt16LE(index.length,4);end.writeUInt16LE(index.length,6);end.writeUInt32LE(list.length,8);end.writeUInt32LE(offset,12);
const zip=Buffer.concat([...parts,list,Buffer.from('PK\x05\x06'),end]);
if(process.argv.includes('--check')){if(!existsSync(target)||!zip.equals(readFileSync(target))){console.error('Run npm run sync');process.exit(1)}console.log('YouTube extension archive valid')}
else{writeFileSync(target,zip);console.log('Packed',index.length,'files')}
