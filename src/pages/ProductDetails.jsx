// // // import {useState} from 'react';

// // // import {CATS,P} from '../data/products';
// // // import {fmt} from '../utils/format';
// // // import {Stars,Btn} from '../components/ui';
// // // import {Grid} from '../components/ProductGrid';
// // // import {Sec} from '../components/Section';
// // // import {useC} from '../context/ShopContext';

// // // export function Product({id}){const{add,tw,wl,go}=useC();const p=P.find(x=>x.id===id)||P[0];const[q,setQ]=useState(1);const[g,setG]=useState(0);const gal=[p.img,p.img.replace(".svg","-b.svg"),p.img.replace(".svg","-c.svg")];
// // // return<><Sec t={p.n} sub={CATS[p.c]}><div className="grid md:grid-cols-2 gap-8"><div><div className="rounded-3xl overflow-hidden aspect-square"><img src={gal[g]} alt={p.n} className="w-full h-full object-cover"/></div><div className="flex gap-2 mt-3">{gal.map((s,i)=><button key={i} onClick={()=>setG(i)} className={`w-16 h-16 rounded-2xl overflow-hidden ${g===i?"ring-4 ring-gd":""}`}><img src={s} alt="" className="w-full h-full object-cover"/></button>)}</div></div>
// // // <div><Stars r={p.r}/><div className="my-2"><b className="text-3xl text-sr">{fmt(p.s)}</b> <s className="text-gray-400">{fmt(p.m)}</s> <span className="bg-sr text-white rounded-full px-2 text-sm">{p.d}% OFF</span></div>
// // // <p className="mb-4">A festive {p.n.toLowerCase()} from our {CATS[p.c]} range — thoughtfully made to bring a little Christmas magic to your celebration.</p>
// // // <div className="flex items-center gap-3 mb-4"><div className="flex items-center bg-ww rounded-full"><button className="px-4 py-2" onClick={()=>setQ(Math.max(1,q-1))}>−</button><b>{q}</b><button className="px-4 py-2" onClick={()=>setQ(q+1)}>+</button></div><Btn onClick={()=>add({id:p.id,q})}>Add to Cart</Btn><Btn c="bg-gd text-black" onClick={()=>{add({id:p.id,q},true);go("checkout")}}>Buy Now</Btn><button className="text-2xl text-sr" onClick={()=>tw(p.id)}>{wl.includes(p.id)?"♥":"♡"}</button></div>
// // // <div className="bg-ww rounded-2xl p-4 text-sm grid gap-1"><b>Delivery information</b><span>🚚 Delivery in 3–6 days across India</span><span>🎁 Free delivery above ₹1,999, else ₹99</span><span>↩️ 7-day easy returns</span></div></div></div></Sec>
// // // <Sec t="Related Products"><Grid list={P.filter(x=>x.c===p.c&&x.id!==p.id).slice(0,4)}/></Sec></>}

// // import {fb} from '../components/ui';
// // import {useState} from 'react';

// // import {CATS,P} from '../data/products';
// // import {fmt} from '../utils/format';
// // import {Stars,Btn} from '../components/ui';
// // import {Grid} from '../components/ProductGrid';
// // import {Sec} from '../components/Section';
// // import {useC} from '../context/ShopContext';

