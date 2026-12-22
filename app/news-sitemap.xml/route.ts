import { getPublishedPosts, BLOG_SITE_URL as siteUrl } from "@/lib/blog"

const esc = (v: string) => v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")

/** Google News sitemap: only posts from the last two days. Sign-up in Publisher Center is separate. */
export function GET() {
  const cutoff = Date.now() - 2 * 24 * 60 * 60 * 1000
  const published = getPublishedPosts()
  const recent = published.filter((p) => new Date(`${p.isoDate}T12:00:00Z`).getTime() >= cutoff)
  // An empty urlset is reported by Search Console as a missing <url> tag, so fall back to the newest post.
  // Google News only uses entries from the last two days, so an older entry is harmless.
  const items = recent.length > 0 ? recent : [...published].sort((x, y) => y.isoDate.localeCompare(x.isoDate)).slice(0, 1)
  const entries = items
    .map(
      (p) => `
  <url>
    <loc>${esc(`${siteUrl}/blog/${encodeURIComponent(p.slug)}`)}</loc>
    <news:news>
      <news:publication>
        <news:name>Adil Mukhi</news:name>
        <news:language>en</news:language>
      </news:publication>
      <news:publication_date>${p.isoDate}</news:publication_date>
      <news:title>${esc(p.title)}</news:title>
    </news:news>
  </url>`,
    )
    .join("")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${entries}
</urlset>
`
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=1800" },
  })
}
