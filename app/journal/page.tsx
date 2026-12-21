import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { getLetters } from "@/lib/journal"

export const metadata: Metadata = {
  title: "Journal",
  description: "Quarterly letters.",
  robots: { index: false, follow: false, nocache: true },
}

export default function JournalPage() {
  const letters = getLetters()
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="container max-w-3xl py-16">
          <h1 className="mb-8 text-4xl font-bold tracking-tighter">Journal</h1>
          {letters.length === 0 ? (
            <p className="text-muted-foreground">No letters yet.</p>
          ) : (
            <ul className="space-y-6">
              {letters.map((l) => (
                <li key={l.slug}>
                  <Link href={`/journal/${encodeURIComponent(l.slug)}`} className="text-xl font-semibold text-primary underline underline-offset-2">
                    {l.title}
                  </Link>
                  <p className="text-sm text-muted-foreground">{l.date}</p>
                  {l.summary && <p>{l.summary}</p>}
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
      <PageLayout />
    </>
  )
}
