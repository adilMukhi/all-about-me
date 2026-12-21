import { getPublishedPosts, absoluteImageUrl, BLOG_SITE_URL as siteUrl } from "@/lib/blog"

export const dynamic = "force-static"

const absolutizeHtml = (html: string) =>
  html.replace(/(src|href)="(\/[^"]*)"/g, (_m, attr, value) => `${attr}="${absoluteImageUrl(value)}"`)

export function GET() {
  const feed = {
    version: "https://jsonfeed.org/version/1.1",
    title: "Adil Mukhi Blog",
    home_page_url: `${siteUrl}/blog`,
    feed_url: `${siteUrl}/blog/feed.json`,
    description: "Stories and updates from Adil Mukhi on youth advocacy, research and leadership.",
    language: "en-CA",
    authors: [{ name: "Adil Mukhi", url: `${siteUrl}/background` }],
    items: getPublishedPosts().map((post) => ({
      id: `${siteUrl}/blog/${post.slug}`,
      url: `${siteUrl}/blog/${post.slug}`,
      title: post.title,
      summary: post.excerpt || post.subtitle,
      content_html: absolutizeHtml(post.content),
      image: absoluteImageUrl(post.image),
      date_published: `${post.isoDate}T12:00:00Z`,
      date_modified: `${post.updated}T12:00:00Z`,
      tags: post.tags,
      authors: [{ name: "Adil Mukhi", url: `${siteUrl}/background` }],
    })),
  }
  return new Response(JSON.stringify(feed, null, 2), {
    headers: { "Content-Type": "application/feed+json; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=3600" },
  })
}
