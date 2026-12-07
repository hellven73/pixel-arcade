import {cp,readdir,readFile,writeFile,rm} from 'node:fs/promises';
import {join} from 'node:path';
import {applyPixelAI} from './pixelai-build.mjs';
const out='github-pages-dist';await rm(out,{recursive:true,force:true});await cp('upstream/github-pages-dist',out,{recursive:true});await applyPixelAI(out);
for(const item of await readdir(out,{recursive:true,withFileTypes:true})){
 if(!item.isFile()||!/\.(html|js|css|json|webmanifest|svg|txt)$/.test(item.name))continue;
 const file=join(item.parentPath,item.name);await writeFile(file,(await readFile(file,'utf8')).replaceAll('/pixel/','/pixel-arcade/'));
}
await writeFile(out+'/ecosystem-release.json',JSON.stringify({source:'0b248641a8bae631637ef85c7cded025f48f107d',pixelAI:'2198af831bc5036503400a41a884e16abeac8940'}));
console.log('Preserved PixelArcade and PixelAI built for /pixel-arcade/.');
