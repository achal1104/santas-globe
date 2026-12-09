// import {useState} from 'react';

// import {P,BOX,WRAP,RIB} from '../data/products';
// import {fmt} from '../utils/format';
// import {Btn} from '../components/ui';
// import {Sec} from '../components/Section';
// import {useC} from '../context/ShopContext';

// export function Box(){const{add,go}=useC();const[b,setB]=useState(0);const[items,setItems]=useState([]);const[w,setW]=useState("Red");const[r,setR]=useState("Gold");const[ex,setEx]=useState([]);const[msg,setMsg]=useState("");const[nm,setNm]=useState("");
// const pool=P.filter(p=>[2,3,4,5,6].includes(p.c)&&p.s<=900);const tog=(a,s,x)=>s(a.includes(x)?a.filter(y=>y!==x):[...a,x]);
// const total=BOX[b].p+items.reduce((a,id)=>a+P[id-1].s,0)+ex.reduce((a,x)=>a+(x==="Chocolates"?199:399),0);
// const Chip=({on,...p})=><button {...p} className={`btn rounded-full px-3 py-1 text-sm border ${on?"bg-sr text-white border-sr":"bg-ww"}`}/>;
// const addBox=()=>{if(!nm)return alert("Please enter the recipient's name");add({id:"box"+Date.now(),q:1,c:{n:`Custom ${BOX[b].n} for ${nm}`,p:total,e:"🎁"}});go("cart")};
// return<Sec t="Build Your Own Gift Box" sub="Design it, preview it, send it"><div className="grid md:grid-cols-2 gap-6">
// <div className="bg-ww rounded-3xl p-5 grid gap-4"><div><b>1. Box</b><div className="flex gap-2 flex-wrap mt-1">{BOX.map((x,i)=><Chip key={x.n} on={b===i} onClick={()=>setB(i)}>{x.n} {fmt(x.p)}</Chip>)}</div></div>
// <div><b>2. Products</b><div className="flex gap-2 flex-wrap mt-1">{pool.map(p=><Chip key={p.id} on={items.includes(p.id)} onClick={()=>tog(items,setItems,p.id)}>{p.e} {p.n} {fmt(p.s)}</Chip>)}</div></div>
// <div><b>3. Wrapping</b><div className="flex gap-2 mt-1">{Object.keys(WRAP).map(x=><Chip key={x} on={w===x} onClick={()=>setW(x)}>{x}</Chip>)}</div></div>
// <div><b>4. Ribbon</b><div className="flex gap-2 mt-1">{Object.keys(RIB).map(x=><Chip key={x} on={r===x} onClick={()=>setR(x)}>{x}</Chip>)}</div></div>
// <div><b>5. Extras</b><div className="flex gap-2 mt-1">{[["Chocolates","🍫 Chocolates +₹199"],["Teddy","🧸 Teddy Bear +₹399"]].map(([k,l])=><Chip key={k} on={ex.includes(k)} onClick={()=>tog(ex,setEx,k)}>{l}</Chip>)}</div></div>
// <input value={nm} onChange={e=>setNm(e.target.value)} placeholder="Recipient's name" className="rounded-xl border p-2"/><textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Personal message" maxLength={120} className="rounded-xl border p-2"/></div>
// <div className="bg-fg text-white rounded-3xl p-5 text-center"><b className="text-xl">Preview</b>
// <div className="mx-auto my-4 w-56 h-48 rounded-2xl relative flex items-center justify-center text-5xl shadow-xl" style={{background:WRAP[w]}}><div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2" style={{background:RIB[r]}}/><div className="absolute inset-x-0 top-1/2 h-6" style={{background:RIB[r]}}/><span className="relative">🎀</span></div>
// <div className="text-3xl">{items.map(i=>P[i-1].e).join(" ")}{ex.includes("Chocolates")&&"🍫"}{ex.includes("Teddy")&&"🧸"}</div>
// <p className="italic mt-2">{nm?`To: ${nm}`:"To: …"}</p><p className="min-h-6">“{msg||"Your message here"}”</p>
// <p className="text-3xl font-bold text-gd my-3">{fmt(total)}</p><Btn c="bg-gd text-black" onClick={addBox}>Add Gift Box to Cart</Btn></div></div></Sec>}

