import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const expected='e42a94ffa1c1fdaad7a8f46f4d32aad1057c5b4405ad905fb3ed6dbe0f64b96b';
let bytes;try{bytes=await readFile('site.tar.gz')}catch(error){if(error.code!=='ENOENT')throw error;const response=await fetch('https://raw.githubusercontent.com/hellven73/pixel/2198af831bc5036503400a41a884e16abeac8940/site.tar.gz',{signal:AbortSignal.timeout(90000)});if(!response.ok)throw Error('Could not load the preserved arcade release');bytes=Buffer.from(await response.arrayBuffer());}
if(createHash('sha256').update(bytes).digest('hex')!==expected)throw Error('Preserved arcade archive checksum mismatch');await writeFile('site.tar.gz',bytes);
