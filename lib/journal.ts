import "server-only"
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"
import { marked } from "marked"

const DIR = path.join(process.cwd(), "content", "journal")

export type JournalLetter = { slug: string; title: string; date: string; summary: string; html: string }

/** Quarterly letters. Files marked `draft: true` are never rendered. Journal is unlisted: no sitemap, feed, nav or llms.txt entry. */
export function getLetters(): JournalLetter[] {
  if (!fs.existsSync(DIR)) return []
  return fs
    .readdirSync(DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), "utf8"))
      if (data.draft === true) return null
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(f.replace(/\.mdx?$/, ""))) return null
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date ?? "")
      return {
        slug: f.replace(/\.mdx?$/, ""),
        title: String(data.title ?? f),
        date,
        summary: String(data.summary ?? ""),
        html: marked.parse(content, { async: false }) as string,
      }
    })
    .filter((l): l is JournalLetter => l !== null)
    .sort((a, b) => b.date.localeCompare(a.date))
}
