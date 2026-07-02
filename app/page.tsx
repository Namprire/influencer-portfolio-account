import { CollabProvider } from "@/components/collab-dialog"
import { SiteNav } from "@/components/site-nav"
import { Hero } from "@/components/hero"
import { BrandMarquee } from "@/components/brand-marquee"
import { WorkGrid } from "@/components/work-grid"
import { StatsStrip } from "@/components/stats-strip"
import { Services } from "@/components/services"
import { AboutCta } from "@/components/about-cta"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <CollabProvider>
      <SiteNav />
      <main>
        <Hero />
        <BrandMarquee />
        <WorkGrid />
        <StatsStrip />
        <Services />
        <AboutCta />
      </main>
      <SiteFooter />
    </CollabProvider>
  )
}
