import {useState} from 'react';
import {Menu,Heart,ShoppingCart,Search} from 'lucide-react';
import {FAQ} from '../data/products';
import {Lights} from './Decor';
import {useC} from '../context/ShopContext';

export function Navbar(){const{go,cart,wl,v}=useC();const[o,setO]=useState(false);const[q,setQ]=useState("");
const L=[["Home","home"],["Shop","shop"],["Best Sellers","best"],["New","new"],["Categories","cats"],["Gift Finder","finder"],["Gift Box","box"]];
return<header className="sticky top-0 z-30 bg-sr text-white" style={{paddingTop:"env(safe-area-inset-top,0px)"}}><div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
<button className="md:hidden text-2xl" onClick={()=>setO(!o)}><Menu/></button>
<b onClick={()=>go("home")} className="font-d text-xl cursor-pointer whitespace-nowrap">🎅 SANTA'S GLOBE</b>
<nav className="hidden md:flex gap-4 text-sm ml-4">{L.map(([n,k])=><a key={k} onClick={()=>go(k)} className={`cursor-pointer hover:text-gd ${v===k?"text-gd":""}`}>{n}</a>)}</nav>
<form className="ml-auto hidden sm:flex" onSubmit={e=>{e.preventDefault();go("shop",{q})}}><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search gifts" className="rounded-l-full px-3 py-1 text-black w-40"/><button className="bg-gd text-black rounded-r-full px-3"><Search size={16}/></button></form>
<button className="ml-auto sm:ml-0 text-lg" onClick={()=>go("wish")}><Heart size={20}/>{wl.length>0&&<sup>{wl.length}</sup>}</button>
<button className="text-lg" onClick={()=>go("cart")}><ShoppingCart size={20}/><sup>{cart.reduce((a,c)=>a+c.q,0)}</sup></button></div>
{o&&<div className="md:hidden px-4 pb-3 grid grid-cols-2 gap-2">{L.map(([n,k])=><a key={k} onClick={()=>{go(k);setO(false)}}>{n}</a>)}<a onClick={()=>{go("about");setO(false)}}>About</a><a onClick={()=>{go("faq");setO(false)}}>FAQ</a></div>}
<Lights/></header>}

