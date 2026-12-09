// Downloads real photos from Pexels (free API key: https://www.pexels.com/api/)
// Usage (PowerShell):  $env:PEXELS_KEY="your_key"; npm run images
import fs from 'node:fs';
import {P} from '../src/data/products.js';
const KEY=process.env.PEXELS_KEY;
if(!KEY){console.log('Set PEXELS_KEY first.');process.exit(1)}
// Optional: override the search text for a product id, e.g. {1:'christmas coffee mug red'}
const Q={};
const dir='public/images/products';fs.mkdirSync(dir,{recursive:true});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(const p of P){
  const q=Q[p.id]||`${p.n} christmas gift`;
  try{
    const r=await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=3&orientation=square`,{headers:{Authorization:KEY}});
    const j=await r.json();const ph=j.photos||[];
    if(!ph.length){console.log('no photo for',p.id,q);continue}
    for(let k=0;k<ph.length;k++){
      const b=Buffer.from(await (await fetch(ph[k].src.large)).arrayBuffer());
      fs.writeFileSync(`${dir}/${p.id}${['','-b','-c'][k]}.jpg`,b);
    }
    console.log('ok',p.id,p.n,ph.length,'photos');
  }catch(e){console.log('fail',p.id,e.message)}
  await sleep(400);
}
console.log('Done. Photos by Pexels contributors (pexels.com).');