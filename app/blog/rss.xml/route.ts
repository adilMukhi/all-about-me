import { getPublishedPosts, absoluteImageUrl, BLOG_SITE_URL as siteUrl } from "@/lib/blog"

export const dynamic = "force-static"

const esc = (v: string) =>
  v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;")

const mimeFor = (path: string) => {
  const ext = path.split("?")[0].split(".").pop()?.toLowerCase()
  if (ext === "png") return "image/png"
  if (ext === "webp") return "image/webp"
  if (ext === "gif") return "image/gif"
  if (ext === "svg") return "image/svg+xml"
  return "image/jpeg"
}

/** Make root-relative links and images in post HTML absolute for feed readers. */
const absolutizeHtml = (html: string) =>
  html.replace(/(src|href)="(\/[^"]*)"/g, (_m, attr, value) => `${attr}="${absoluteImageUrl(value)}"`)

export function GET() {
  const posts = getPublishedPosts()
  const items = posts
    .map((post) => {
      const link = `${siteUrl}/blog/${post.slug}`
      const image = absoluteImageUrl(post.image)
      const body = absolutizeHtml(post.content).split("]]>").join("]]&gt;")
      return `
    <item>
      <title>${esc(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(`${post.isoDate}T12:00:00Z`).toUTCString()}</pubDate>
      <dc:creator>Adil Mukhi</dc:creator>
      <author>adilm@drinterested.org (Adil Mukhi)</author>
      <description>${esc(post.excerpt || post.subtitle)}</description>
      <content:encoded><![CDATA[${body}]]></content:encoded>
      <enclosure url="${esc(image)}" length="0" type="${mimeFor(post.image)}" />
${post.tags.map((t) => `      <category>${esc(t)}</category>`).join("\n")}
    </item>`
    })
    .join("")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Adil Mukhi Blog</title>
    <link>${siteUrl}/blog</link>
    <description>Stories and updates from Adil Mukhi on youth advocacy, research and leadership.</description>
    <language>en-ca</language>
    <atom:link href="${siteUrl}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>${items}
  </channel>
</rss>
`
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  })
}
