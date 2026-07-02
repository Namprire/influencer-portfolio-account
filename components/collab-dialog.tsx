"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { X, Check, ArrowRight } from "lucide-react"

type CollabContextType = {
  open: () => void
  close: () => void
}

const CollabContext = createContext<CollabContextType | null>(null)

export function useCollab() {
  const ctx = useContext(CollabContext)
  if (!ctx) throw new Error("useCollab must be used within CollabProvider")
  return ctx
}

export function CollabProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false)
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [isOpen])

  const open = () => {
    setSubmitted(false)
    setIsOpen(true)
  }
  const close = () => setIsOpen(false)

  return (
    <CollabContext.Provider value={{ open, close }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4">
          <button
            aria-label="Close dialog"
            onClick={close}
            className="absolute inset-0 bg-background/80 backdrop-blur-sm"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Request rate or collaboration"
            className="relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-border bg-card p-6 shadow-2xl sm:rounded-3xl sm:p-8"
          >
            <button
              onClick={close}
              aria-label="Close"
              className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>

            {submitted ? (
              <div className="flex flex-col items-center py-10 text-center">
                <div className="mb-5 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <Check className="size-7" />
                </div>
                <h3 className="font-display text-2xl font-bold">Request sent</h3>
                <p className="mt-2 max-w-xs text-pretty text-sm text-muted-foreground">
                  Thanks for reaching out. I&apos;ll get back to you within 48
                  hours with rates and availability.
                </p>
                <button
                  onClick={close}
                  className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <p className="font-mono text-xs uppercase tracking-widest text-primary">
                  Let&apos;s work together
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-balance sm:text-3xl">
                  Request rates &amp; collab
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Tell me about your brand and campaign. I&apos;ll send my media
                  kit and rates.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSubmitted(true)
                  }}
                  className="mt-6 grid gap-4"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Your name" htmlFor="name">
                      <input
                        id="name"
                        required
                        placeholder="Jordan Lee"
                        className={inputClass}
                      />
                    </Field>
                    <Field label="Brand / company" htmlFor="brand">
                      <input
                        id="brand"
                        required
                        placeholder="Acme Co."
                        className={inputClass}
                      />
                    </Field>
                  </div>
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="you@brand.com"
                      className={inputClass}
                    />
                  </Field>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Project type" htmlFor="type">
                      <select id="type" className={inputClass} defaultValue="UGC Content Pack">
                        <option>UGC Content Pack</option>
                        <option>Creator Partnership</option>
                        <option>Retainer / Ambassador</option>
                        <option>Something else</option>
                      </select>
                    </Field>
                    <Field label="Budget range" htmlFor="budget">
                      <select id="budget" className={inputClass} defaultValue="$500 – $1k">
                        <option>Under $500</option>
                        <option>$500 – $1k</option>
                        <option>$1k – $5k</option>
                        <option>$5k+</option>
                      </select>
                    </Field>
                  </div>
                  <Field label="Tell me about your campaign" htmlFor="message">
                    <textarea
                      id="message"
                      rows={3}
                      placeholder="Timeline, deliverables, goals..."
                      className={`${inputClass} resize-none`}
                    />
                  </Field>
                  <button
                    type="submit"
                    className="group mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    Send request
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </CollabContext.Provider>
  )
}

const inputClass =
  "h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/30 [&:is(textarea)]:h-auto [&:is(textarea)]:py-3"

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <label htmlFor={htmlFor} className="grid gap-1.5">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      {children}
    </label>
  )
}
