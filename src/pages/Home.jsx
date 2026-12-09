
// import {P} from '../data/products';
// import {Btn} from '../components/ui';
// import {Grid} from '../components/ProductGrid';
// import {Sec} from '../components/Section';
// import {Hero} from '../components/HeroSection';
// import {Collections} from '../components/CategorySection';
// import {Finder} from '../components/GiftFinder';
// import {Newsletter} from '../components/Newsletter';
// import {useC} from '../context/ShopContext';

// export function Home(){const{go}=useC();const top=[...P].sort((a,b)=>b.pop-a.pop).slice(0,8);
// return<><Hero/>
// <Sec t="Best Sellers" sub="Loved by Santa's helpers" act={<Btn onClick={()=>go("best")}>View all</Btn>}><Grid list={top}/></Sec>
// <Sec t="Explore Our Festive Collections"><Collections/></Sec>
// <Sec dark t="Find the Perfect Christmas Gift" sub="Tell us who it's for"><Finder/></Sec>
// <Sec t="Your Curated Gift Suggestions" sub="Top-rated picks under ₹1,000"><Grid list={P.filter(p=>p.s<=1000).sort((a,b)=>b.r-a.r).slice(0,4)}/></Sec>
// <Sec dark t="Exclusive Holiday Deals" sub="Up to 35% off — use code XMAS10 at checkout"><div className="bg-cr rounded-3xl p-4 text-[#3b1a14]"><Grid list={[...P].sort((a,b)=>b.d-a.d).slice(0,4)}/></div></Sec>
// <Sec t="New Arrivals" act={<Btn onClick={()=>go("new")}>View all</Btn>}><Grid list={P.filter(p=>p.nw).slice(0,4)}/></Sec>
// <Sec t="Customer Testimonials"><div className="grid md:grid-cols-3 gap-4">{[["Ananya, Pune","The snow globe arrived beautifully packed. Pure magic!"],["Rohit, Mumbai","Gift box builder made my Secret Santa effortless."],["Meera, Delhi","Teddy bear was a huge hit with my daughter."]].map(([n,t])=><div key={n} className="bg-ww rounded-3xl p-5 shadow"><div className="text-gd">★★★★★</div><p className="italic my-2">“{t}”</p><b>{n}</b></div>)}</div></Sec>
// <Newsletter/></>}
import {P} from '../data/products';
import {Btn} from '../components/ui';
import {Grid} from '../components/ProductGrid';
import {Sec} from '../components/Section';
import {Hero} from '../components/HeroSection';
import {Collections} from '../components/CategorySection';
import {Finder} from '../components/GiftFinder';
import {Newsletter} from '../components/Newsletter';
import {useC} from '../context/ShopContext';

export function Home(){const{go}=useC();const top=[...P].sort((a,b)=>b.pop-a.pop).slice(0,8);
return<><Hero/>
<Sec t="Best Sellers" sub="Loved by Santa's helpers" act={<Btn onClick={()=>go("best")}>View all</Btn>}><Grid list={top}/></Sec>
<Sec t="Explore Our Festive Collections"><Collections/></Sec>
<Sec dark t="Find the Perfect Christmas Gift" sub="Tell us who it's for"><Finder/></Sec>
<Sec t="Your Curated Gift Suggestions" sub="Top-rated picks under ₹300"><Grid list={P.filter(p=>p.s<=300).sort((a,b)=>b.r-a.r).slice(0,4)}/></Sec>
<Sec dark t="Exclusive Holiday Deals" sub="Up to 35% off — use code XMAS10 at checkout"><div className="bg-cr rounded-3xl p-4 text-[#3b1a14]"><Grid list={[...P].sort((a,b)=>b.d-a.d).slice(0,4)}/></div></Sec>
<Sec t="New Arrivals" act={<Btn onClick={()=>go("new")}>View all</Btn>}><Grid list={P.filter(p=>p.nw).slice(0,4)}/></Sec>
<Sec t="Customer Testimonials"><div className="grid md:grid-cols-3 gap-4">{[["Ananya, Pune","The snow globe arrived beautifully packed. Pure magic!"],["Rohit, Mumbai","Gift box builder made my Secret Santa effortless."],["Meera, Delhi","Teddy bear was a huge hit with my daughter."]].map(([n,t])=><div key={n} className="bg-ww rounded-3xl p-5 shadow"><div className="text-gd">★★★★★</div><p className="italic my-2">“{t}”</p><b>{n}</b></div>)}</div></Sec>
<Newsletter/></>}