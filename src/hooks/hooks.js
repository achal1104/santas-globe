import {useState,useEffect} from 'react';


export function useLS(k,d){const[v,s]=useState(()=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}});useEffect(()=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},[v]);return[v,s]}
export function useCount(){const[t,s]=useState(Date.now());useEffect(()=>{const i=setInterval(()=>s(Date.now()),1000);return()=>clearInterval(i)},[]);let d=Math.max(0,new Date("2026-12-25T00:00:00")-t);return[["Days",86400000],["Hrs",3600000],["Min",60000],["Sec",1000]].map(([l,m])=>{const v=Math.floor(d/m);d-=v*m;return[l,v]})}

