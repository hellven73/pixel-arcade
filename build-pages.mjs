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

const patch=`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>PixelArcade updates</title><style>body{max-width:760px;margin:64px auto;padding:24px;background:#100c18;color:#f6eeff;font:16px/1.7 system-ui}a{color:#c6a1ff}</style><h1>PixelArcade updates</h1><h2>7 December 2026 · One Pixel ecosystem</h2><p>PixelArcade has a dedicated home. Your game library, purple interface and PixelAI stay together. PixelOS now brings Arcade, Study and Mail into one desktop and phone workspace.</p><p>Your existing accounts, favourites and settings are preserved. PixelStudy now uses a server-verified access password and a lock control.</p><a href="./">Back to PixelArcade</a></html>`;
await writeFile(out+'/arcade/patch-notes.html',patch);await writeFile(out+'/patch-notes.html',patch);
