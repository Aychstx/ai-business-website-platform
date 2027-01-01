export type Tab = 'Overview' | 'Services' | 'Portfolio' | 'Leads' | 'Bookings' | 'Billing' | 'Analytics' | 'WhatsApp';
const TABS: Tab[] = ['Overview','Services','Portfolio','Leads','Bookings','Billing','Analytics','WhatsApp'];
export default function Header({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  return <header className="bg-[#172333] text-white"><div className="mx-auto max-w-7xl px-4 py-6">
    <p className="text-xs font-bold tracking-widest text-[#e8cfc0] uppercase">Professional Web Developer • Researcher • Mentor</p>
    <h1 className="mt-1 text-3xl font-extrabold sm:text-4xl">AI Business Website Platform</h1>
    <p className="mt-1 text-sm text-white/80">by Ayesha Qaisar — Designing the logic behind smarter systems, with purpose. Services, portfolio, leads, bookings, billing, analytics and WhatsApp in one flagship dashboard. Sample data is clearly labelled.</p>
    <nav className="mt-4 flex flex-wrap gap-2">{TABS.map(t => <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 text-sm font-bold transition ${tab===t ? 'bg-[#e8cfc0] text-[#172333]' : 'bg-white/10 text-white hover:bg-white/20'}`}>{t}</button>)}</nav>
  </div></header>;
}
