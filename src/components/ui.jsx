

// export const Stars=({r})=><span className="text-gd text-sm">{"★".repeat(Math.round(r))}<span className="text-gray-300">{"★".repeat(5-Math.round(r))}</span> <span className="text-gray-500">{r}</span></span>;
// export const Btn=({c="bg-sr text-white",...p})=><button {...p} className={`btn rounded-full px-5 py-2 font-semibold ${c} ${p.className||""}`}/>;

export const Stars=({r})=><span className="text-gd text-sm">{"★".repeat(Math.round(r))}<span className="text-gray-300">{"★".repeat(5-Math.round(r))}</span> <span className="text-gray-500">{r}</span></span>;
export const Btn=({c="bg-sr text-white",...p})=><button {...p} className={`btn rounded-full px-5 py-2 font-semibold ${c} ${p.className||""}`}/>;


export const fb=e=>{const t=e.currentTarget;if(t.src.endsWith('.jpg'))t.src=t.src.replace('.jpg','.svg');else t.onerror=null};