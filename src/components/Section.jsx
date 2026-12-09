

export const Sec=({t,sub,children,dark,act})=><section className={`py-10 px-4 ${dark?"bg-fg text-white":""}`}><div className="max-w-6xl mx-auto"><div className="flex justify-between items-end mb-5 flex-wrap gap-2"><div><h2 className="font-d text-3xl md:text-4xl font-bold">{t}</h2>{sub&&<p className="opacity-75">{sub}</p>}</div>{act}</div>{children}</div></section>;

