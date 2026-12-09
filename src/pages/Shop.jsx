// // import {useState} from 'react';

// // import {CATS,P} from '../data/products';
// // import {fmt} from '../utils/format';
// // import {Grid} from '../components/ProductGrid';
// // import {Sec} from '../components/Section';
// // import {Collections} from '../components/CategorySection';
// // import {useC} from '../context/ShopContext';

// // export function Shop({init={},title="Shop All",base=P}){const[q,setQ]=useState(init.q||"");const[cat,setCat]=useState(init.cat??-1);const[max,setMax]=useState(3000);const[sort,setSort]=useState(init.sort||"pop");
// // const list=base.filter(p=>(cat<0||p.c===cat)&&p.s<=max&&p.n.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==="lo"?a.s-b.s:sort==="hi"?b.s-a.s:b.pop-a.pop);
// // return<Sec t={title} sub={`${list.length} gifts`}><div className="bg-ww rounded-3xl p-4 mb-5 grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
// // <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products" className="rounded-xl border p-2"/>
// // <select value={cat} onChange={e=>setCat(+e.target.value)} className="rounded-xl border p-2"><option value={-1}>All categories</option>{CATS.map((c,i)=><option key={c} value={i}>{c}</option>)}</select>
// // <label>Max price {fmt(max)}<input type="range" min="300" max="3000" step="100" value={max} onChange={e=>setMax(+e.target.value)} className="w-full"/></label>
// // <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl border p-2"><option value="pop">Popularity</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option></select></div><Grid list={list}/></Sec>}
// // export function Cats(){const{go}=useC();return<Sec t="Categories" sub="Pick a collection"><Collections/></Sec>}

// import {useState} from 'react';

// import {CATS,P} from '../data/products';
// import {fmt} from '../utils/format';
// import {Grid} from '../components/ProductGrid';
// import {Sec} from '../components/Section';
// import {Collections} from '../components/CategorySection';
// import {useC} from '../context/ShopContext';

// export function Shop({init={},title="Shop All",base=P}){const[q,setQ]=useState(init.q||"");const[cat,setCat]=useState(init.cat??-1);const[max,setMax]=useState(5000);const[sort,setSort]=useState(init.sort||"pop");
// const list=base.filter(p=>(cat<0||p.c===cat)&&p.s<=max&&p.n.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==="lo"?a.s-b.s:sort==="hi"?b.s-a.s:b.pop-a.pop);
// return<Sec t={title} sub={`${list.length} gifts`}><div className="bg-ww rounded-3xl p-4 mb-5 grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
// <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products" className="rounded-xl border p-2"/>
// <select value={cat} onChange={e=>setCat(+e.target.value)} className="rounded-xl border p-2"><option value={-1}>All categories</option>{CATS.map((c,i)=>P.some(p=>p.c===i)&&<option key={c} value={i}>{c}</option>)}</select>
// <label>Max price {fmt(max)}<input type="range" min="300" max="5000" step="100" value={max} onChange={e=>setMax(+e.target.value)} className="w-full"/></label>
// <select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl border p-2"><option value="pop">Popularity</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option></select></div><Grid list={list}/></Sec>}
// export function Cats(){const{go}=useC();return<Sec t="Categories" sub="Pick a collection"><Collections/></Sec>}

import {useState} from 'react';

import {CATS,P} from '../data/products';
import {fmt} from '../utils/format';
import {Grid} from '../components/ProductGrid';
import {Sec} from '../components/Section';
import {Collections} from '../components/CategorySection';
import {useC} from '../context/ShopContext';

export function Shop({init={},title="Shop All",base=P}){const[q,setQ]=useState(init.q||"");const[cat,setCat]=useState(init.cat??-1);const[max,setMax]=useState(500);const[sort,setSort]=useState(init.sort||"pop");
const list=base.filter(p=>(cat<0||p.c===cat)&&p.s<=max&&p.n.toLowerCase().includes(q.toLowerCase())).sort((a,b)=>sort==="lo"?a.s-b.s:sort==="hi"?b.s-a.s:b.pop-a.pop);
return<Sec t={title} sub={`${list.length} gifts`}><div className="bg-ww rounded-3xl p-4 mb-5 grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm">
<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search products" className="rounded-xl border p-2"/>
<select value={cat} onChange={e=>setCat(+e.target.value)} className="rounded-xl border p-2"><option value={-1}>All categories</option>{CATS.map((c,i)=>P.some(p=>p.c===i)&&<option key={c} value={i}>{c}</option>)}</select>
<label>Max price {fmt(max)}<input type="range" min="150" max="500" step="50" value={max} onChange={e=>setMax(+e.target.value)} className="w-full"/></label>
<select value={sort} onChange={e=>setSort(e.target.value)} className="rounded-xl border p-2"><option value="pop">Popularity</option><option value="lo">Price: Low to High</option><option value="hi">Price: High to Low</option></select></div><Grid list={list}/></Sec>}
export function Cats(){const{go}=useC();return<Sec t="Categories" sub="Pick a collection"><Collections/></Sec>}