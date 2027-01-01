import type { Booking, Invoice, Lead, Project, Service } from '../lib/types';
import { healthScore, leadScore, outstanding, pkr } from '../lib/business';
import { SectionTitle } from './ui';
export default function OverviewPanel({services,projects,leads,bookings,invoices}:{services:Service[];projects:Project[];leads:Lead[];bookings:Booking[];invoices:Invoice[]}){
 const score=healthScore(services,projects,leads,bookings,invoices);
 const alerts=[...invoices.filter(i=>i.paid<i.amount).map(i=>`Outstanding ${i.id}: ${pkr(i.amount-i.paid)} from ${i.client} (due ${i.due})`),...bookings.filter(b=>b.status==='Pending').map(b=>`Pending booking: ${b.client} — ${b.service} ${b.date} ${b.time}`),...leads.filter(l=>l.stage==='New').map(l=>`New lead: ${l.name}, ${l.business} — ${l.service}`)].slice(0,6);
 const hot=[...leads].sort((a,b)=>leadScore(b)-leadScore(a)).slice(0,4);
 return <div><SectionTitle title="Overview" sub="Your whole business website in one command centre — sample data, live calculations."/>
 <div className="grid gap-4 lg:grid-cols-3">
  <div className="card text-center"><p className="text-6xl font-extrabold text-[#172333]">{score}<span className="text-2xl">/100</span></p><p className="font-bold">AI Website Health Score</p><p className="text-sm text-[#1d2227]/70">Services, portfolio, pipeline, bookings and collections combined.</p><p className="mt-3 font-extrabold">{pkr(outstanding(invoices))} outstanding</p></div>
  <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Needs attention now</h3>{alerts.map(a=><p key={a} className="mb-2 rounded-xl bg-[#f8ede5] p-3 text-sm">{a}</p>)}</div>
  <div className="card"><h3 className="mb-3 font-extrabold text-[#172333]">Hottest leads (AI score)</h3>{hot.map(l=><div key={l.id} className="mb-2 flex items-center justify-between rounded-xl bg-[#f8ede5] p-3 text-sm"><span><b>{l.name}</b><br/>{l.service} • {pkr(l.budget)}</span><span className="text-lg font-extrabold text-red-700">{leadScore(l)}%</span></div>)}
  <p className="mt-2 text-sm">{projects.filter(p=>p.status==='Featured').length} featured portfolio projects • {services.filter(s=>s.status==='Active').length} active services</p></div>
 </div></div>;
}
