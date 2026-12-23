"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "@/components/safe-image"
import { Calendar, Clock, ArrowRight, Search } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export type BlogCardPost = {
  slug: string
  title: string
  subtitle: string
  excerpt: string
  date: string
  image: string
  tags: string[]
  readingMinutes: number
  draft: boolean
}

const TAG_LABELS: Record<string, string> = {
  awards: "Awards",
  speaking: "Speaking",
  advocacy: "Advocacy",
  "dr-interested": "Dr. Interested",
  "how-to": "How-to",
}

function tagLabel(tag: string) {
  return TAG_LABELS[tag] ?? tag
}

export function BlogIndex({ posts, tags }: { posts: BlogCardPost[]; tags: string[] }) {
  const [active, setActive] = useState<string | null>(null)
  const [query, setQuery] = useState("")
  const q = query.trim().toLowerCase()
  const shown = posts.filter((p) => {
    if (active && !p.tags.includes(active)) return false
    if (!q) return true
    return [p.title, p.subtitle, p.excerpt, ...p.tags].join(" ").toLowerCase().includes(q)
  })

  return (
    <>
      <div className="mx-auto mb-6 max-w-xl">
        <label htmlFor="blog-search" className="sr-only">Search posts</label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search posts, like research or spoken word"
            className="w-full rounded-full border bg-white py-2 pl-9 pr-4 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-primary dark:bg-background"
          />
        </div>
      </div>
      {tags.length > 0 && (
        <div role="group" aria-label="Filter posts by tag" className="mb-10 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActive(null)}
            aria-pressed={active === null}
            className={`rounded-full border px-3 py-1 text-sm ${active === null ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"}`}
          >
            All
          </button>
          {tags.map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => setActive(tag)}
              aria-pressed={active === tag}
              className={`rounded-full border px-3 py-1 text-sm ${active === tag ? "bg-primary text-primary-foreground" : "bg-background hover:bg-muted"}`}
            >
              {tagLabel(tag)}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        {shown.map((post) => (
          <Card key={post.slug} className="group h-full overflow-hidden bg-white transition-shadow hover:shadow-lg dark:bg-card">
            <div className="relative h-56 overflow-hidden">
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="block h-full" aria-label={`Read ${post.title}`}>
                <Image src={post.image || "/placeholder.svg"} alt={post.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </Link>
              {post.draft && (
                <span className="absolute left-3 top-3 rounded bg-amber-500 px-2 py-0.5 text-xs font-semibold text-black">Draft (preview only)</span>
              )}
            </div>
            <CardHeader>
              <div className="mb-1 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center"><Calendar className="mr-1 h-3 w-3" aria-hidden="true" />{post.date}</span>
                <span className="flex items-center"><Clock className="mr-1 h-3 w-3" aria-hidden="true" />{post.readingMinutes} min read</span>
              </div>
              <CardTitle as="h2" style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
                <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="hover:text-primary">{post.title}</Link>
              </CardTitle>
              <CardDescription className="text-base">{post.subtitle}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-3 line-clamp-2">{post.excerpt}</p>
              <div className="mb-3 flex flex-wrap gap-2">
                {post.tags.map((t) => (
                  <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{tagLabel(t)}</span>
                ))}
              </div>
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} aria-label={`Read more: ${post.title}`} className="inline-flex items-center font-medium text-primary">
                Read more <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      {shown.length === 0 && <p className="text-center text-muted-foreground">{q || active ? "No posts match that search yet." : "No posts yet."}</p>}
    </>
  )
}
