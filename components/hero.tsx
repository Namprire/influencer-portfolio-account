import Image from "next/image"
import { Star, MapPin } from "lucide-react"
import { RequestButton } from "@/components/request-button"

export function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-5 pt-10 pb-16 sm:pt-16">
      <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-primary" />
            </span>
            Booking Q3 collabs
          </div>

          <h1 className="mt-6 font-display text-5xl font-bold leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-8xl">
            UGC creator
            <br />
            <span className="text-primary">for brands</span>
            <br />
            worth watching
          </h1>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground">
            I&apos;m Maya — a content creator crafting scroll-stopping video and
            photo content that actually converts. Beauty, lifestyle, tech &amp;
            travel.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <RequestButton label="Request rate / collab" />
            <a
              href="#work"
              className="inline-flex h-12 items-center rounded-full border border-border px-6 text-sm font-semibold transition-colors hover:bg-muted"
            >
              View my work
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-primary text-primary" />
              4.9 avg brand rating
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="size-4 text-primary" />
              Los Angeles · Worldwide
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
            <Image
              src="/creator-hero.png"
              alt="Maya Rios, UGC content creator, holding a smartphone gimbal"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card px-5 py-3 shadow-xl">
            <p className="font-display text-2xl font-bold">60M+</p>
            <p className="text-xs text-muted-foreground">views last year</p>
          </div>
        </div>
      </div>
    </section>
  )
}
