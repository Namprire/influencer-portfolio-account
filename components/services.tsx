import { Check } from "lucide-react"
import { services } from "@/lib/portfolio-data"
import { RequestButton } from "@/components/request-button"
import { cn } from "@/lib/utils"

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Work with me
        </p>
        <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl">
          Rates &amp; services
        </h2>
        <p className="mt-3 text-pretty text-muted-foreground">
          Flexible packages for one-off content or ongoing partnerships. Custom
          scopes always welcome.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {services.map((service, i) => {
          const featured = i === 1
          return (
            <div
              key={service.title}
              className={cn(
                "flex flex-col rounded-3xl border p-7",
                featured
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card",
              )}
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-bold">
                  {service.title}
                </h3>
                {featured && (
                  <span className="rounded-full bg-primary-foreground/15 px-2.5 py-0.5 text-[0.65rem] font-semibold uppercase tracking-wide">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-2 font-display text-3xl font-bold tracking-tight">
                {service.price}
              </p>
              <p
                className={cn(
                  "mt-3 text-sm",
                  featured
                    ? "text-primary-foreground/80"
                    : "text-muted-foreground",
                )}
              >
                {service.desc}
              </p>
              <ul className="mt-6 grid gap-2.5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm">
                    <Check
                      className={cn(
                        "size-4 shrink-0",
                        featured ? "text-primary-foreground" : "text-primary",
                      )}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 pt-2">
                <RequestButton
                  label="Request this"
                  variant={featured ? "outline" : "solid"}
                  className={cn(
                    "w-full",
                    featured &&
                      "border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10",
                  )}
                />
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
