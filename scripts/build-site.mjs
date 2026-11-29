// Builds the Medhaneeka Games website (games.medhaneekahealthcare.in) into site-dist/,
// with the playable Tile Rush web build at /tile-rush/play/.
import {cp,mkdir,rm} from 'node:fs/promises';
await rm('site-dist',{recursive:true,force:true});
await cp('website','site-dist',{recursive:true});
await mkdir('site-dist/tile-rush/play',{recursive:true});
for(const file of ['index.html','styles.css','src','public']) await cp(file,`site-dist/tile-rush/play/${file}`,{recursive:true});
console.log('Website written to site-dist/ (game at /tile-rush/play/)');
