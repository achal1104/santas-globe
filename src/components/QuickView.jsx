
// import {fmt} from '../utils/format';
// import {Stars,Btn} from './ui';
// import {useC} from '../context/ShopContext';

// export function QV(){const{qv,setQv,add,go}=useC();if(!qv)return null;return<div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={()=>setQv(null)}><div onClick={e=>e.stopPropagation()} className="bg-ww rounded-3xl p-5 max-w-sm w-full text-center"><img src={qv.img} alt={qv.n} className="rounded-2xl w-full aspect-square object-cover"/><h3 className="font-d text-2xl mt-2">{qv.n}</h3><Stars r={qv.r}/><p><b className="text-sr text-xl">{fmt(qv.s)}</b> <s className="text-gray-400">{fmt(qv.m)}</s></p><div className="flex gap-2 justify-center mt-3"><Btn onClick={()=>{add({id:qv.id,q:1});setQv(null)}}>Add to Cart</Btn><Btn c="bg-fg text-white" onClick={()=>{go("product",qv.id);setQv(null)}}>Details</Btn></div></div></div>}

import {fb} from './ui';

import {fmt} from '../utils/format';
import {Stars,Btn} from './ui';
import {useC} from '../context/ShopContext';

export function QV(){const{qv,setQv,add,go}=useC();if(!qv)return null;return<div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={()=>setQv(null)}><div onClick={e=>e.stopPropagation()} className="bg-ww rounded-3xl p-5 max-w-sm w-full text-center"><img onError={fb} src={qv.img} alt={qv.n} className="rounded-2xl w-full aspect-square object-cover"/><h3 className="font-d text-2xl mt-2">{qv.n}</h3><Stars r={qv.r}/><p><b className="text-sr text-xl">{fmt(qv.s)}</b> <s className="text-gray-400">{fmt(qv.m)}</s></p><div className="flex gap-2 justify-center mt-3"><Btn onClick={()=>{add({id:qv.id,q:1});setQv(null)}}>Add to Cart</Btn><Btn c="bg-fg text-white" onClick={()=>{go("product",qv.id);setQv(null)}}>Details</Btn></div></div></div>}