// // import {useState} from 'react';

// // import {CATS,P} from '../data/products';
// // import {fmt} from '../utils/format';
// // import {Btn} from './ui';
// // import {Grid} from './ProductGrid';

// // export function Finder({compact}){const[f,setF]=useState({r:"Kids",b:2000,t:"Any",o:"Christmas"});const[res,setRes]=useState(null);
// // const RC={Kids:[4,6,0],Partner:[2,5,1],Friend:[3,5,6],Colleague:[3,6,2],Parents:[2,1,5]};
// // const find=()=>setRes(P.filter(p=>p.s<=f.b&&(f.t==="Any"||CATS[p.c]===f.t)).sort((a,b)=>(RC[f.r].includes(b.c)-RC[f.r].includes(a.c))||b.r-a.r).slice(0,8));
// // const S=({k,o,l})=><label className="text-sm font-semibold">{l}<select value={f[k]} onChange={e=>setF({...f,[k]:k==="b"?+e.target.value:e.target.value})} className="block w-full mt-1 rounded-xl p-2 text-black font-normal">{o.map(x=><option key={x} value={x}>{k==="b"?"Under "+fmt(x):x}</option>)}</select></label>;
// // return<div><div className="bg-white/10 rounded-3xl p-5 grid sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
// // <S l="Recipient" k="r" o={Object.keys(RC)}/><S l="Budget" k="b" o={[500,1000,2000,3000,5000]}/><S l="Gift type" k="t" o={["Any",...CATS]}/><S l="Occasion" k="o" o={["Christmas","Secret Santa","Office Party","Family Dinner"]}/>
// // <Btn c="bg-gd text-black" onClick={find}>Find My Gift</Btn></div>
// // {res&&<div className="mt-6 text-ww"><h3 className="font-d text-2xl mb-3">Your Curated Gift Suggestions</h3><div className="bg-cr rounded-3xl p-4 text-[#3b1a14]"><Grid list={res}/></div></div>}</div>}

// import {useState} from 'react';

// import {CATS,P} from '../data/products';
// import {fmt} from '../utils/format';
// import {Btn} from './ui';
// import {Grid} from './ProductGrid';

// export function Finder({compact}){const[f,setF]=useState({r:"Kids",b:2000,t:"Any",o:"Christmas"});const[res,setRes]=useState(null);
// const RC={Kids:[4,6,0],Partner:[2,5,1],Friend:[3,5,6],Colleague:[3,6,2],Parents:[2,1,5]};
// const find=()=>setRes(P.filter(p=>p.s<=f.b&&(f.t==="Any"||CATS[p.c]===f.t)).sort((a,b)=>(RC[f.r].includes(b.c)-RC[f.r].includes(a.c))||b.r-a.r).slice(0,8));
// const S=({k,o,l})=><label className="text-sm font-semibold">{l}<select value={f[k]} onChange={e=>setF({...f,[k]:k==="b"?+e.target.value:e.target.value})} className="block w-full mt-1 rounded-xl p-2 text-black font-normal">{o.map(x=><option key={x} value={x}>{k==="b"?"Under "+fmt(x):x}</option>)}</select></label>;
// return<div><div className="bg-white/10 rounded-3xl p-5 grid sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
// <S l="Recipient" k="r" o={Object.keys(RC)}/><S l="Budget" k="b" o={[500,1000,2000,3000,5000]}/><S l="Gift type" k="t" o={["Any",...CATS.filter((c,i)=>P.some(p=>p.c===i))]}/><S l="Occasion" k="o" o={["Christmas","Secret Santa","Office Party","Family Dinner"]}/>
// <Btn c="bg-gd text-black" onClick={find}>Find My Gift</Btn></div>
// {res&&<div className="mt-6 text-ww"><h3 className="font-d text-2xl mb-3">Your Curated Gift Suggestions</h3><div className="bg-cr rounded-3xl p-4 text-[#3b1a14]"><Grid list={res}/></div></div>}</div>}

import {useState} from 'react';

import {CATS,P} from '../data/products';
import {fmt} from '../utils/format';
import {Btn} from './ui';
import {Grid} from './ProductGrid';

export function Finder({compact}){const[f,setF]=useState({r:"Kids",b:400,t:"Any",o:"Christmas"});const[res,setRes]=useState(null);
const RC={Kids:[4,6,0],Partner:[2,5,1],Friend:[3,5,6],Colleague:[3,6,2],Parents:[2,1,5]};
const find=()=>setRes(P.filter(p=>p.s<=f.b&&(f.t==="Any"||CATS[p.c]===f.t)).sort((a,b)=>(RC[f.r].includes(b.c)-RC[f.r].includes(a.c))||b.r-a.r).slice(0,8));
const S=({k,o,l})=><label className="text-sm font-semibold">{l}<select value={f[k]} onChange={e=>setF({...f,[k]:k==="b"?+e.target.value:e.target.value})} className="block w-full mt-1 rounded-xl p-2 text-black font-normal">{o.map(x=><option key={x} value={x}>{k==="b"?"Under "+fmt(x):x}</option>)}</select></label>;
return<div><div className="bg-white/10 rounded-3xl p-5 grid sm:grid-cols-2 md:grid-cols-5 gap-3 items-end">
<S l="Recipient" k="r" o={Object.keys(RC)}/><S l="Budget" k="b" o={[250,300,350,400]}/><S l="Gift type" k="t" o={["Any",...CATS.filter((c,i)=>P.some(p=>p.c===i))]}/><S l="Occasion" k="o" o={["Christmas","Secret Santa","Office Party","Family Dinner"]}/>
<Btn c="bg-gd text-black" onClick={find}>Find My Gift</Btn></div>
{res&&<div className="mt-6 text-ww"><h3 className="font-d text-2xl mb-3">Your Curated Gift Suggestions</h3><div className="bg-cr rounded-3xl p-4 text-[#3b1a14]"><Grid list={res}/></div></div>}</div>}