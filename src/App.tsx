import { useState } from 'react';
import Header, { type Tab } from './components/Header';
import StatsBar from './components/StatsBar';
import OverviewPanel from './components/OverviewPanel';
import ServicesPanel from './components/ServicesPanel';
import PortfolioPanel from './components/PortfolioPanel';
import LeadsPanel from './components/LeadsPanel';
import BookingsPanel from './components/BookingsPanel';
import BillingPanel from './components/BillingPanel';
import AnalyticsPanel from './components/AnalyticsPanel';
import WhatsAppPanel from './components/WhatsAppPanel';
import { useLocalStorage } from './hooks/useLocalStorage';
import { seedBookings, seedInvoices, seedLeads, seedProjects, seedServices } from './lib/data';
import type { Booking, Invoice, Lead, Project, Service, WaLog } from './lib/types';
import { collected, healthScore, outstanding, pkr } from './lib/business';
export default function App() {
  const [tab, setTab] = useState<Tab>('Overview');
  const [services, setServices] = useLocalStorage<Service[]>('ai-business-services', seedServices);
  const [projects, setProjects] = useLocalStorage<Project[]>('ai-business-projects', seedProjects);
  const [leads, setLeads] = useLocalStorage<Lead[]>('ai-business-leads', seedLeads);
  const [bookings, setBookings] = useLocalStorage<Booking[]>('ai-business-bookings', seedBookings);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('ai-business-invoices', seedInvoices);
  const [log, setLog] = useLocalStorage<WaLog[]>('ai-business-wa-log', []);
  const stats = [
    { label: 'Health Score', value: healthScore(services, projects, leads, bookings, invoices) + '/100', sub: 'AI website health' },
    { label: 'Active Services', value: String(services.filter(s => s.status === 'Active').length), sub: services.length + ' total services' },
    { label: 'Portfolio Projects', value: String(projects.length), sub: projects.filter(p => p.status === 'Featured').length + ' featured' },
    { label: 'Open Pipeline', value: pkr(leads.filter(l => !['Won','Lost'].includes(l.stage)).reduce((s,l)=>s+l.budget,0)), sub: leads.length + ' leads tracked' },
    { label: 'Collected', value: pkr(collected(invoices)), sub: pkr(outstanding(invoices)) + ' outstanding' },
    { label: 'Bookings', value: String(bookings.filter(b => b.status === 'Confirmed').length), sub: bookings.filter(b => b.status === 'Pending').length + ' pending confirmation' },
  ];
  return (<div className="min-h-screen">
    <Header tab={tab} setTab={setTab} />
    <StatsBar stats={stats} />
    <main className="mx-auto max-w-7xl px-4 py-6">
      {tab === 'Overview' && <OverviewPanel services={services} projects={projects} leads={leads} bookings={bookings} invoices={invoices} />}
      {tab === 'Services' && <ServicesPanel services={services} setServices={setServices} />}
      {tab === 'Portfolio' && <PortfolioPanel projects={projects} setProjects={setProjects} />}
      {tab === 'Leads' && <LeadsPanel leads={leads} setLeads={setLeads} />}
      {tab === 'Bookings' && <BookingsPanel bookings={bookings} setBookings={setBookings} />}
      {tab === 'Billing' && <BillingPanel invoices={invoices} setInvoices={setInvoices} />}
      {tab === 'Analytics' && <AnalyticsPanel services={services} projects={projects} leads={leads} bookings={bookings} invoices={invoices} />}
      {tab === 'WhatsApp' && <WhatsAppPanel leads={leads} log={log} setLog={setLog} />}
    </main>
    <footer className="bg-[#172333] py-6 text-center text-sm text-white/80">
      <p className="font-bold text-white">AI Business Website Platform — by Ayesha Qaisar</p>
      <p>Professional Web Developer, Researcher and Mentor • Full-stack websites and AI web applications that win clients</p>
      <p className="mt-1">Sample data is clearly labelled. Custom full-stack version connects client logins, a cloud database, online payments and WhatsApp Business API. Contact: aychstx@gmail.com</p>
    </footer>
  </div>);
}
