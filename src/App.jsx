import {useState,useEffect} from 'react';
import {Routes,Route,useNavigate,useLocation,useParams} from 'react-router-dom';
import {motion} from 'framer-motion';
import {Ctx} from './context/ShopContext';
import {useLS} from './hooks/hooks';
import {P} from './data/products';
import {Sec} from './components/Section';
import {Snow} from './components/Decor';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {QV} from './components/QuickView';
import {Finder} from './components/GiftFinder';
import {Home} from './pages/Home';
import {Shop,Cats} from './pages/Shop';
import {Product} from './pages/ProductDetails';
import {Box} from './pages/GiftBoxBuilder';
import {Wish} from './pages/Wishlist';
import {Cart} from './pages/Cart';
import {Checkout} from './pages/Checkout';
import {Info} from './pages/Info';

const PATH={home:'/',shop:'/shop',best:'/best-sellers',new:'/new-arrivals',cats:'/categories',finder:'/gift-finder',box:'/gift-box',wish:'/wishlist',cart:'/cart',checkout:'/checkout',about:'/about',contact:'/contact',faq:'/faq'};
const KEY=Object.fromEntries(Object.entries(PATH).map(([k,v])=>[v,k]));
const ShopRoute=({title,base})=>{const l=useLocation();return <Shop key={l.key} title={title} base={base} init={l.state||{}}/>};
const ProductRoute=()=>{const{id}=useParams();return <Product key={id} id={+id}/>};

export default function App(){
  const[cart,setCart]=useLS('sg_cart',[]);const[wl,setWl]=useLS('sg_wl',[]);
  const[coupon,setCoupon]=useState('');const[qv,setQv]=useState(null);const[loading,setLoading]=useState(true);const[toast,setToast]=useState('');
  const nav=useNavigate();const loc=useLocation();
  useEffect(()=>{const t=setTimeout(()=>setLoading(false),1100);return()=>clearTimeout(t)},[]);
  const go=(v,p=null)=>{v==='product'?nav('/product/'+p):nav(PATH[v]||'/',{state:p});window.scrollTo(0,0)};
  const v=loc.pathname.startsWith('/product')?'product':KEY[loc.pathname]||'home';
  const flash=m=>{setToast(m);setTimeout(()=>setToast(''),1500)};
  const line=c=>c.c?{n:c.c.n,p:c.c.p,e:c.c.e}:{n:P[c.id-1].n,p:P[c.id-1].s,e:P[c.id-1].e,i:P[c.id-1].img};
  const add=(it,silent)=>{setCart(cs=>cs.some(x=>x.id===it.id)?cs.map(x=>x.id===it.id?{...x,q:x.q+it.q}:x):[...cs,it]);if(!silent)flash('Added to cart 🎁')};
  const tw=id=>setWl(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id]);
  if(loading)return <div className="fixed inset-0 bg-sr text-white flex flex-col items-center justify-center"><div className="text-7xl spin">❄️</div><p className="font-d text-2xl mt-4">Wrapping up the magic…</p></div>;
  return <Ctx.Provider value={{cart,setCart,wl,tw,add,go,v,line,coupon,setCoupon,qv,setQv}}>
    <Snow/><Navbar/>
    <motion.main key={loc.pathname} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{duration:.3}}>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/shop" element={<ShopRoute/>}/>
        <Route path="/best-sellers" element={<ShopRoute title="Best Sellers" base={P.filter(x=>x.pop>=40)}/>}/>
        <Route path="/new-arrivals" element={<ShopRoute title="New Arrivals" base={P.filter(x=>x.nw)}/>}/>
        <Route path="/categories" element={<Cats/>}/>
        <Route path="/product/:id" element={<ProductRoute/>}/>
        <Route path="/gift-finder" element={<Sec dark t="Christmas Gift Finder"><Finder/></Sec>}/>
        <Route path="/gift-box" element={<Box/>}/>
        <Route path="/wishlist" element={<Wish/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<Checkout/>}/>
        <Route path="/about" element={<Info k="about"/>}/>
        <Route path="/contact" element={<Info k="contact"/>}/>
        <Route path="/faq" element={<Info k="faq"/>}/>
        <Route path="*" element={<Home/>}/>
      </Routes>
    </motion.main>
    <Footer/><QV/>
    {toast&&<div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-fg text-white rounded-full px-5 py-2 shadow-lg">{toast}</div>}
  </Ctx.Provider>}
