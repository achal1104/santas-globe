
import {P} from '../data/products';
import {Btn} from '../components/ui';
import {Grid} from '../components/ProductGrid';
import {Sec} from '../components/Section';
import {useC} from '../context/ShopContext';

export function Wish(){const{wl,go}=useC();return<Sec t="Wishlist" sub={`${wl.length} saved`}>{wl.length?<Grid list={wl.map(i=>P[i-1])}/>:<div className="text-center py-10"><div className="text-6xl">♡</div><p className="my-3">Nothing saved yet.</p><Btn onClick={()=>go("shop")}>Browse gifts</Btn></div>}</Sec>}

