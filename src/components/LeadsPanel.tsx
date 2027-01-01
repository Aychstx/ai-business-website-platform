import { useState } from 'react';
import type { Lead } from '../lib/types';
import { leadScore, pkr } from '../lib/business';
import { Badge, Bar, SectionTitle } from './ui';
const STAGES:Lead['stage'][]=['New','Contacted','Qualified','Proposal','Won','Lost'];
export default function LeadsPanel({leads,setLeads}:{leads:Lead[];setLeads:(l:Lead[])=>void}){
 const [name,setName]=useState(''); const [business,setBusiness]=useState(''); const [budget,setBudget]=useState('80000');
 const pipeline=leads.filter(l=>!['Won','Lost'].includes(l.stage)).reduce((s,l)=>s+l.budget,0);
 return <div><SectionTitle title="Leads" sub={`AI-scored pipeline worth ${pkr(pipeline)} open. Move stages, follow up on WhatsApp.`}/>
 <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{[...leads].sort((a,b)=>leadScore(b)-leadScore(a)).map(l=><div key={l.id} className="card">
 <div className="flex justify-between"><h3 className="font-extrabold text-[#172333]">{l.name}</h3><span className="font-extrabold text-red-700">{leadScore(l)}%</span></div>
 <p className="text-sm text-[#1d2227]/70">{l.business}<br/>{l.service} • via {l.source}</p><p className="mt-1 font-extrabold">{pkr(l.budget)}</p><div className="my-2"><Bar value={leadScore(l)} max={100}/></div>
 <div className="flex flex-wrap items-center gap-2"><Badge text={l.stage}/><select className="input w-auto" value={l.stage} onChange={e=>setLeads(leads.map(x=>x.id===l.id?{...x,stage:e.target.value as Lead['stage']}:x))}>{STAGES.map(s=><option key={s}>{s}</option>)}</select>
 <a className="btn-soft" target="_blank" rel="noreferrer" href={`https://wa.me/${l.phone.replace(/[^0-9]/g,'')}?text=${encodeURIComponent('Assalam o Alaikum '+l.name+', thank you for your enquiry about '+l.service+'. I would love to discuss your project. — Ayesha Qaisar')}`}>WhatsApp</a></div></div>)}</div>
 <form className="card mt-4 grid gap-3 sm:grid-cols-4" onSubmit={e=>{e.preventDefault();if(!name.trim())return;setLeads([{id:'l'+Date.now(),name,business:business||'New business',service:'Business Website',budget:Number(budget)||0,source:'Website',stage:'New',urgency:70,phone:'+92 300 0000000'},...leads]);setName('');setBusiness('');}}>
 <input className="input" placeholder="Lead name" value={name} onChange={e=>setName(e.target.value)}/><input className="input" placeholder="Business" value={business} onChange={e=>setBusiness(e.target.value)}/><input className="input" type="number" value={budget} onChange={e=>setBudget(e.target.value)}/><button className="btn-primary">Add lead</button></form></div>;
}
