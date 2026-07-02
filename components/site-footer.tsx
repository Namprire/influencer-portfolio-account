import { Camera, Video, Play, Mail } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <a href="#top" className="font-display text-2xl font-bold tracking-tight">
              MAYA<span className="text-primary">.</span>RIOS
            </a>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              UGC creator &amp; content studio. Los Angeles, available worldwide.
            </p>
          </div>

          <div className="flex items-center gap-3">
            {[
              { icon: Camera, label: "Instagram", href: "#" },
              { icon: Video, label: "TikTok", href: "#" },
              { icon: Play, label: "YouTube", href: "#" },
              { icon: Mail, label: "Email", href: "mailto:hello@mayarios.co" },
            ].map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex size-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Icon className="size-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Maya Rios. All rights reserved.</p>
          <p>hello@mayarios.co</p>
        </div>
      </div>
    </footer>
  )
}
