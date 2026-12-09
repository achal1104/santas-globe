// import {useState} from 'react';
// import {Menu,Heart,ShoppingCart,Search} from 'lucide-react';
// import {FAQ} from '../data/products';
// import {Lights} from './Decor';
// import {useC} from '../context/ShopContext';

// export function Navbar(){const{go,cart,wl,v}=useC();const[o,setO]=useState(false);const[q,setQ]=useState("");
// const L=[["Home","home"],["Shop","shop"],["Best Sellers","best"],["New","new"],["Categories","cats"],["Gift Finder","finder"],["Gift Box","box"]];
// return<header className="sticky top-0 z-30 bg-sr text-white" style={{paddingTop:"env(safe-area-inset-top,0px)"}}><div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
// <button className="md:hidden text-2xl" onClick={()=>setO(!o)}><Menu/></button>
// <b onClick={()=>go("home")} className="font-d text-xl cursor-pointer whitespace-nowrap">🎅 SANTA'S GLOBE</b>
// <nav className="hidden md:flex gap-4 text-sm ml-4">{L.map(([n,k])=><a key={k} onClick={()=>go(k)} className={`cursor-pointer hover:text-gd ${v===k?"text-gd":""}`}>{n}</a>)}</nav>
// <form className="ml-auto hidden sm:flex" onSubmit={e=>{e.preventDefault();go("shop",{q})}}><input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search gifts" className="rounded-l-full px-3 py-1 text-black w-40"/><button className="bg-gd text-black rounded-r-full px-3"><Search size={16}/></button></form>
// <button className="ml-auto sm:ml-0 text-lg" onClick={()=>go("wish")}><Heart size={20}/>{wl.length>0&&<sup>{wl.length}</sup>}</button>
// <button className="text-lg" onClick={()=>go("cart")}><ShoppingCart size={20}/><sup>{cart.reduce((a,c)=>a+c.q,0)}</sup></button></div>
// {o&&<div className="md:hidden px-4 pb-3 grid grid-cols-2 gap-2">{L.map(([n,k])=><a key={k} onClick={()=>{go(k);setO(false)}}>{n}</a>)}<a onClick={()=>{go("about");setO(false)}}>About</a><a onClick={()=>{go("faq");setO(false)}}>FAQ</a></div>}
// <Lights/></header>}

import {useState,useEffect} from 'react';
import {Menu,X,Heart,ShoppingCart,Search} from 'lucide-react';
import {Lights} from './Decor';
import {useC} from '../context/ShopContext';

const MAIN=[["Home","home"],["Shop","shop"],["Best Sellers","best"],["New Arrivals","new"],["Categories","cats"],["Gift Finder","finder"],["Gift Box","box"]];
const MORE=[["Wishlist","wish"],["About Us","about"],["Contact Us","contact"],["FAQ","faq"]];

function Badge({n}){return n>0?<span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 rounded-full bg-gd text-black text-[11px] font-bold flex items-center justify-center">{n}</span>:null}

export function Navbar(){
  const{go,cart,wl,v}=useC();
  const[o,setO]=useState(false);
  const[q,setQ]=useState("");
  const count=cart.reduce((a,c)=>a+c.q,0);
  useEffect(()=>{setO(false)},[v]);
  const nav=(k)=>{setO(false);go(k)};
  const search=(e)=>{e.preventDefault();setO(false);go("shop",{q})};
  const SearchBox=({cls=""})=>(
    <form className={`flex ${cls}`} onSubmit={search}>
      <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search gifts" className="min-w-0 flex-1 rounded-l-full px-4 py-2 text-black text-sm outline-none"/>
      <button aria-label="Search" className="bg-gd text-black rounded-r-full px-4"><Search size={16}/></button>
    </form>
  );
  return(
    <header className="sticky top-0 z-30 bg-sr text-white" style={{paddingTop:"env(safe-area-inset-top,0px)"}}>
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3">
        <button aria-label="Menu" className="lg:hidden" onClick={()=>setO(!o)}>{o?<X size={26}/>:<Menu size={26}/>}</button>
        <b onClick={()=>nav("home")} className="font-d text-lg sm:text-xl cursor-pointer whitespace-nowrap">🎅 SANTA'S GLOBE</b>
        <nav className="hidden lg:flex gap-4 text-sm ml-4">
          {MAIN.map(([n,k])=><a key={k} onClick={()=>nav(k)} className={`cursor-pointer whitespace-nowrap hover:text-gd ${v===k?"text-gd":""}`}>{n}</a>)}
        </nav>
        <SearchBox cls="ml-auto hidden sm:flex w-40 xl:w-52"/>
        <div className="ml-auto sm:ml-0 flex items-center gap-5">
          <button aria-label="Wishlist" className="relative" onClick={()=>nav("wish")}><Heart size={22}/><Badge n={wl.length}/></button>
          <button aria-label="Cart" className="relative" onClick={()=>nav("cart")}><ShoppingCart size={22}/><Badge n={count}/></button>
        </div>
      </div>
      {o&&(
        <div className="lg:hidden border-t border-white/20 bg-dr max-h-[75vh] overflow-y-auto">
          <div className="px-4 pt-3 sm:hidden"><SearchBox/></div>
          <ul className="px-4 py-2">
            {[...MAIN,...MORE].map(([n,k],i)=>(
              <li key={k} className={i===MAIN.length?"border-t-2 border-white/30 mt-1":""}>
                <a onClick={()=>nav(k)} className={`block py-3 border-b border-white/10 cursor-pointer ${v===k?"text-gd font-semibold":""}`}>{n}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      <Lights/>
    </header>
  );
}