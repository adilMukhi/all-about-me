import type { Metadata } from "next"
import { getPostBySlug, getVisiblePosts, getRelatedPosts, postImages, draftsVisible } from "@/lib/blog"
import BlogPostClient from "./client"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { metaDescription, seoTitle } from "@/lib/seo-paths"
import { notFound } from "next/navigation"
import Script from "next/script"
import { WIKIDATA_ADIL_MUKHI, ORCID_ID } from "@/lib/site"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

const socialProfiles = [
  "https://www.linkedin.com/in/adil-mukhi",
  "https://www.instagram.com/adilm.0",
  "https://www.facebook.com/adilm.0/",
  "https://x.com/adilm_0",
  "https://bsky.app/profile/adilm0.bsky.social",
  "https://www.tiktok.com/@adilm.0",
  "https://www.youtube.com/@AdilMukhi",
]

/** Google News caps headlines at 110 characters. */
const clampHeadline = (value: string) => (value.length <= 110 ? value : `${value.slice(0, 107).trimEnd()}…`)

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The requested post could not be found.",
      robots: { index: false, follow: true },
    }
  }

  const images = postImages(post)
  const description = metaDescription(post.excerpt || post.subtitle)

  return {
    title: seoTitle(post.title),
    description,
    keywords: [post.title, post.subtitle, "Adil Mukhi", "Blog", "youth advocacy", "research", "leadership"].filter(
      Boolean,
    ) as string[],
    authors: [{ name: "Adil Mukhi", url: siteUrl }],
    category: "news",
    alternates: {
      canonical: `${siteUrl}/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description,
      type: "article",
      url: `${siteUrl}/blog/${post.slug}`,
      siteName: "Adil Mukhi",
      images: (images.length ? images : [`${siteUrl}/og-image.png`]).map((url) => ({
        url,
        width: 1200,
        height: 630,
        alt: post.title,
      })),
      publishedTime: post.isoDate,
      modifiedTime: post.updated,
      authors: ["Adil Mukhi"],
      section: post.tags[0] ?? "Blog",
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      creator: "@adilm_0",
      site: "@adilm_0",
      images: images.length ? images : [`${siteUrl}/og-image.png`],
    },
    robots: post.draft
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
        },
  }
}

export function generateStaticParams() {
  return getVisiblePosts().map((post) => ({ slug: post.slug }))
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const url = `${siteUrl}/blog/${slug}`
  const images = postImages(post)
  const published = post.isoDate

  const type = ["BlogPosting", "NewsArticle"]
  const wordCount = post.content.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length
  const articleStructuredData = {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#article`,
    headline: clampHeadline(post.title),
    alternativeHeadline: post.subtitle,
    description: post.subtitle || post.excerpt,
    image: images.map((contentUrl) => ({
      "@type": "ImageObject",
      url: contentUrl,
      contentUrl,
    })),
    datePublished: published,
    dateModified: post.updated,
    wordCount,
    timeRequired: `PT${post.readingMinutes}M`,
    articleSection: post.tags[0] ?? "Blog",
    inLanguage: "en-CA",
    isAccessibleForFree: true,
    publishingPrinciples: `${siteUrl}/editorial-policy`,
    correctionsPolicy: `${siteUrl}/editorial-policy#corrections`,
    ethicsPolicy: `${siteUrl}/editorial-policy`,
    keywords: [post.title, post.subtitle, "Adil Mukhi", ...post.tags].filter(Boolean),
    author: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Adil Mukhi",
      url: siteUrl,
      sameAs: [WIKIDATA_ADIL_MUKHI, `https://orcid.org/${ORCID_ID}`, ...socialProfiles],
    },
    publisher: {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Adil Mukhi",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/pixtin.jpg`,
        width: 512,
        height: 512,
      },
      sameAs: socialProfiles,
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${url}#webpage` },
    url,
    isPartOf: {
      "@type": "Blog",
      "@id": `${siteUrl}/blog#blog`,
      name: "Adil Mukhi Blog",
      url: `${siteUrl}/blog`,
    },
  }

  const audienceFields = post.type === "how-to" ? { audience: { "@type": "EducationalAudience", educationalRole: "student" } } : {}

  return (
    <>
      {!post.draft && (
        <>
          <Script
            id="swg-basic-library"
            src="https://news.google.com/swg/js/v1/swg-basic.js"
            strategy="afterInteractive"
            async
          />
          <Script id="swg-basic-init" strategy="afterInteractive">
            {`(self.SWG_BASIC = self.SWG_BASIC || []).push( basicSubscriptions => {
  basicSubscriptions.init({
    type: "NewsArticle",
    isPartOfType: ["Product"],
    isPartOfProductId: "CAowpfTiCw:openaccess",
    clientOptions: { theme: "light", lang: "en" },
  });
});`}
          </Script>
        </>
      )}
      <script
          id="article-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: (JSON.stringify({ ...articleStructuredData, ...audienceFields })).replace(/</g, "\\u003c") }}
        />

      <SEOBreadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: post.title, href: `/blog/${slug}`, active: true },
        ]}
      />

      <BlogPostClient post={post} slug={slug} url={url} related={getRelatedPosts(post, 3).map((r) => ({ slug: r.slug, title: r.title, date: r.date, image: r.image }))} showDraftBanner={draftsVisible() && post.draft} />
    </>
  )
}
