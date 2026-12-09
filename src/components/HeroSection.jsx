
import {useCount} from '../hooks/hooks';
import {Btn} from './ui';
import {useC} from '../context/ShopContext';

export function Hero(){const{go}=useC();const c=useCount();return<section className="bg-gradient-to-br from-sr to-dr text-white px-4 py-12 overflow-hidden"><div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
<div><p className="text-gd tracking-widest text-sm">✦ FESTIVE COLLECTION 2026 ✦</p><h1 className="font-d text-5xl md:text-7xl font-bold leading-none my-3">SANTA'S <span className="text-gd">GLOBE</span></h1>
<p className="text-xl italic mb-5">Make Every Gift a Little Christmas Magic!</p>
<div className="flex gap-3 flex-wrap mb-6"><Btn c="bg-gd text-black" onClick={()=>go("shop")}>Shop Now</Btn><Btn c="bg-white/15 border border-white" onClick={()=>go("finder")}>Find a Gift</Btn></div>
<div className="flex gap-2">{c.map(([l,v])=><div key={l} className="bg-white/15 rounded-2xl w-16 py-2 text-center"><b className="text-2xl">{String(v).padStart(2,"0")}</b><div className="text-xs">{l}</div></div>)}</div><p className="text-xs mt-1 opacity-80">until Christmas</p></div>
<div className="relative h-72 md:h-96 flex items-center justify-center"><div className="absolute w-64 h-64 md:w-80 md:h-80 rounded-full bg-cr/90"/><div className="bob text-[9rem] md:text-[12rem] relative">🎅</div><span className="absolute left-4 bottom-6 text-5xl bob">🎁</span><span className="absolute right-4 top-6 text-5xl bob">🦌</span></div></div></section>}

