// import {useState} from 'react';

// import {COUP} from '../data/products';
// import {fmt} from '../utils/format';
// import {useTotals,useC} from '../context/ShopContext';
// import {Btn} from '../components/ui';
// import {Sec} from '../components/Section';
// import {Summary} from '../components/OrderSummary';

// export function Cart(){const{cart,setCart,line,go,coupon,setCoupon}=useC();const[c,setC]=useState("");const T=useTotals();const upd=(id,d)=>setCart(cart.map(x=>x.id===id?{...x,q:Math.max(1,x.q+d)}:x));
// if(!cart.length)return<Sec t="Your Cart"><div className="text-center py-10"><div className="text-6xl">🛒</div><p className="my-3">Your cart is empty.</p><Btn onClick={()=>go("shop")}>Start Shopping</Btn></div></Sec>;
// return<Sec t="Your Cart"><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-2 grid gap-3">{cart.map(x=>{const l=line(x);return<div key={x.id} className="bg-ww rounded-2xl p-3 flex items-center gap-3">{l.i?<img src={l.i} alt="" className="w-16 h-16 rounded-xl object-cover"/>:<div className="text-5xl">{l.e}</div>}<div className="flex-1"><b>{l.n}</b><div className="text-sr font-bold">{fmt(l.p)}</div></div><div className="flex items-center"><button className="px-3" onClick={()=>upd(x.id,-1)}>−</button><b>{x.q}</b><button className="px-3" onClick={()=>upd(x.id,1)}>+</button></div><b className="w-20 text-right">{fmt(l.p*x.q)}</b><button onClick={()=>setCart(cart.filter(y=>y.id!==x.id))}>🗑️</button></div>})}</div>
// <Summary extra={<div className="flex gap-2 mb-2"><input value={c} onChange={e=>setC(e.target.value.toUpperCase())} placeholder="Coupon code" className="rounded-xl border p-2 flex-1 min-w-0"/><Btn onClick={()=>COUP[c]?setCoupon(c):alert("Invalid coupon. Try XMAS10, SANTA20 or FREESHIP")}>Apply</Btn></div>}><Btn className="w-full mt-3" onClick={()=>go("checkout")}>Checkout</Btn></Summary></div></Sec>}
import {fb} from '../components/ui';
import {useState} from 'react';

import {COUP} from '../data/products';
import {fmt} from '../utils/format';
import {useTotals,useC} from '../context/ShopContext';
import {Btn} from '../components/ui';
import {Sec} from '../components/Section';
import {Summary} from '../components/OrderSummary';

export function Cart(){const{cart,setCart,line,go,coupon,setCoupon}=useC();const[c,setC]=useState("");const T=useTotals();const upd=(id,d)=>setCart(cart.map(x=>x.id===id?{...x,q:Math.max(1,x.q+d)}:x));
if(!cart.length)return<Sec t="Your Cart"><div className="text-center py-10"><div className="text-6xl">🛒</div><p className="my-3">Your cart is empty.</p><Btn onClick={()=>go("shop")}>Start Shopping</Btn></div></Sec>;
return<Sec t="Your Cart"><div className="grid md:grid-cols-3 gap-6"><div className="md:col-span-2 grid gap-3">{cart.map(x=>{const l=line(x);return<div key={x.id} className="bg-ww rounded-2xl p-3 flex items-center gap-3">{l.i?<img onError={fb} src={l.i} alt="" className="w-16 h-16 rounded-xl object-cover"/>:<div className="text-5xl">{l.e}</div>}<div className="flex-1"><b>{l.n}</b><div className="text-sr font-bold">{fmt(l.p)}</div></div><div className="flex items-center"><button className="px-3" onClick={()=>upd(x.id,-1)}>−</button><b>{x.q}</b><button className="px-3" onClick={()=>upd(x.id,1)}>+</button></div><b className="w-20 text-right">{fmt(l.p*x.q)}</b><button onClick={()=>setCart(cart.filter(y=>y.id!==x.id))}>🗑️</button></div>})}</div>
<Summary extra={<div className="flex gap-2 mb-2"><input value={c} onChange={e=>setC(e.target.value.toUpperCase())} placeholder="Coupon code" className="rounded-xl border p-2 flex-1 min-w-0"/><Btn onClick={()=>COUP[c]?setCoupon(c):alert("Invalid coupon. Try XMAS10, SANTA20 or FREESHIP")}>Apply</Btn></div>}><Btn className="w-full mt-3" onClick={()=>go("checkout")}>Checkout</Btn></Summary></div></Sec>}