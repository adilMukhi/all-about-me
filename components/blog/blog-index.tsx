"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, ArrowRight } from "lucide-react"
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

export function BlogIndex({ posts, tags }: { posts: BlogCardPost[]; tags: string[] }) {
  const [active, setActive] = useState<string | null>(null)
  const shown = active ? posts.filter((p) => p.tags.includes(active)) : posts

  return (
    <>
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
              {tag}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-8 md:grid-cols-2">
        {shown.map((post) => (
          <Card key={post.slug} className="group h-full overflow-hidden transition-shadow hover:shadow-lg">
            <div className="relative h-56 overflow-hidden">
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} className="block h-full" aria-label={`Read ${post.title}`}>
                <Image src={post.image || "/placeholder.svg"} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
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
                  <span key={t} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">{t}</span>
                ))}
              </div>
              <Link href={`/blog/${encodeURIComponent(post.slug)}`} aria-label={`Read more: ${post.title}`} className="inline-flex items-center font-medium text-primary">
                Read more <ArrowRight className="ml-1 h-4 w-4" aria-hidden="true" />
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
      {shown.length === 0 && <p className="text-center text-muted-foreground">No posts yet.</p>}
    </>
  )
}
