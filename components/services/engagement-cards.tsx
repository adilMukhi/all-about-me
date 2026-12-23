"use client"

import { useId, useState } from "react"
import Image from "@/components/safe-image"

export type Engagement = {
  title: string
  detail: string
  image?: string
  imageAlt?: string
  quote?: { text: string; name: string; role: string }
  upcoming?: boolean
}

function Card({ item }: { item: Engagement }) {
  return (
    <li className="overflow-hidden rounded-xl border bg-card shadow-sm transition-shadow hover:shadow-md motion-safe:transition-transform motion-safe:hover:-translate-y-0.5">
      <div className="relative h-40 bg-muted">
        {item.image ? (
          <Image src={item.image} alt={item.imageAlt ?? ""} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center px-4 text-center text-xs text-muted-foreground" role="img" aria-label="Photo to be added">
            Photo to be added
          </div>
        )}
      </div>
      <div className="p-4">
        {item.upcoming && (
          <span className="mb-2 inline-block rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">Upcoming</span>
        )}
        <p className="font-medium leading-snug">{item.title}</p>
        <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
        {item.quote && (
          <blockquote className="mt-3 border-l-4 border-primary pl-3 text-sm italic text-muted-foreground">
            <p>{item.quote.text}</p>
            <footer className="mt-1 text-xs not-italic">
              {item.quote.name}, {item.quote.role}
            </footer>
          </blockquote>
        )}
      </div>
    </li>
  )
}

/** Shows the first `lead` engagements as image cards; the rest expand in place behind an accessible toggle. */
export function EngagementCards({ items, lead, label }: { items: Engagement[]; lead: number; label: string }) {
  const [open, setOpen] = useState(false)
  const panelId = useId()
  const front = items.slice(0, lead)
  const rest = items.slice(lead)
  return (
    <div>
      <ul className="grid gap-4 sm:grid-cols-2" aria-label={label}>
        {front.map((item) => (
          <Card key={item.title} item={item} />
        ))}
      </ul>
      {rest.length > 0 && (
        <>
          <ul id={panelId} className={`mt-4 gap-4 sm:grid-cols-2 ${open ? "grid" : "hidden"}`} aria-label={`More ${label.toLowerCase()}`} hidden={!open}>
            {rest.map((item) => (
              <Card key={item.title} item={item} />
            ))}
          </ul>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((v) => !v)}
            className="mt-4 rounded-full border px-4 py-2 text-sm font-medium hover:bg-muted"
          >
            {open ? "Show fewer" : `Show ${rest.length} more`}
          </button>
        </>
      )}
    </div>
  )
}
