import { brands } from "@/lib/portfolio-data"

export function BrandMarquee() {
  const row = [...brands, ...brands]
  return (
    <section
      aria-label="Brands I've worked with"
      className="border-y border-border py-6"
    >
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Trusted by brands you know
        </p>
      </div>
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-[marquee_28s_linear_infinite] items-center gap-12 pr-12 group-hover:[animation-play-state:paused]">
          {row.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="font-display text-2xl font-bold tracking-tight text-muted-foreground/70 transition-colors hover:text-foreground sm:text-3xl"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