import {useState} from 'react';

import {P,BOX,WRAP,RIB} from '../data/products';
import {fmt} from '../utils/format';
import {Btn} from '../components/ui';
import {Sec} from '../components/Section';
import {useC} from '../context/ShopContext';

export function Box(){const{add,go}=useC();const[b,setB]=useState(0);const[items,setItems]=useState([]);const[w,setW]=useState("Red");const[r,setR]=useState("Gold");const[ex,setEx]=useState([]);const[msg,setMsg]=useState("");const[nm,setNm]=useState("");
const pool=P.filter(p=>p.s<=1500);const tog=(a,s,x)=>s(a.includes(x)?a.filter(y=>y!==x):[...a,x]);
const total=BOX[b].p+items.reduce((a,id)=>a+P[id-1].s,0)+ex.reduce((a,x)=>a+(x==="Chocolates"?199:399),0);
const Chip=({on,...p})=><button {...p} className={`btn rounded-full px-3 py-1 text-sm border ${on?"bg-sr text-white border-sr":"bg-ww"}`}/>;
const addBox=()=>{if(!nm)return alert("Please enter the recipient's name");add({id:"box"+Date.now(),q:1,c:{n:`Custom ${BOX[b].n} for ${nm}`,p:total,e:"🎁"}});go("cart")};
return<Sec t="Build Your Own Gift Box" sub="Design it, preview it, send it"><div className="grid md:grid-cols-2 gap-6">
<div className="bg-ww rounded-3xl p-5 grid gap-4"><div><b>1. Box</b><div className="flex gap-2 flex-wrap mt-1">{BOX.map((x,i)=><Chip key={x.n} on={b===i} onClick={()=>setB(i)}>{x.n} {fmt(x.p)}</Chip>)}</div></div>
<div><b>2. Products</b><div className="flex gap-2 flex-wrap mt-1">{pool.map(p=><Chip key={p.id} on={items.includes(p.id)} onClick={()=>tog(items,setItems,p.id)}>{p.e} {p.n} {fmt(p.s)}</Chip>)}</div></div>
<div><b>3. Wrapping</b><div className="flex gap-2 mt-1">{Object.keys(WRAP).map(x=><Chip key={x} on={w===x} onClick={()=>setW(x)}>{x}</Chip>)}</div></div>
<div><b>4. Ribbon</b><div className="flex gap-2 mt-1">{Object.keys(RIB).map(x=><Chip key={x} on={r===x} onClick={()=>setR(x)}>{x}</Chip>)}</div></div>
<div><b>5. Extras</b><div className="flex gap-2 mt-1">{[["Chocolates","🍫 Chocolates +₹199"],["Teddy","🧸 Teddy Bear +₹399"]].map(([k,l])=><Chip key={k} on={ex.includes(k)} onClick={()=>tog(ex,setEx,k)}>{l}</Chip>)}</div></div>
<input value={nm} onChange={e=>setNm(e.target.value)} placeholder="Recipient's name" className="rounded-xl border p-2"/><textarea value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Personal message" maxLength={120} className="rounded-xl border p-2"/></div>
<div className="bg-fg text-white rounded-3xl p-5 text-center"><b className="text-xl">Preview</b>
<div className="mx-auto my-4 w-56 h-48 rounded-2xl relative flex items-center justify-center text-5xl shadow-xl" style={{background:WRAP[w]}}><div className="absolute inset-y-0 left-1/2 w-6 -translate-x-1/2" style={{background:RIB[r]}}/><div className="absolute inset-x-0 top-1/2 h-6" style={{background:RIB[r]}}/><span className="relative">🎀</span></div>
<div className="text-3xl">{items.map(i=>P[i-1].e).join(" ")}{ex.includes("Chocolates")&&"🍫"}{ex.includes("Teddy")&&"🧸"}</div>
<p className="italic mt-2">{nm?`To: ${nm}`:"To: …"}</p><p className="min-h-6">“{msg||"Your message here"}”</p>
<p className="text-3xl font-bold text-gd my-3">{fmt(total)}</p><Btn c="bg-gd text-black" onClick={addBox}>Add Gift Box to Cart</Btn></div></div></Sec>}