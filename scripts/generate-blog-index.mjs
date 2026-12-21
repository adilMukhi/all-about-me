// Builds data/blog-index.generated.json (the 4 newest published posts) so client
// components such as the header nav can list posts without touching the file system.
import fs from "node:fs"
import path from "node:path"
import matter from "gray-matter"

const dir = path.join(process.cwd(), "content", "blog")
const today = new Date().toISOString().slice(0, 10)
const toIso = (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : String(v ?? "").slice(0, 10))

const posts = fs.existsSync(dir)
  ? fs
      .readdirSync(dir)
      .filter((f) => /\.mdx?$/.test(f))
      .map((f) => {
        const { data } = matter(fs.readFileSync(path.join(dir, f), "utf8"))
        return { slug: f.replace(/\.mdx?$/, ""), title: String(data.title ?? ""), subtitle: String(data.subtitle ?? ""), date: toIso(data.date), draft: data.draft === true }
      })
      .filter((p) => p.title && !p.draft && p.date && p.date <= today)
      .sort((a, b) => (a.date === b.date ? a.title.localeCompare(b.title) : b.date.localeCompare(a.date)))
      .slice(0, 4)
      .map(({ slug, title, subtitle }) => ({ slug, title, subtitle }))
  : []

fs.writeFileSync(path.join(process.cwd(), "data", "blog-index.generated.json"), JSON.stringify(posts, null, 2) + "\n")
