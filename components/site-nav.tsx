import { RequestButton } from "@/components/request-button"

export function SiteNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#top" className="font-display text-lg font-bold tracking-tight">
          MAYA<span className="text-primary">.</span>RIOS
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {[
            ["Work", "#work"],
            ["Services", "#services"],
            ["Stats", "#stats"],
            ["About", "#about"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {label}
            </a>
          ))}
        </div>
        <RequestButton
          label="Let's collab"
          className="h-9 px-4 text-[0.8rem]"
        />
      </nav>
    </header>
  )
}
