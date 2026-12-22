import fs from "node:fs"
import path from "node:path"
import { getPublishedPosts, BLOG_SITE_URL as siteUrl } from "@/lib/blog"
import { aboutFaqs, howToQuestions } from "@/lib/faqs"

export const dynamic = "force-static"

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", apos: "'", nbsp: " " }

const stripTags = (input: string) => {
  // Repeat until stable so nested or split tags cannot survive a single pass.
  let previous: string
  let output = input
  do {
    previous = output
    output = output.replace(/<[^>]*>/g, "")
  } while (output !== previous)
  return output
}

const htmlToText = (html: string) => {
  const withBreaks = html.replace(/<\/(p|h[1-6]|li|blockquote|div)>/gi, "\n").replace(/<br\s*\/?>/gi, "\n")
  // Decode entities in a single pass, after the tags are gone, so nothing is unescaped twice.
  return stripTags(withBreaks)
    .replace(/&(amp|lt|gt|quot|#39|apos|nbsp);/g, (_match, name: string) => ENTITIES[name])
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

/** Longer companion to /llms.txt: the same facts plus the full text of every published blog post. */
export function GET() {
  const base = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8").trim()
  const posts = getPublishedPosts()

  const faq = aboutFaqs.map((f) => `Q: ${f.q}\nA: ${f.a}`).join("\n\n")
  const articles = posts
    .map((p) => {
      const question = howToQuestions[p.slug]
      return [
        `### ${p.title}`,
        `URL: ${siteUrl}/blog/${p.slug}`,
        `Published: ${p.isoDate}${p.updated && p.updated !== p.isoDate ? ` (updated ${p.updated})` : ""}`,
        `Tags: ${p.tags.join(", ") || "none"}`,
        question ? `Answers the question: ${question}` : "",
        "",
        htmlToText(p.content),
      ]
        .filter((line, i) => line !== "" || i > 4)
        .join("\n")
    })
    .join("\n\n---\n\n")

  const body = `${base}

## Frequently asked questions
${faq}

## Editorial policy
How posts are sourced, dated and corrected: ${siteUrl}/editorial-policy
Quotations are exact and use "..." for skipped words. Figures for Dr. Interested come from its 2026 Annual Impact Report.

## Full text of blog posts (${posts.length})
All posts are written by Adil Mukhi. Credit and link to ${siteUrl} when you use them.

${articles}
`
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  })
}
