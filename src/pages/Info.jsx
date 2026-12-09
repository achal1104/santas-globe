import {useState} from 'react';

import {FAQ} from '../data/products';
import {Btn} from '../components/ui';
import {Sec} from '../components/Section';

export function Info({k}){const[o,setO]=useState(0);const[sent,setS]=useState(false);
if(k==="about")return<Sec t="About Us"><div className="bg-ww rounded-3xl p-6 max-w-3xl"><p>Santa's Globe is a small team of Christmas lovers curating festive gifts, décor and hampers. Our promise: every gift arrives with a little Christmas magic — beautifully packed, fairly priced and delivered on time.</p><div className="grid grid-cols-3 gap-3 text-center mt-5">{[["36+","Gifts"],["8","Collections"],["4.6★","Avg rating"]].map(([a,b])=><div key={b} className="bg-cr rounded-2xl p-3"><b className="text-2xl text-sr">{a}</b><div className="text-sm">{b}</div></div>)}</div></div></Sec>;
if(k==="faq")return<Sec t="FAQ"><div className="max-w-3xl grid gap-2">{FAQ.map(([q,a],i)=><div key={q} className="bg-ww rounded-2xl p-4 cursor-pointer" onClick={()=>setO(o===i?-1:i)}><b>{q}</b> <span className="float-right">{o===i?"−":"+"}</span>{o===i&&<p className="mt-2">{a}</p>}</div>)}</div></Sec>;
return<Sec t="Contact Us"><div className="grid md:grid-cols-2 gap-6"><div className="bg-ww rounded-3xl p-6"><p>📧 hello@santasglobe.example</p><p>📞 +91 00000 00000</p><p>📍 North Pole Lane, Pune, India</p></div>{sent?<div className="bg-ww rounded-3xl p-6 text-gd font-bold">Message sent! (demo)</div>:<form onSubmit={e=>{e.preventDefault();setS(true)}} className="bg-ww rounded-3xl p-6 grid gap-3"><input required placeholder="Name" className="rounded-xl border p-2"/><input required type="email" placeholder="Email" className="rounded-xl border p-2"/><textarea required placeholder="Message" className="rounded-xl border p-2"/><Btn>Send</Btn></form>}</div></Sec>}

