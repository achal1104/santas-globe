import {useMemo} from 'react';


export function Lights(){return<div className="flex justify-around bg-fg py-1 overflow-hidden">{Array.from({length:30}).map((_,i)=><i key={i} className="bulb" style={{background:["#B82013","#F5B75C","#fff","#4ade80"][i%4],animationDelay:i*.15+"s"}}/>)}</div>}
export function Snow(){const f=useMemo(()=>Array.from({length:22}).map((_,i)=>({l:Math.random()*100,s:8+Math.random()*14,d:8+Math.random()*10,y:-Math.random()*10})),[]);return<>{f.map((x,i)=><span key={i} className="snow" style={{left:x.l+"%",fontSize:x.s,animationDuration:x.d+"s",animationDelay:x.y+"s"}}>❄</span>)}</>}
