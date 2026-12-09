import {useState} from 'react';

import {Btn} from './ui';

export function Newsletter(){const[e,setE]=useState("");const[ok,setOk]=useState(false);return<section className="bg-sr text-white py-10 px-4 text-center"><h2 className="font-d text-3xl">Join Santa's Nice List 🎄</h2><p className="mb-4">Get gift ideas and early deals.</p>
{ok?<p className="text-gd font-bold">Thanks! You're on the list. (demo)</p>:<form className="flex gap-2 justify-center flex-wrap" onSubmit={x=>{x.preventDefault();setOk(true)}}><input required type="email" value={e} onChange={x=>setE(x.target.value)} placeholder="you@email.com" className="rounded-full px-4 py-2 text-black w-64"/><Btn c="bg-gd text-black">Subscribe</Btn></form>}</section>}
