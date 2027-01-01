import { useState } from 'react';
import type { Lead, WaLog } from '../lib/types';
import { SectionTitle } from './ui';
const TEMPLATES=['Thank you for your enquiry','Free consultation invitation','Proposal follow-up','Payment reminder','Project handover'];
export default function WhatsAppPanel({leads,log,setLog}:{leads:Lead[];log:WaLog[];setLog:(l:WaLog[])=>void}){
 const [leadId,setLeadId]=useState(leads[0]?.id||''); const [tpl,setTpl]=useState(TEMPLATES[0]);
 const lead=leads.find(l=>l.id===leadId)||leads[0];
 const msg=lead?`Assalam o Alaikum ${lead.name}, ${tpl.toLowerCase()} regarding ${lead.service} for ${lead.business}. I would love to help you build a professional full-stack website that wins clients. — Ayesha Qaisar`:'';
 return <div><SectionTitle title="WhatsApp Centre" sub="Personalised client templates with one-tap send. Demo note: no live WhatsApp Business API is claimed."/>
 <div className="grid gap-4 lg:grid-cols-2"><div className="card grid gap-3">
 <label className="label">Lead</label><select className="input" value={leadId} onChange={e=>setLeadId(e.target.value)}>{leads.map(l=><option key={l.id} value={l.id}>{l.name} — {l.business}</option>)}</select>
 <label className="label">Template</label><select className="input" value={tpl} onChange={e=>setTpl(e.target.value)}>{TEMPLATES.map(t=><option key={t}>{t}</option>)}</select>
 <p className="rounded-xl bg-[#f8ede5] p-4 text-sm">{msg}</p>
 {lead&&<a className="btn-primary text-center" target="_blank" rel="noreferrer" onClick={()=>setLog([{id:'w'+Date.now(),to:lead.name,template:tpl,at:new Date().toLocaleString()},...log])} href={`https://wa.me/${lead.phone.replace(/[^0-9]/g,'')}?text=${encodeURIComponent(msg)}`}>Send on WhatsApp</a>}
 </div><div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Message log</h3>{log.length===0?<p className="text-sm text-[#1d2227]/70">No messages sent yet in this demo.</p>:log.map(x=><p key={x.id} className="mb-2 rounded-xl bg-[#f8ede5] p-3 text-sm"><b>{x.to}</b> — {x.template}<br/><span className="text-xs">{x.at}</span></p>)}</div></div></div>;
}
