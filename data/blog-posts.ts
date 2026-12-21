// Blog post type. The posts themselves live as one Markdown file each in content/blog/
// and are read by lib/blog.ts (server only). Keep this file free of fs imports so
// client components can import the type.
export type BlogPost = {
  title: string
  subtitle: string
  /** Display date, e.g. "November 1, 2025" */
  date: string
  /** ISO date (YYYY-MM-DD) used for sorting, feeds and JSON-LD */
  isoDate: string
  /** ISO date of the last edit */
  updated: string
  /** ISO date of the event the post is about, when it differs from the post date */
  eventDate?: string
  image: string
  slug: string
  excerpt: string
  /** Rendered HTML */
  content: string
  images?: string[]
  learnMoreUrl?: string
  tags: string[]
  type: "reflection" | "how-to"
  /** Drafts show in preview deployments only, never in production, sitemaps or feeds */
  draft: boolean
  readingMinutes: number
}
