import { useState } from 'react';
import type { Service } from '../lib/types';
import { pkr } from '../lib/business';
import { Badge, SectionTitle } from './ui';
export default function ServicesPanel({services,setServices}:{services:Service[];setServices:(s:Service[])=>void}){
 const [q,setQ]=useState(''); const [name,setName]=useState(''); const [price,setPrice]=useState('80000');
 const list=services.filter(s=>(s.name+s.category).toLowerCase().includes(q.toLowerCase()));
 return <div><SectionTitle title="Services" sub="Professional full-stack services with transparent starting prices. Add, pause or reactivate — saved locally."/>
 <input className="input mb-4" placeholder="Search services..." value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map(s=><div key={s.id} className="card"><div className="flex justify-between"><h3 className="font-extrabold text-[#172333]">{s.name}</h3><Badge text={s.status}/></div>
 <p className="text-sm text-[#1d2227]/70">{s.category} • {s.duration} • ★ {s.rating} • {s.bookings} bookings</p><p className="mt-2 text-2xl font-extrabold">{pkr(s.price)}<span className="text-sm font-normal">+</span></p>
 <button className="btn-soft mt-3" onClick={()=>setServices(services.map(x=>x.id===s.id?{...x,status:x.status==='Active'?'Paused':'Active'}:x))}>{s.status==='Active'?'Pause':'Activate'}</button></div>)}</div>
 <form className="card mt-4 grid gap-3 sm:grid-cols-3" onSubmit={e=>{e.preventDefault();if(!name.trim())return;setServices([{id:'s'+Date.now(),name,category:'Web Development',price:Number(price)||0,duration:'Custom',bookings:0,rating:5,status:'Active'},...services]);setName('');}}>
 <input className="input" placeholder="New service name" value={name} onChange={e=>setName(e.target.value)}/><input className="input" type="number" value={price} onChange={e=>setPrice(e.target.value)}/><button className="btn-primary">Add service</button></form></div>;
}
