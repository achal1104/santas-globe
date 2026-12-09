
// // import {CATS} from '../data/products';
// // import {fmt} from '../utils/format';
// // import {Stars,Btn} from './ui';
// // import {useC} from '../context/ShopContext';

// // export function Card({p}){const{add,wl,tw,go,setQv}=useC();return(
// // <div className="bg-ww rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-3 relative flex flex-col">
// // <button aria-label="wishlist" onClick={()=>tw(p.id)} className="absolute right-4 top-4 z-10 text-xl text-sr">{wl.includes(p.id)?"♥":"♡"}</button>
// // <span className="absolute left-4 top-4 z-10 bg-sr text-white text-xs rounded-full px-2 py-1">-{p.d}%</span>
// // <div onClick={()=>go("product",p.id)} className="cursor-pointer rounded-2xl overflow-hidden aspect-square hover:scale-[1.03] transition"><img src={p.img} alt={p.n} loading="lazy" className="w-full h-full object-cover"/></div>
// // <div className="text-xs text-fg mt-2">{CATS[p.c]}</div>
// // <h3 className="font-semibold leading-tight">{p.n}</h3><Stars r={p.r}/>
// // <div className="mt-1"><b className="text-sr text-lg">{fmt(p.s)}</b> <s className="text-gray-400 text-sm">{fmt(p.m)}</s></div>
// // <div className="flex gap-2 mt-2"><Btn className="flex-1 text-sm" onClick={()=>add({id:p.id,q:1})}>Add to Cart</Btn><Btn c="bg-fg text-white" className="text-sm" onClick={()=>setQv(p)}>Quick View</Btn></div></div>)}
// import {fb} from './ui';

// import {CATS} from '../data/products';
// import {fmt} from '../utils/format';
// import {Stars,Btn} from './ui';
// import {useC} from '../context/ShopContext';

// export function Card({p}){const{add,wl,tw,go,setQv}=useC();return(
// <div className="bg-ww rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-3 relative flex flex-col">
// <button aria-label="wishlist" onClick={()=>tw(p.id)} className="absolute right-4 top-4 z-10 text-xl text-sr">{wl.includes(p.id)?"♥":"♡"}</button>
// <span className="absolute left-4 top-4 z-10 bg-sr text-white text-xs rounded-full px-2 py-1">-{p.d}%</span>
// <div onClick={()=>go("product",p.id)} className="cursor-pointer rounded-2xl overflow-hidden aspect-square hover:scale-[1.03] transition"><img onError={fb} src={p.img} alt={p.n} loading="lazy" className="w-full h-full object-cover"/></div>
// <div className="text-xs text-fg mt-2">{CATS[p.c]}</div>
// <h3 className="font-semibold leading-tight">{p.n}</h3><Stars r={p.r}/>
// <div className="mt-1"><b className="text-sr text-lg">{fmt(p.s)}</b> <s className="text-gray-400 text-sm">{fmt(p.m)}</s></div>
// <div className="flex gap-2 mt-2"><Btn className="flex-1 text-sm" onClick={()=>add({id:p.id,q:1})}>Add to Cart</Btn><Btn c="bg-fg text-white" className="text-sm" onClick={()=>setQv(p)}>Quick View</Btn></div></div>)}

import {fb} from './ui';

import {CATS} from '../data/products';
import {fmt} from '../utils/format';
import {Stars,Btn} from './ui';
import {useC} from '../context/ShopContext';

export function Card({p}){const{add,wl,tw,go,setQv}=useC();return(
<div className="bg-ww rounded-3xl shadow-md hover:shadow-xl hover:-translate-y-1 transition p-3 relative flex flex-col">
<button aria-label="wishlist" onClick={()=>tw(p.id)} className="absolute right-4 top-4 z-10 text-xl text-sr">{wl.includes(p.id)?"♥":"♡"}</button>
<span className="absolute left-4 top-4 z-10 bg-sr text-white text-xs rounded-full px-2 py-1">-{p.d}%</span>
<div onClick={()=>go("product",p.id)} className="cursor-pointer rounded-2xl overflow-hidden aspect-square hover:scale-[1.03] transition"><img onError={fb} src={p.img} alt={p.n} loading="lazy" className="w-full h-full object-cover"/></div>
<div className="text-xs text-fg mt-2">{CATS[p.c]}</div>
<h3 className="font-semibold leading-tight">{p.n}</h3><Stars r={p.r}/>
<div className="mt-1"><b className="text-sr text-lg">{fmt(p.s)}</b> <s className="text-gray-400 text-sm">{fmt(p.m)}</s></div>
<div className="flex flex-col sm:flex-row gap-2 mt-auto pt-2"><Btn className="flex-1 text-sm !px-3 !py-2 whitespace-nowrap" onClick={()=>add({id:p.id,q:1})}>Add to Cart</Btn><Btn c="bg-fg text-white" className="flex-1 text-sm !px-3 !py-2 whitespace-nowrap" onClick={()=>setQv(p)}>Quick View</Btn></div></div>)}