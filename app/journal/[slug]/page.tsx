import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { getLetters } from "@/lib/journal"

const robots = { index: false, follow: false, nocache: true }

export function generateStaticParams() {
  return getLetters().map((l) => ({ slug: l.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const letter = getLetters().find((l) => l.slug === slug)
  return { title: letter?.title ?? "Journal", robots }
}

export default async function LetterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const letter = getLetters().find((l) => l.slug === slug)
  if (!letter) notFound()
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <article className="container max-w-3xl py-16">
          <h1 className="mb-2 text-4xl font-bold tracking-tighter">{letter.title}</h1>
          <p className="mb-8 text-sm text-muted-foreground">{letter.date}</p>
          <div className="prose prose-lg max-w-none" dangerouslySetInnerHTML={{ __html: letter.html }} />
        </article>
      </main>
      <PageLayout />
    </>
  )
}
