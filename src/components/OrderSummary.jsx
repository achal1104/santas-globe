
import {COUP} from '../data/products';
import {fmt} from '../utils/format';
import {useTotals,useC} from '../context/ShopContext';

export function Summary({extra,children}){const{coupon}=useC();const T=useTotals();const R=([a,b,c])=><div key={a} className={`flex justify-between ${c?"font-bold text-lg border-t pt-2":""}`}><span>{a}</span><span>{b}</span></div>;
return<div className="bg-ww rounded-2xl p-4 h-fit grid gap-1"><b className="text-lg">Order Summary</b>{extra}{coupon&&<p className="text-xs text-fg">Coupon {coupon}: {COUP[coupon][0]}</p>}{[["Subtotal",fmt(T.sub)],["Coupon discount","−"+fmt(T.disc)],["Delivery",T.ship?fmt(T.ship):"FREE"],["Payable",fmt(T.tot),1]].map(R)}{children}</div>}
