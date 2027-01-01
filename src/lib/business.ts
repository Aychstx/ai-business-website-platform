import type { Booking, Invoice, Lead, Project, Service } from './types';
export const pkr = (n: number) => 'PKR ' + n.toLocaleString('en-PK');
export const leadScore = (l: Lead) => Math.min(99, Math.round(l.urgency * 0.5 + Math.min(30, l.budget / 5000) + ({ New: 5, Contacted: 10, Qualified: 18, Proposal: 24, Won: 30, Lost: 0 }[l.stage])));
export const outstanding = (invoices: Invoice[]) => invoices.reduce((s, i) => s + Math.max(0, i.amount - i.paid), 0);
export const collected = (invoices: Invoice[]) => invoices.reduce((s, i) => s + i.paid, 0);
export function healthScore(services: Service[], projects: Project[], leads: Lead[], bookings: Booking[], invoices: Invoice[]) {
  const active = services.length ? services.filter(s => s.status === 'Active').length / services.length : 0;
  const live = projects.length ? projects.filter(p => p.status !== 'In Progress').length / projects.length : 0;
  const pipeline = leads.length ? leads.filter(l => !['Lost'].includes(l.stage)).length / leads.length : 0;
  const confirmed = bookings.length ? bookings.filter(b => ['Confirmed','Completed'].includes(b.status)).length / bookings.length : 0;
  const total = invoices.reduce((s,i)=>s+i.amount,0); const collect = total ? collected(invoices)/total : 0;
  return Math.round((active*20)+(live*20)+(pipeline*20)+(confirmed*20)+(collect*20));
}
export const isDoubleBooked = (bookings: Booking[], date: string, time: string) => bookings.some(b => b.date===date && b.time===time && b.status!=='Cancelled');
