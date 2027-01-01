import { useState } from 'react';
import type { Project } from '../lib/types';
import { pkr } from '../lib/business';
import { Badge, SectionTitle } from './ui';
export default function PortfolioPanel({projects,setProjects}:{projects:Project[];setProjects:(p:Project[])=>void}){
 const [cat,setCat]=useState('All'); const cats=['All',...Array.from(new Set(projects.map(p=>p.category)))];
 const list=cat==='All'?projects:projects.filter(p=>p.category===cat);
 return <div><SectionTitle title="Portfolio" sub="Flagship projects that prove the work — filter by category, feature your best."/>
 <div className="mb-4 flex flex-wrap gap-2">{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={cat===c?'btn-primary':'btn-soft'}>{c}</button>)}</div>
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map(p=><div key={p.id} className="card"><div className="flex justify-between"><h3 className="font-extrabold text-[#172333]">{p.title}</h3><Badge text={p.status}/></div>
 <p className="text-sm text-[#1d2227]/70">{p.client} • {p.category}</p><p className="mt-2 text-sm">{p.result}</p><p className="mt-2 font-extrabold">{pkr(p.value)} project value</p>
 <button className="btn-soft mt-3" onClick={()=>setProjects(projects.map(x=>x.id===p.id?{...x,status:x.status==='Featured'?'Live':'Featured'}:x))}>{p.status==='Featured'?'Unfeature':'Feature'}</button></div>)}</div></div>;
}
