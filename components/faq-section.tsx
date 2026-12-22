import Link from "next/link"

export type FaqItem = { q: string; a: string; href?: string; linkLabel?: string }

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

/**
 * Visible FAQ with matching FAQPage JSON-LD. The markup only describes questions
 * that are shown on the page, so it follows Google's structured data rules.
 */
export function FaqSection({ id, heading, path, items }: { id: string; heading: string; path: string; items: FaqItem[] }) {
  if (items.length === 0) return null
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}${path}#faq`,
    inLanguage: "en-CA",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  }
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="container max-w-3xl py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <h2
        id={`${id}-heading`}
        className="mb-6 text-2xl font-bold tracking-tighter sm:text-3xl"
        style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
      >
        {heading}
      </h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-lg border bg-card p-4 open:shadow-sm">
            <summary className="cursor-pointer list-none font-semibold text-foreground">{item.q}</summary>
            <p className="mt-3 text-muted-foreground">{item.a}</p>
            {item.href && (
              <p className="mt-2">
                <Link href={item.href} className="font-semibold text-primary underline underline-offset-2">
                  {item.linkLabel ?? "Read more"}
                </Link>
              </p>
            )}
          </details>
        ))}
      </div>
    </section>
  )
}
