import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { blogMetadata } from "../page-metadata"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { BlogIndex } from "@/components/blog/blog-index"
import { BLOG_SITE_URL as siteUrl, getAllTags, getVisiblePosts, draftsVisible, postImages } from "@/lib/blog"
import { FaqSection } from "@/components/faq-section"
import { howToQuestions } from "@/lib/faqs"

export const metadata: Metadata = blogMetadata

export default function BlogPage() {
  const posts = getVisiblePosts()
  // The blog stays hidden on the live site until a post is published
  if (posts.length === 0) notFound()
  const published = posts.filter((p) => !p.draft)
  const howToFaqs = Object.entries(howToQuestions).flatMap(([slug, q]) => {
    const post = published.find((p) => p.slug === slug)
    return post ? [{ q, a: post.excerpt, href: `/blog/${slug}`, linkLabel: "Read the full guide" }] : []
  })

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${siteUrl}/blog#blog`,
    name: "Adil Mukhi Blog",
    url: `${siteUrl}/blog`,
    inLanguage: "en-CA",
    author: { "@id": `${siteUrl}/#person` },
    publisher: { "@id": `${siteUrl}/#organization` },
    publishingPrinciples: `${siteUrl}/editorial-policy`,
    blogPost: published.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${siteUrl}/blog/${post.slug}#article`,
      headline: post.title.length <= 110 ? post.title : `${post.title.slice(0, 107).trimEnd()}…`,
      description: post.subtitle || post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.isoDate,
      dateModified: post.updated,
      image: postImages(post),
      author: { "@id": `${siteUrl}/#person` },
    })),
  }

  return (
    <>
      <Header />
      <script
        id="blog-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <main className="min-h-screen bg-[#faf8f3] page-transition dark:bg-background">
        <section className="py-16 bg-gradient-to-b from-primary/10 to-[#faf8f3] dark:to-background">
          <div className="container">
            <SEOBreadcrumbs items={[{ label: "Blog", href: "/blog", active: true }]} />
            <h1
              className="mb-8 text-center text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl"
              style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
            >
              Blog
            </h1>
            <p className="mx-auto mb-12 max-w-3xl text-center text-lg text-muted-foreground">
              Stories and updates from my work in education, research, and leadership.
            </p>
            {draftsVisible() && posts.some((p) => p.draft) && (
              <p role="note" className="mx-auto mb-8 max-w-3xl rounded-lg border border-amber-500 bg-amber-50 p-3 text-center text-sm text-amber-900">
                Preview build: posts marked Draft are visible here only. They do not appear on the live site, in feeds or in sitemaps.
              </p>
            )}
            <BlogIndex
              posts={posts.map((p) => ({
                slug: p.slug,
                title: p.title,
                subtitle: p.subtitle,
                excerpt: p.excerpt,
                date: p.date,
                image: p.image,
                tags: p.tags,
                readingMinutes: p.readingMinutes,
                draft: p.draft,
              }))}
              tags={getAllTags()}
            />
          </div>
        </section>
        <FaqSection id="how-to-faq" heading="Student questions, answered from experience" path="/blog" items={howToFaqs} />
      </main>
      <PageLayout />
    </>
  )
}
