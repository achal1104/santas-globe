
import {Card} from './ProductCard';

export const Grid=({list})=>list.length?<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">{list.map(p=><Card key={p.id} p={p}/>)}</div>:<p className="text-center py-10">No products match.</p>;
