import type { Metadata } from "next"
import {
  BadgeCheck, BarChart3, Building2, CalendarCheck, Cloud, Code2, Database, Facebook, FlaskConical, Github, Globe,
  GraduationCap, Instagram, Link2, Linkedin, Mail, Music2, Twitter, Youtube, type LucideIcon,
} from "lucide-react"
import Image from "@/components/safe-image"
import { CAL_BOOKING_URL, CONTACT_EMAIL, ORCID_ID, WIKIDATA_ADIL_MUKHI, WIKIDATA_DR_INTERESTED } from "@/lib/site"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { profilesMetadata } from "@/app/page-metadata"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

type ProfileLink = { label: string; detail: string; href: string; icon: LucideIcon }
type ProfileGroup = { title: string; blurb: string; links: ProfileLink[] }

const profileGroups: ProfileGroup[] = [
  {
    title: "Websites",
    blurb: "The main home for everything Adil Mukhi does.",
    links: [
      { label: "Primary Website", detail: "adilmukhi.vercel.app", href: "https://adilmukhi.vercel.app/", icon: Globe },
      { label: "Alternate Website", detail: "adilm.drinterested.org", href: "https://adilm.drinterested.org/", icon: Globe },
      { label: "Linktree", detail: "linktr.ee/adilm.0", href: "https://linktr.ee/adilm.0", icon: Link2 },
    ],
  },
  {
    title: "Social media",
    blurb: "Follow along for updates, talks and events.",
    links: [
      { label: "LinkedIn", detail: "adil-mukhi", href: "https://www.linkedin.com/in/adil-mukhi", icon: Linkedin },
      { label: "Instagram", detail: "@adilm.0", href: "https://www.instagram.com/adilm.0", icon: Instagram },
      { label: "YouTube", detail: "@AdilMukhi", href: "https://www.youtube.com/@AdilMukhi", icon: Youtube },
      { label: "TikTok", detail: "@adilm.0", href: "https://www.tiktok.com/@adilm.0", icon: Music2 },
      { label: "X", detail: "@adilm_0", href: "https://x.com/adilm_0", icon: Twitter },
      { label: "Bluesky", detail: "@adilm0.bsky.social", href: "https://bsky.app/profile/adilm0.bsky.social", icon: Cloud },
      { label: "Facebook", detail: "adilm.0", href: "https://www.facebook.com/adilm.0/", icon: Facebook },
    ],
  },
  {
    title: "Research and code",
    blurb: "Research identifiers and project profiles.",
    links: [
      { label: "ORCID", detail: `orcid.org/${ORCID_ID}`, href: `https://orcid.org/${ORCID_ID}`, icon: BadgeCheck },
      { label: "Google Scholar", detail: "Publications and citations", href: "https://scholar.google.ca/citations?user=k_j8BxQAAAAJ", icon: GraduationCap },
      { label: "ResearchGate", detail: "Adil-Mukhi-2", href: "https://www.researchgate.net/profile/Adil-Mukhi-2", icon: FlaskConical },
      { label: "GitHub", detail: "adilMukhi", href: "https://github.com/adilMukhi", icon: Github },
      { label: "Devpost", detail: "AdilM", href: "https://devpost.com/AdilM", icon: Code2 },
      { label: "Wikidata", detail: "Adil Mukhi (Q142268312)", href: WIKIDATA_ADIL_MUKHI, icon: Database },
    ],
  },
  {
    title: "Dr. Interested",
    blurb: "The youth led healthcare organization Adil Mukhi founded.",
    links: [
      { label: "Dr. Interested website", detail: "drinterested.org", href: "https://www.drinterested.org/", icon: Building2 },
      { label: "2026 Impact Report site", detail: "impact.drinterested.org", href: "https://impact.drinterested.org/", icon: BarChart3 },
      { label: "Dr. Interested Linktree", detail: "linktr.ee/dr.interested", href: "https://linktr.ee/dr.interested", icon: Link2 },
      { label: "Wikidata", detail: "Dr. Interested (Q142268592)", href: WIKIDATA_DR_INTERESTED, icon: Database },
    ],
  },
]


export const metadata: Metadata = profilesMetadata

export default function ProfilesPage() {
  const profilePageStructuredData = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": `${siteUrl}/profiles#profile-page`,
    url: `${siteUrl}/profiles`,
    name: "Adil Mukhi Follow & Profiles",
    mainEntity: {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Adil Mukhi",
      url: siteUrl,
      sameAs: [...new Set([WIKIDATA_ADIL_MUKHI, ...profileGroups.slice(0, 3).flatMap((group) => group.links.map((link) => link.href))])],
    },
  }

  return (
    <>
      <Header />
      <script
          id="profile-page-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: (JSON.stringify(profilePageStructuredData)).replace(/</g, "\\u003c") }}
        />
      <main className="min-h-screen bg-background page-transition">
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container max-w-5xl">
            <SEOBreadcrumbs items={[{ label: "Profiles", href: "/profiles", active: true }]} />

            <div className="mb-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <Image
                src="/pictures/adil-mukhi-portrait-closeup.jpg"
                alt="Adil Mukhi smiling"
                width={144}
                height={144}
                priority
                className="h-28 w-28 rounded-full object-cover shadow-xl ring-4 ring-background sm:h-36 sm:w-36"
                style={{ objectPosition: "50% 30%" }}
              />
              <div>
                <h1
                  className="mb-3 text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl"
                  style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
                >
                  Follow &amp; Profiles
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  Official social media and website profiles for Adil Mukhi, a public speaker, consultant and youth
                  advocate from Mississauga, Ontario.
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={CAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow transition hover:opacity-90"
                  >
                    <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                    Book a free 15 minute call
                  </a>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="inline-flex items-center gap-2 rounded-full border bg-card px-5 py-2.5 text-sm font-semibold transition hover:border-primary/60"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-12">
              {profileGroups.map((group) => (
                <section key={group.title} aria-labelledby={`group-${group.title.replace(/\W+/g, "-").toLowerCase()}`}>
                  <h2
                    id={`group-${group.title.replace(/\W+/g, "-").toLowerCase()}`}
                    className="text-2xl font-bold tracking-tight"
                    style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
                  >
                    {group.title}
                  </h2>
                  <p className="mb-4 text-muted-foreground">{group.blurb}</p>
                  <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer me"
                          className="group flex h-full items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:shadow-md"
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                            <link.icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block font-semibold text-foreground">{link.label}</span>
                            <span className="block truncate text-sm text-muted-foreground">{link.detail}</span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
