import { stats } from "@/lib/portfolio-data"

export function StatsStrip() {
  return (
    <section id="stats" className="mx-auto max-w-6xl px-5 py-12">
      <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-border bg-border lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card p-6 sm:p-8">
            <p className="font-display text-4xl font-bold tracking-tight text-primary sm:text-5xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
