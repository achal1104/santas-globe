import {useState} from 'react';

import {fmt} from '../utils/format';
import {useTotals,useC} from '../context/ShopContext';
import {Btn} from '../components/ui';
import {Sec} from '../components/Section';
import {Summary} from '../components/OrderSummary';

export function Checkout(){const{cart,setCart,line,go,setCoupon}=useC();const T=useTotals();const[f,setF]=useState({name:"",email:"",phone:"",addr:"",city:"",pin:"",pay:"UPI"});const[ok,setOk]=useState(null);
const I=(k,l,t="text")=><input required type={t} placeholder={l} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} className="rounded-xl border p-2 w-full"/>;
if(ok)return<Sec t="Order Confirmed 🎉"><div className="bg-ww rounded-3xl p-8 text-center max-w-lg mx-auto"><div className="text-6xl bob">🎅</div><h3 className="font-d text-2xl my-2">Ho ho ho, thank you {ok.name}!</h3><p>Order <b>{ok.id}</b> · {fmt(ok.tot)} via {ok.pay}</p><p className="text-sm text-gray-500 my-2">Demo order — no real payment was processed. Estimated delivery in 3–6 days to {ok.city}.</p><Btn onClick={()=>go("home")}>Back to Home</Btn></div></Sec>;
if(!cart.length)return<Sec t="Checkout"><p className="text-center py-10">Your cart is empty. <a className="underline cursor-pointer" onClick={()=>go("shop")}>Shop now</a></p></Sec>;
return<Sec t="Checkout" sub="Demo checkout — no real payments"><form onSubmit={e=>{e.preventDefault();setOk({...f,tot:T.tot,id:"SG"+Date.now().toString().slice(-7)});setCart([]);setCoupon("")}} className="grid md:grid-cols-3 gap-6"><div className="md:col-span-2 bg-ww rounded-2xl p-4 grid sm:grid-cols-2 gap-3"><b className="sm:col-span-2">Customer information</b>{I("name","Full name")}{I("email","Email","email")}{I("phone","Phone","tel")}<span/><b className="sm:col-span-2">Delivery address</b><div className="sm:col-span-2">{I("addr","Street address")}</div>{I("city","City")}{I("pin","PIN code")}
<b className="sm:col-span-2">Payment method (demo)</b><div className="sm:col-span-2 flex gap-2 flex-wrap">{["UPI","Credit/Debit Card","Net Banking","Cash on Delivery"].map(m=><label key={m} className={`rounded-full border px-3 py-1 cursor-pointer ${f.pay===m?"bg-sr text-white":""}`}><input type="radio" className="hidden" checked={f.pay===m} onChange={()=>setF({...f,pay:m})}/>{m}</label>)}</div></div>
<Summary extra={<div className="text-sm grid gap-1">{cart.map(x=><div key={x.id} className="flex justify-between"><span>{line(x).e} {line(x).n} ×{x.q}</span><span>{fmt(line(x).p*x.q)}</span></div>)}</div>}><Btn className="w-full mt-3">Place Demo Order</Btn></Summary></form></Sec>}

