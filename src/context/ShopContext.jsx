// import {useContext,createContext} from 'react';

// import {COUP} from '../data/products';

// export const Ctx=createContext();export const useC=()=>useContext(Ctx);
// export function useTotals(){const{cart,coupon,line}=useC();const sub=cart.reduce((a,c)=>a+line(c).p*c.q,0);const disc=coupon&&COUP[coupon]?COUP[coupon][1](sub):0;const ship=!cart.length||sub-disc>=1999||coupon==="FREESHIP"?0:99;return{sub,disc,ship,tot:sub-disc+ship}}
import {useContext,createContext} from 'react';

import {COUP} from '../data/products';

export const Ctx=createContext();export const useC=()=>useContext(Ctx);
export function useTotals(){const{cart,coupon,line}=useC();const sub=cart.reduce((a,c)=>a+line(c).p*c.q,0);const disc=coupon&&COUP[coupon]?COUP[coupon][1](sub):0;const ship=!cart.length||sub-disc>=999||coupon==="FREESHIP"?0:99;return{sub,disc,ship,tot:sub-disc+ship}}