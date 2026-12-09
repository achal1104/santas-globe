
import {useC} from '../context/ShopContext';

export function Footer(){const{go}=useC();return<footer className="bg-fg text-white px-4 py-10"><div className="max-w-6xl mx-auto grid sm:grid-cols-3 gap-6"><div><b className="font-d text-xl">🎅 SANTA'S GLOBE</b><p className="text-sm opacity-80 mt-2">Make Every Gift a Little Christmas Magic!</p></div>
<div className="text-sm grid gap-1"><b>Shop</b>{[["Shop All","shop"],["Best Sellers","best"],["New Arrivals","new"],["Wishlist","wish"]].map(([n,k])=><a key={k} className="cursor-pointer" onClick={()=>go(k)}>{n}</a>)}</div>
<div className="text-sm grid gap-1"><b>Help</b>{[["About Us","about"],["Contact Us","contact"],["FAQ","faq"]].map(([n,k])=><a key={k} className="cursor-pointer" onClick={()=>go(k)}>{n}</a>)}</div></div><p className="text-center text-xs opacity-60 mt-6">© 2026 Santa's Globe · Demo store, no real payments</p></footer>}

