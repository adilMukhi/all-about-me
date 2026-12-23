"use client"

import { useEffect, useState, useCallback } from "react"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ChevronLeft, ChevronRight, Calendar, Clock, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "@/components/safe-image"
import type { BlogPost } from "@/data/blog-posts"
import { AuthorBox } from "@/components/blog/author-box"
import { ShareBlock } from "@/components/blog/share-block"

interface BlogPostClientProps {
  post: BlogPost | undefined
  slug: string
  url: string
  related: { slug: string; title: string; date: string; image: string }[]
  showDraftBanner: boolean
}

export default function BlogPostClient({ post, slug, url, related, showDraftBanner }: BlogPostClientProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  const goToNext = useCallback(() => {
    if (post?.images && post.images.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % post.images.length)
    }
  }, [post?.images])

  const goToPrev = useCallback(() => {
    if (post?.images && post.images.length > 0) {
      setCurrentIndex((prevIndex) => (prevIndex - 1 + post.images.length) % post.images.length)
    }
  }, [post?.images])

  // Auto-advance images
  useEffect(() => {
    if (!isPaused && post?.images && post.images.length > 1) {
      const interval = setInterval(goToNext, 5000)
      return () => clearInterval(interval)
    }
    return undefined
  }, [isPaused, post?.images, goToNext])

  if (!post) {
    return (
      <>
        <Header />
        <main className="min-h-screen container py-16">
          <h1>Post not found</h1>
          <Button asChild className="mt-4">
            <Link href="/blog">Back to Blog</Link>
          </Button>
        </main>
        <PageLayout />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#faf8f3] dark:bg-background">
        <article className="py-16">
          <div className="container max-w-4xl mx-auto px-4">
            <div className="flex items-center gap-2 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Blog
                </Link>
              </Button>
            </div>

            {showDraftBanner && (
              <p role="note" className="mb-6 rounded-lg border border-amber-500 bg-amber-50 p-3 text-sm text-amber-900">
                Draft for Adil to edit. Visible on preview builds only; it is not published, indexed, or in any feed.
              </p>
            )}
            <div className="bg-gradient-to-r from-blue-50 to-transparent p-8 rounded-lg mb-12">
              <h1
                className="text-4xl font-bold tracking-tighter mb-4 sm:text-5xl"
                style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
              >
                {post.title}
              </h1>
              <div className="flex items-center text-muted-foreground mb-6">
                <Calendar className="h-4 w-4 mr-2" />
                <span className="text-lg">
                  {post.subtitle} • {post.date}
                </span>
              </div>
              <p className="mb-6 flex items-center text-sm text-muted-foreground">
                <Clock className="mr-2 h-4 w-4" aria-hidden="true" />
                {post.readingMinutes} min read
                {post.tags.length > 0 && <span className="ml-3">{post.tags.map((t) => `#${t}`).join(" ")}</span>}
              </p>

              {post.images && post.images.length > 0 && (
                <div className="mb-12 relative">
                  <div
                    className="relative h-[400px] w-full rounded-lg overflow-hidden shadow-lg"
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    {post.images.map((image, index) => (
                      <div
                        key={index}
                        className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                          index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                        }`}
                      >
                        <Image
                          src={image || "/placeholder.svg"}
                          alt={`${post.title} - Image ${index + 1}`}
                          fill
                          sizes="(max-width: 896px) 100vw, 896px"
                          className="object-contain"
                        />
                      </div>
                    ))}

                    {/* Navigation arrows */}
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        goToPrev()
                      }}
                      className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 text-white rounded-full p-3 hover:bg-black/50 transition-colors"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="h-6 w-6" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        goToNext()
                      }}
                      className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-black/30 text-white rounded-full p-3 hover:bg-black/50 transition-colors"
                      aria-label="Next image"
                    >
                      <ChevronRight className="h-6 w-6" />
                    </button>
                  </div>

                  {/* Pagination dots */}
                  <div className="flex justify-center mt-3">
                    {post.images.map((_, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setCurrentIndex(index)}
                        className="group flex h-6 min-w-6 items-center justify-center px-0.5"
                        aria-label={`Go to image ${index + 1}`}
                        aria-current={index === currentIndex}
                      >
                        <span
                          className={`block h-2 rounded-full transition-all ${
                            index === currentIndex ? "w-4 bg-primary" : "w-2 bg-muted-foreground/40 group-hover:bg-muted-foreground/70"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {post.type === "how-to" && (
              <p className="mb-8 rounded-lg border-l-4 border-primary bg-primary/5 px-4 py-3 text-base text-muted-foreground">
                A guide from someone who did it: written by Adil Mukhi, a youth advocate with over 3,000 volunteer hours and
                the founder of Dr. Interested.
              </p>
            )}

            <div
              className="prose prose-lg max-w-none mx-auto text-lg leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {post.learnMoreUrl && (
              <div className="mt-12 flex justify-center">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="rounded-full px-8 hover:bg-primary hover:text-white transition-colors"
                >
                  <a
                    href={post.learnMoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    Learn More
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </div>
            )}

            <ShareBlock url={url} title={post.title} />
            <AuthorBox howTo={post.type === "how-to"} />

            {related.length > 0 && (
              <section aria-labelledby="related-heading" className="mt-12">
                <h2 id="related-heading" className="mb-4 text-2xl font-bold">More posts</h2>
                <ul className="grid gap-4 sm:grid-cols-3">
                  {related.map((r) => (
                    <li key={r.slug} className="overflow-hidden rounded-lg border">
                      <Link href={`/blog/${r.slug}`} className="block">
                        <div className="relative h-28"><Image src={r.image} alt={r.title} fill sizes="33vw" className="object-cover" /></div>
                        <div className="p-3">
                          <p className="text-sm font-semibold leading-snug">{r.title}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{r.date}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-12 flex justify-center">
              <Button asChild size="lg" className="rounded-full px-8">
                <Link href="/blog">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  Back to All Posts
                </Link>
              </Button>
            </div>
          </div>
        </article>
      </main>
      <PageLayout />
    </>
  )
}
