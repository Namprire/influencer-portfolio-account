"use client"

import { ArrowUpRight } from "lucide-react"
import { useCollab } from "@/components/collab-dialog"
import { cn } from "@/lib/utils"

export function RequestButton({
  label = "Request rate / collab",
  variant = "solid",
  className,
}: {
  label?: string
  variant?: "solid" | "outline"
  className?: string
}) {
  const { open } = useCollab()
  return (
    <button
      onClick={open}
      className={cn(
        "group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all",
        variant === "solid"
          ? "bg-primary text-primary-foreground hover:opacity-90"
          : "border border-border text-foreground hover:bg-muted",
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </button>
  )
}
