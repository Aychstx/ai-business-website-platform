export default function StatsBar({ stats }: { stats: { label: string; value: string; sub: string }[] }) {
  return <section className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 pt-6 md:grid-cols-3 xl:grid-cols-6">
    {stats.map(s => <div key={s.label} className="card"><p className="text-xl font-extrabold text-[#172333]">{s.value}</p><p className="text-xs font-bold tracking-wide uppercase">{s.label}</p><p className="text-xs text-[#1d2227]/60">{s.sub}</p></div>)}
  </section>;
}
