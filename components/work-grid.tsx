import Image from "next/image"
import { Play } from "lucide-react"
import { works } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

export function WorkGrid() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Portfolio
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Selected work
          </h2>
        </div>
        <p className="max-w-xs text-sm text-muted-foreground">
          A snapshot of recent brand campaigns and UGC content across platforms.
        </p>
      </div>

      <div className="grid auto-rows-[220px] grid-cols-2 gap-4 sm:auto-rows-[260px] lg:grid-cols-4">
        {works.map((work) => (
          <article
            key={work.title}
            className={cn(
              "group relative overflow-hidden rounded-2xl border border-border",
              work.span === "wide" && "col-span-2",
              work.span === "tall" && "row-span-2",
            )}
          >
            <Image
              src={work.image || "/placeholder.svg"}
              alt={work.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-90" />

            <div className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">
              <Play className="size-4 fill-current" />
            </div>

            <div className="absolute inset-x-0 bottom-0 p-4">
              <div className="mb-1.5 flex items-center gap-2">
                <span className="rounded-full bg-primary px-2 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide text-primary-foreground">
                  {work.category}
                </span>
                <span className="font-mono text-[0.65rem] text-muted-foreground">
                  {work.metric}
                </span>
              </div>
              <h3 className="font-display text-base font-bold leading-tight text-balance">
                {work.title}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {work.platform}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
