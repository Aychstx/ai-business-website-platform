import type { Booking, Invoice, Lead, Project, Service } from '../lib/types';
import { collected, pkr } from '../lib/business';
import { Bar, SectionTitle } from './ui';
export default function AnalyticsPanel({services,projects,leads,bookings,invoices}:{services:Service[];projects:Project[];leads:Lead[];bookings:Booking[];invoices:Invoice[]}){
 const byCat=(items:{category:string;value:number}[])=>Object.entries(items.reduce<Record<string,number>>((a,x)=>{a[x.category]=(a[x.category]||0)+x.value;return a;},{}));
 const proj=byCat(projects.map(p=>({category:p.category,value:p.value})));
 const stages=['New','Contacted','Qualified','Proposal','Won','Lost'].map(s=>[s,leads.filter(l=>l.stage===s).reduce((a,l)=>a+l.budget,0)] as [string,number]);
 const maxP=Math.max(1,...proj.map(x=>x[1])); const maxS=Math.max(1,...stages.map(x=>x[1]));
 return <div><SectionTitle title="Analytics" sub="Revenue, pipeline and portfolio performance — calculated live from your data."/>
 <div className="grid gap-4 lg:grid-cols-2">
 <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Portfolio value by category</h3>{proj.map(([k,v])=><div key={k} className="mb-3"><div className="flex justify-between text-sm"><span>{k}</span><b>{pkr(v)}</b></div><Bar value={v} max={maxP}/></div>)}</div>
 <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Lead pipeline value by stage</h3>{stages.map(([k,v])=><div key={k} className="mb-3"><div className="flex justify-between text-sm"><span>{k}</span><b>{pkr(v)}</b></div><Bar value={v} max={maxS}/></div>)}</div>
 <div className="card"><h3 className="font-extrabold text-[#172333]">Key numbers</h3><p className="mt-2 text-sm">Collected: <b>{pkr(collected(invoices))}</b><br/>Active services: <b>{services.filter(s=>s.status==='Active').length}</b> • Total service bookings: <b>{services.reduce((a,s)=>a+s.bookings,0)}</b><br/>Bookings confirmed/completed: <b>{bookings.filter(b=>['Confirmed','Completed'].includes(b.status)).length}/{bookings.length}</b><br/>Average service rating: <b>{(services.reduce((a,s)=>a+s.rating,0)/Math.max(1,services.length)).toFixed(1)} ★</b></p></div>
 <div className="card"><h3 className="font-extrabold text-[#172333]">Most-booked services</h3>{[...services].sort((a,b)=>b.bookings-a.bookings).slice(0,4).map(s=><div key={s.id} className="mb-3"><div className="flex justify-between text-sm"><span>{s.name}</span><b>{s.bookings}</b></div><Bar value={s.bookings} max={Math.max(1,...services.map(x=>x.bookings))}/></div>)}</div>
 </div><button className="btn-soft mt-4" onClick={()=>window.print()}>Print analytics report</button></div>;
}