// // export function Product({id}){const{add,tw,wl,go}=useC();const p=P.find(x=>x.id===id)||P[0];const[q,setQ]=useState(1);const[g,setG]=useState(0);const gal=[p.img,p.img.replace(".jpg","-b.jpg"),p.img.replace(".jpg","-c.jpg")];
// // return<><Sec t={p.n} sub={CATS[p.c]}><div className="grid md:grid-cols-2 gap-8"><div><div className="rounded-3xl overflow-hidden aspect-square"><img onError={fb} src={gal[g]} alt={p.n} className="w-full h-full object-cover"/></div><div className="flex gap-2 mt-3">{gal.map((s,i)=><button key={i} onClick={()=>setG(i)} className={`w-16 h-16 rounded-2xl overflow-hidden ${g===i?"ring-4 ring-gd":""}`}><img onError={fb} src={s} alt="" className="w-full h-full object-cover"/></button>)}</div></div>
// // <div><Stars r={p.r}/><div className="my-2"><b className="text-3xl text-sr">{fmt(p.s)}</b> <s className="text-gray-400">{fmt(p.m)}</s> <span className="bg-sr text-white rounded-full px-2 text-sm">{p.d}% OFF</span></div>
// // <p className="mb-4">A festive {p.n.toLowerCase()} from our {CATS[p.c]} range — thoughtfully made to bring a little Christmas magic to your celebration.</p>
// // <div className="flex items-center gap-3 mb-4"><div className="flex items-center bg-ww rounded-full"><button className="px-4 py-2" onClick={()=>setQ(Math.max(1,q-1))}>−</button><b>{q}</b><button className="px-4 py-2" onClick={()=>setQ(q+1)}>+</button></div><Btn onClick={()=>add({id:p.id,q})}>Add to Cart</Btn><Btn c="bg-gd text-black" onClick={()=>{add({id:p.id,q},true);go("checkout")}}>Buy Now</Btn><button className="text-2xl text-sr" onClick={()=>tw(p.id)}>{wl.includes(p.id)?"♥":"♡"}</button></div>
// // <div className="bg-ww rounded-2xl p-4 text-sm grid gap-1"><b>Delivery information</b><span>🚚 Delivery in 3–6 days across India</span><span>🎁 Free delivery above ₹1,999, else ₹99</span><span>↩️ 7-day easy returns</span></div></div></div></Sec>
// // <Sec t="Related Products"><Grid list={P.filter(x=>x.c===p.c&&x.id!==p.id).slice(0,4)}/></Sec></>}
// import {fb} from '../components/ui';
// import {useState} from 'react';

// import {CATS,P} from '../data/products';
// import {fmt} from '../utils/format';
// import {Stars,Btn} from '../components/ui';
// import {Grid} from '../components/ProductGrid';
// import {Sec} from '../components/Section';
// import {useC} from '../context/ShopContext';

// export function Product({id}){const{add,tw,wl,go}=useC();const p=P.find(x=>x.id===id)||P[0];const[q,setQ]=useState(1);const[g,setG]=useState(0);const gal=[0,1,2];const ZS=[{},{transform:"scale(1.7)",transformOrigin:"30% 30%"},{transform:"scale(1.7)",transformOrigin:"70% 70%"}];
// return<><Sec t={p.n} sub={CATS[p.c]}><div className="grid md:grid-cols-2 gap-8"><div><div className="rounded-3xl overflow-hidden aspect-square"><img onError={fb} src={p.img} alt={p.n} style={{...ZS[g],transition:"transform .4s"}} className="w-full h-full object-cover"/></div><div className="flex gap-2 mt-3">{gal.map((s,i)=><button key={i} onClick={()=>setG(i)} className={`w-16 h-16 rounded-2xl overflow-hidden ${g===i?"ring-4 ring-gd":""}`}><img onError={fb} src={p.img} alt="" style={ZS[i]} className="w-full h-full object-cover"/></button>)}</div></div>
// <div><Stars r={p.r}/><div className="my-2"><b className="text-3xl text-sr">{fmt(p.s)}</b> <s className="text-gray-400">{fmt(p.m)}</s> <span className="bg-sr text-white rounded-full px-2 text-sm">{p.d}% OFF</span></div>
// <p className="mb-4">A festive {p.n.toLowerCase()} from our {CATS[p.c]} range — thoughtfully made to bring a little Christmas magic to your celebration.</p>
// <div className="flex items-center gap-3 mb-4"><div className="flex items-center bg-ww rounded-full"><button className="px-4 py-2" onClick={()=>setQ(Math.max(1,q-1))}>−</button><b>{q}</b><button className="px-4 py-2" onClick={()=>setQ(q+1)}>+</button></div><Btn onClick={()=>add({id:p.id,q})}>Add to Cart</Btn><Btn c="bg-gd text-black" onClick={()=>{add({id:p.id,q},true);go("checkout")}}>Buy Now</Btn><button className="text-2xl text-sr" onClick={()=>tw(p.id)}>{wl.includes(p.id)?"♥":"♡"}</button></div>
// <div className="bg-ww rounded-2xl p-4 text-sm grid gap-1"><b>Delivery information</b><span>🚚 Delivery in 3–6 days across India</span><span>🎁 Free delivery above ₹1,999, else ₹99</span><span>↩️ 7-day easy returns</span></div></div></div></Sec>
// <Sec t="Related Products"><Grid list={P.filter(x=>x.id!==p.id).sort((a,b)=>(b.c===p.c)-(a.c===p.c)).slice(0,4)}/></Sec></>}
import {fb} from '../components/ui';
import {useState} from 'react';

