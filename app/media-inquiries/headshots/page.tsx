import type { Metadata } from "next"
import Link from "next/link"
import Header from "@/components/header"
import Footer from "@/components/footer"
import AnimatedSection from "@/components/animated-section"
import { Separator } from "@/components/ui/separator"
import SocialLinks from "@/components/social-links"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { Download } from "lucide-react"
import { headshots, inAction, type Shot } from "@/data/headshots"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"
const LAST_UPDATED = "December 21, 2026"

export const metadata: Metadata = {
  title: "Headshots & Images of Adil Mukhi",
  description:
    "Download headshots and press photos of Adil Mukhi, including formal portraits and speaking images, cleared for use by event organizers and the media.",
  alternates: { canonical: `${siteUrl}/media-inquiries/headshots` },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Headshots & Images of Adil Mukhi",
    description: "Downloadable headshots and photos of Adil Mukhi for publications and online use.",
    url: `${siteUrl}/media-inquiries/headshots`,
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Headshots of Adil Mukhi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Headshots & Images of Adil Mukhi",
    description: "Downloadable headshots and photos of Adil Mukhi for publications and online use.",
    creator: "@adilm_0",
    site: "@adilm_0",
    images: [`${siteUrl}/og-image.png`],
  },
}

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ImageGallery",
  "@id": `${siteUrl}/media-inquiries/headshots#webpage`,
  url: `${siteUrl}/media-inquiries/headshots`,
  name: "Headshots & Images of Adil Mukhi",
  isPartOf: { "@id": `${siteUrl}/#website` },
  about: { "@id": `${siteUrl}/#person` },
  inLanguage: "en-CA",
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
      { "@type": "ListItem", position: 2, name: "Media Inquiries", item: `${siteUrl}/media-inquiries` },
      { "@type": "ListItem", position: 3, name: "Headshots", item: `${siteUrl}/media-inquiries/headshots` },
    ],
  },
  // Each photo with credit and licence details, which Google Images uses for its "Licensable" label
  associatedMedia: [...headshots, ...inAction].map((shot) => ({
    "@type": "ImageObject",
    contentUrl: `${siteUrl}${encodeURI(shot.src)}`,
    name: shot.alt,
    caption: shot.caption,
    creditText: "Photo: Adil Mukhi",
    creator: { "@type": "Person", name: "Adil Mukhi" },
    copyrightNotice: "© Adil Mukhi. Free to use for non-commercial purposes with credit to Adil Mukhi linking to https://adilmukhi.vercel.app. Commercial use requires a paid license: adilm@drinterested.org.",
    license: `${siteUrl}/terms`,
    acquireLicensePage: `${siteUrl}/media-inquiries`,
    about: { "@id": `${siteUrl}/#person` },
  })),
}

const enc = (path: string) => path.replace(/ /g, "%20")

const Gallery = ({ shots }: { shots: Shot[] }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
    {shots.map((shot) => (
      <figure key={shot.src} className="rounded-lg bg-card shadow-sm overflow-hidden flex flex-col">
        <div className="bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={enc(shot.src)}
            alt={shot.alt}
            loading="lazy"
            className={`w-full object-cover ${shot.orientation === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
          />
        </div>
        <figcaption className="flex items-center justify-between gap-3 p-3 text-sm">
          <span className="text-muted-foreground">{shot.caption}</span>
          <a
            href={enc(shot.src)}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary hover:text-primary/80 font-medium shrink-0"
          >
            <Download className="h-4 w-4" />
            <span className="sr-only sm:not-sr-only">Download</span>
          </a>
        </figcaption>
      </figure>
    ))}
  </div>
)

export default function HeadshotsPage() {
  return (
    <main className="min-h-screen bg-background page-transition">
      <script
          id="headshots-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: (JSON.stringify(structuredData)).replace(/</g, "\\u003c") }}
        />
      <Header />

      <AnimatedSection>
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container max-w-5xl">
            <SEOBreadcrumbs
              items={[
                { label: "Media Inquiries", href: "/media-inquiries" },
                { label: "Headshots", href: "/media-inquiries/headshots", active: true },
              ]}
            />
            <h1
              className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-primary"
              style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
            >
              Headshots &amp; Images
            </h1>
            <p className="mt-4 max-w-3xl text-[15px] leading-7 text-muted-foreground">
              Photos of Adil Mukhi cleared for use in publications, event programs, and online coverage. Click{" "}
              <strong>Download</strong> to save the full-size file. All images are copyright Adil Mukhi. You may use them for free for non-commercial purposes (news coverage, event programs, education, personal and nonprofit use) as long as you credit{" "}
              <em>Photo: Adil Mukhi</em> and the credit links to{" "}
              <a href="https://adilmukhi.vercel.app" className="text-primary underline underline-offset-2">adilmukhi.vercel.app</a>. Commercial use (advertising, paid products or merchandise) needs a paid license; email to arrange it. A specific photographer credit may apply where noted. Do not crop or
              edit in a way that misrepresents the subject or context. Need a higher-resolution file or a different crop?{" "}
              <a href="mailto:adilm@drinterested.org" className="text-primary underline underline-offset-2">
                adilm@drinterested.org
              </a>
              .
            </p>
            <p className="mt-3 text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>
          </div>
        </section>
      </AnimatedSection>

      <Separator />

      <AnimatedSection delay={100}>
        <section className="py-16">
          <div className="container max-w-5xl space-y-12">
            <div>
              <h2 className="text-xl font-semibold text-primary mb-6">Headshots &amp; portraits</h2>
              <Gallery shots={headshots} />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-primary mb-6">In action</h2>
              <Gallery shots={inAction} />
            </div>
            <p className="text-[15px] text-muted-foreground">
              Looking for a bio to go with these?{" "}
              <Link href="/media-inquiries/biography" className="text-primary underline underline-offset-2">
                Biography of Adil Mukhi &rarr;
              </Link>
            </p>
          </div>
        </section>
      </AnimatedSection>

      <AnimatedSection delay={200}>
        <SocialLinks />
      </AnimatedSection>
      <Footer />
    </main>
  )
}
