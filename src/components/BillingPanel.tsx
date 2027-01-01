import type { Invoice } from '../lib/types';
import { collected, outstanding, pkr } from '../lib/business';
import { Badge, Bar, SectionTitle } from './ui';
export default function BillingPanel({invoices,setInvoices}:{invoices:Invoice[];setInvoices:(i:Invoice[])=>void}){
 const total=invoices.reduce((s,i)=>s+i.amount,0);
 return <div><SectionTitle title="Billing" sub={`Collected ${pkr(collected(invoices))} of ${pkr(total)} • Outstanding ${pkr(outstanding(invoices))}. EasyPaisa is the official payment destination in the custom version.`}/>
 <div className="mb-4 card"><Bar value={collected(invoices)} max={total}/><p className="mt-2 text-sm font-bold">Collection rate {total?Math.round(collected(invoices)/total*100):0}%</p></div>
 <div className="grid gap-4 md:grid-cols-2">{invoices.map(i=>{const st=i.paid>=i.amount?'Paid':i.paid>0?'Partial':'Pending';return <div key={i.id} className="card"><div className="flex justify-between"><h3 className="font-extrabold text-[#172333]">{i.id} — {i.client}</h3><Badge text={st}/></div>
 <p className="text-sm">{i.service}<br/>Due {i.due} • {i.method}</p><p className="mt-1 font-extrabold">{pkr(i.paid)} / {pkr(i.amount)}</p><div className="my-2"><Bar value={i.paid} max={i.amount}/></div>
 {i.paid<i.amount&&<button className="btn-primary" onClick={()=>setInvoices(invoices.map(x=>x.id===i.id?{...x,paid:x.amount}:x))}>Mark paid</button>}</div>;})}</div>
 <button className="btn-soft mt-4" onClick={()=>window.print()}>Print billing report</button></div>;
}
