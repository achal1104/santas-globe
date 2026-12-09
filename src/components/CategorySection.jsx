
// import {CATS,CE,P} from '../data/products';
// import {useC} from '../context/ShopContext';

// export const Collections=()=>{const{go}=useC();return<div className="grid grid-cols-2 md:grid-cols-4 gap-4">{CATS.map((c,i)=><div key={c} onClick={()=>go("shop",{cat:i})} className="cursor-pointer bg-ww rounded-3xl p-5 text-center shadow hover:-translate-y-1 hover:bg-white transition"><div className="text-5xl">{CE[i]}</div><b className="block mt-2 text-sm">{c}</b><span className="text-xs text-fg">{P.filter(p=>p.c===i).length} items</span></div>)}</div>};

import {CATS,CE,P} from '../data/products';
import {useC} from '../context/ShopContext';

export const Collections=()=>{const{go}=useC();return<div className="grid grid-cols-2 md:grid-cols-4 gap-4">{CATS.map((c,i)=>P.some(p=>p.c===i)&&<div key={c} onClick={()=>go("shop",{cat:i})} className="cursor-pointer bg-ww rounded-3xl p-5 text-center shadow hover:-translate-y-1 hover:bg-white transition"><div className="text-5xl">{CE[i]}</div><b className="block mt-2 text-sm">{c}</b><span className="text-xs text-fg">{P.filter(p=>p.c===i).length} items</span></div>)}</div>};