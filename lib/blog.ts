import "server-only"
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { marked } from "marked"
import type { BlogPost } from "@/data/blog-posts"

const BLOG_DIR = path.join(process.cwd(), "content", "blog")

const formatDisplayDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  })

const toIso = (value: unknown, fallback = "") => {
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value === "string" && value.trim()) return value.trim().slice(0, 10)
  return fallback
}

const wordCount = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .split(/\s+/)
    .filter(Boolean).length

// Serve inline blog photos through the Next.js image optimizer (works on
// Vercel and Netlify). The original file stays untouched as the src fallback;
// browsers pick a right-sized WebP copy from srcset and load it lazily.
// Every width here must also be listed in images.deviceSizes in next.config.mjs, or the optimizer answers HTTP 400.
const INLINE_WIDTHS = [640, 828, 1280, 1920]
function optimizeInlineImages(html: string): string {
  return html.replace(/<img\s([^>]*?)src="([^"]+)"([^>]*)>/g, (tag, before: string, src: string, after: string) => {
    if (!src.startsWith("/") || src.startsWith("//") || /\.(svg|gif)$/i.test(src) || /srcset=/.test(tag)) return tag
    let plain = src
    try {
      plain = decodeURI(src)
    } catch {}
    const enc = encodeURIComponent(plain)
    const srcset = INLINE_WIDTHS.map((w) => `/_next/image?url=${enc}&amp;w=${w}&amp;q=75 ${w}w`).join(", ")
    // If the optimizer refuses (quota exhausted returns 402, or any error), fall back to the original file.
    const fallback = "this.onerror=null;this.removeAttribute('srcset');this.removeAttribute('sizes');this.src=this.getAttribute('src')"
    let attrs = `${before}src="${src}" srcset="${srcset}" sizes="(max-width: 768px) 100vw, 768px" onerror="${fallback}"${after}`
    if (!/loading=/.test(attrs)) attrs += ' loading="lazy"'
    if (!/decoding=/.test(attrs)) attrs += ' decoding="async"'
    return `<img ${attrs}>`
  })
}

function readPost(file: string): BlogPost | null {
  const slug = file.replace(/\.mdx?$/, "")
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null
  const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8")
  const { data, content } = matter(raw)
  const isoDate = toIso(data.date)
  if (!data.title || !isoDate) return null

  const html = optimizeInlineImages(marked.parse(content, { async: false, gfm: true }) as string)
  return {
    title: String(data.title),
    subtitle: String(data.subtitle ?? ""),
    date: formatDisplayDate(isoDate),
    isoDate,
    updated: toIso(data.updated, isoDate),
    eventDate: data.eventDate ? toIso(data.eventDate) : undefined,
    image: String(data.image ?? "/og-image.png"),
    slug,
    excerpt: String(data.excerpt ?? ""),
    content: html,
    images: Array.isArray(data.images) ? data.images.map(String) : undefined,
    learnMoreUrl: data.learnMoreUrl ? String(data.learnMoreUrl) : undefined,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    type: data.type === "how-to" ? "how-to" : "reflection",
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(wordCount(html) / 220)),
  }
}

let cache: BlogPost[] | null = null

/** Every post on disk, newest first, drafts included. */
function loadAll(): BlogPost[] {
  if (cache) return cache
  const files = fs.existsSync(BLOG_DIR) ? fs.readdirSync(BLOG_DIR).filter((f) => /\.mdx?$/.test(f)) : []
  cache = files
    .map(readPost)
    .filter((post): post is BlogPost => post !== null)
    .sort((a, b) => (a.isoDate === b.isoDate ? a.title.localeCompare(b.title) : b.isoDate.localeCompare(a.isoDate)))
  return cache
}

const today = () => new Date().toISOString().slice(0, 10)

/** Posts that are live: not a draft and not dated in the future. Used by feeds, sitemaps and the home page. */
export function getPublishedPosts(): BlogPost[] {
  return loadAll().filter((post) => !post.draft && post.isoDate <= today())
}

/**
 * Drafts and future-dated posts are visible only on local dev builds, Vercel
 * previews and Netlify deploy previews, never on a production build on either host.
 */
export const draftsVisible = () =>
  process.env.NODE_ENV === "development" ||
  process.env.VERCEL_ENV === "preview" ||
  process.env.CONTEXT === "deploy-preview" ||
  process.env.CONTEXT === "branch-deploy"

/** Posts shown on the blog pages: published ones, plus drafts when previewing. */
export function getVisiblePosts(): BlogPost[] {
  return draftsVisible() ? loadAll() : getPublishedPosts()
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getVisiblePosts().find((post) => post.slug === slug)
}

export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  return getVisiblePosts()
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({ other, score: other.tags.filter((tag) => post.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score || b.other.isoDate.localeCompare(a.other.isoDate))
    .slice(0, count)
    .map(({ other }) => other)
}

export const BLOG_TAGS = ["awards", "speaking", "advocacy", "dr-interested", "how-to"] as const

export const BLOG_TAG_LABELS: Record<string, string> = {
  awards: "Awards",
  speaking: "Speaking",
  advocacy: "Advocacy",
  "dr-interested": "Dr. Interested",
  "how-to": "How-to",
}

export function getAllTags(): string[] {
  const used = new Set(getVisiblePosts().flatMap((post) => post.tags))
  return BLOG_TAGS.filter((tag) => used.has(tag))
}

export const BLOG_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

/** Absolute, URL-encoded image URL (older blog filenames contain spaces and parentheses). */
export const absoluteImageUrl = (value: string) => {
  if (/^https?:\/\//i.test(value)) return value
  return `${BLOG_SITE_URL}${encodeURI(value).replace(/\(/g, "%28").replace(/\)/g, "%29")}`
}

export function postImages(post: BlogPost): string[] {
  return Array.from(new Set([post.image, ...(post.images ?? [])].filter(Boolean).map(absoluteImageUrl)))
}
