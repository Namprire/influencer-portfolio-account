import { RequestButton } from "@/components/request-button"

export function AboutCta() {
  return (
    <>
      <section id="about" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-primary">
              About
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
              Content that feels like a friend&apos;s recommendation
            </h2>
          </div>
          <div className="space-y-4 text-pretty leading-relaxed text-muted-foreground">
            <p>
              For the past five years I&apos;ve helped brands turn products into
              stories people actually want to watch. My content lives at the
              intersection of authentic and polished — native to the feed, but
              crafted with intention.
            </p>
            <p>
              I handle everything end to end: concepting, scripting, filming,
              and editing. That means less back-and-forth for your team and
              content that&apos;s ready to perform, whether it&apos;s running as
              an ad or organic.
            </p>
            <p className="text-foreground">
              Beauty · Lifestyle · Food &amp; Bev · Tech · Travel · Wellness
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">
            Got a brief?
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-6xl">
            Let&apos;s make something worth watching
          </h2>
          <p className="mx-auto mt-4 max-w-md text-pretty text-muted-foreground">
            Send over your campaign details and I&apos;ll reply with my media kit,
            rates, and availability.
          </p>
          <div className="mt-8 flex justify-center">
            <RequestButton label="Request rate / collab" />
          </div>
        </div>
      </section>
    </>
  )
}