import {CATS,P} from '../data/products';
import {fmt} from '../utils/format';
import {Stars,Btn} from '../components/ui';
import {Grid} from '../components/ProductGrid';
import {Sec} from '../components/Section';
import {useC} from '../context/ShopContext';

export function Product({id}){const{add,tw,wl,go}=useC();const p=P.find(x=>x.id===id)||P[0];const[q,setQ]=useState(1);const[g,setG]=useState(0);const gal=[0,1,2];const ZS=[{},{transform:"scale(1.7)",transformOrigin:"30% 30%"},{transform:"scale(1.7)",transformOrigin:"70% 70%"}];
return<><Sec t={p.n} sub={CATS[p.c]}><div className="grid md:grid-cols-2 gap-8"><div><div className="rounded-3xl overflow-hidden aspect-square"><img onError={fb} src={p.img} alt={p.n} style={{...ZS[g],transition:"transform .4s"}} className="w-full h-full object-cover"/></div><div className="flex gap-2 mt-3">{gal.map((s,i)=><button key={i} onClick={()=>setG(i)} className={`w-16 h-16 rounded-2xl overflow-hidden ${g===i?"ring-4 ring-gd":""}`}><img onError={fb} src={p.img} alt="" style={ZS[i]} className="w-full h-full object-cover"/></button>)}</div></div>
<div><Stars r={p.r}/><div className="my-2"><b className="text-3xl text-sr">{fmt(p.s)}</b> <s className="text-gray-400">{fmt(p.m)}</s> <span className="bg-sr text-white rounded-full px-2 text-sm">{p.d}% OFF</span></div>
<p className="mb-4">A festive {p.n.toLowerCase()} from our {CATS[p.c]} range — thoughtfully made to bring a little Christmas magic to your celebration.</p>
<div className="flex items-center gap-3 mb-4"><div className="flex items-center bg-ww rounded-full"><button className="px-4 py-2" onClick={()=>setQ(Math.max(1,q-1))}>−</button><b>{q}</b><button className="px-4 py-2" onClick={()=>setQ(q+1)}>+</button></div><Btn onClick={()=>add({id:p.id,q})}>Add to Cart</Btn><Btn c="bg-gd text-black" onClick={()=>{add({id:p.id,q},true);go("checkout")}}>Buy Now</Btn><button className="text-2xl text-sr" onClick={()=>tw(p.id)}>{wl.includes(p.id)?"♥":"♡"}</button></div>
<div className="bg-ww rounded-2xl p-4 text-sm grid gap-1"><b>Delivery information</b><span>🚚 Delivery in 3–6 days across India</span><span>🎁 Free delivery above ₹999, else ₹99</span><span>↩️ 7-day easy returns</span></div></div></div></Sec>
<Sec t="Related Products"><Grid list={P.filter(x=>x.id!==p.id).sort((a,b)=>(b.c===p.c)-(a.c===p.c)).slice(0,4)}/></Sec></>}