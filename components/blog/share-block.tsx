"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Link2 } from "lucide-react"

/** Copy-link helper so the short post URL can go straight into an Instagram caption. */
export function ShareBlock({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard unavailable */
    }
  }
  return (
    <section aria-label="Share this post" className="mt-10 rounded-xl border bg-muted/40 p-5">
      <p className="mb-1 font-semibold">Share this post</p>
      <p className="mb-3 break-all text-sm text-muted-foreground" aria-label={`Link to ${title}`}>
        {url}
      </p>
      <Button type="button" variant="outline" size="sm" onClick={copy}>
        {copied ? <Check className="mr-2 h-4 w-4" aria-hidden="true" /> : <Link2 className="mr-2 h-4 w-4" aria-hidden="true" />}
        {copied ? "Link copied" : "Copy link"}
      </Button>
      <span role="status" className="sr-only">
        {copied ? "Link copied" : ""}
      </span>
    </section>
  )
}
