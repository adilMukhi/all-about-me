import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "@/components/safe-image"
import SchoolRolesBreakdown from "@/components/school-roles-breakdown"
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react"

import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { volunteerWork } from "@/data/volunteer-work"
import { getVolunteerBySlug, getVolunteerPath, metaDescription, seoTitle } from "@/lib/seo-paths"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

export function generateStaticParams() {
  return volunteerWork.map((volunteer) => ({ slug: getVolunteerPath(volunteer).split("/").pop() as string }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const volunteer = getVolunteerBySlug(slug)

  if (!volunteer) {
    return {
      title: "Volunteer Work",
      description: "Explore Adil Mukhi's volunteer.",
    }
  }

  const title = `${volunteer.role} at ${volunteer.organization}`
  const description = metaDescription(volunteer.description)

  return {
    title: seoTitle(title),
    description,
    alternates: {
      canonical: `${siteUrl}${getVolunteerPath(volunteer)}`,
    },
    openGraph: {
      type: "website",
      siteName: "Adil Mukhi",
      url: `${siteUrl}${getVolunteerPath(volunteer)}`,
      title,
      description,
      images: [{ url: `${siteUrl}${volunteer.image}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}${volunteer.image}`],
    },
  }
}

export default async function VolunteerDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const volunteer = getVolunteerBySlug(slug)

  if (!volunteer) {
    notFound()
  }

  const canonicalPath = getVolunteerPath(volunteer)
  const pageTitle = `${volunteer.role} | ${volunteer.organization}`
  const canonicalUrl = `${siteUrl}${canonicalPath}`
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      name: pageTitle,
      url: canonicalUrl,
      description: volunteer.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      ...(volunteer.image ? { primaryImageOfPage: `${siteUrl}${volunteer.image}` } : {}),
      mentions: [
        { "@type": "Organization", name: volunteer.organization },
        ...volunteer.skills.map((skill) => ({ "@type": "Thing", name: skill })),
      ],
      inLanguage: "en-CA",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      memberOf: {
        "@type": "Organization",
        name: volunteer.organization,
        ...(volunteer.link && volunteer.link.startsWith("http") ? { url: volunteer.link } : {}),
      },
    },
  ]

  return (
    <>
      <Header />
      <script
        id={`volunteer-${volunteer.role}-structured-data`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: (JSON.stringify(structuredData)).replace(/</g, "\\u003c") }}
      />
      <main className="min-h-screen bg-background page-transition">
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container">
            <SEOBreadcrumbs
              items={[
                { label: "Volunteer Work", href: "/volunteer" },
                { label: volunteer.role, href: canonicalPath, active: true },
              ]}
            />

            <Button variant="ghost" size="sm" asChild className="mb-8">
              <Link href="/volunteer">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Volunteer Work
              </Link>
            </Button>

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-5">
                  <Sparkles className="h-4 w-4" />
                  Volunteer role
                </div>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl" style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
                  {volunteer.role}
                </h1>
                <p className="mt-4 text-2xl font-semibold text-primary">{volunteer.organization}</p>
                <p className="mt-2 text-lg text-muted-foreground">{volunteer.period}</p>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">{volunteer.description}</p>

                {volunteer.schoolRoles && volunteer.schoolRoles.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-2xl font-semibold mb-4">Roles</h2>
                    <SchoolRolesBreakdown roles={volunteer.schoolRoles} headingAs="h3" />
                  </div>
                )}

                {volunteer.sideRoles && volunteer.sideRoles.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-2xl font-semibold mb-4">Side Roles</h2>
                    <ul className="space-y-2 text-muted-foreground">
                      {volunteer.sideRoles.map((side) => (
                        <li key={side.role} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>
                            {side.role} ({side.period})
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {volunteer.progression && volunteer.progression.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-2xl font-semibold mb-4">Progression</h2>
                    <div className="space-y-4">
                      {volunteer.progression.map((role) => (
                        <div key={`${role.role}-${role.period}`} className="rounded-xl border bg-card p-4 shadow-sm">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-semibold">{role.role}</h3>
                            <Badge variant="outline">{role.period}</Badge>
                          </div>
                          {role.description && <p className="mt-2 text-sm text-muted-foreground">{role.description}</p>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <div className="overflow-hidden rounded-2xl border bg-card shadow-lg">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={volunteer.image || "/placeholder.svg"}
                      alt={`${volunteer.role} at ${volunteer.organization}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, (max-width: 1400px) 60vw, 800px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {volunteer.stats && volunteer.stats.length > 0 && (
                  <div className="rounded-2xl border bg-card p-6 shadow-sm">
                    <h2 className="text-xl font-semibold mb-4">Key Impact</h2>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {volunteer.stats.map((stat) => (
                        <li key={stat} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{stat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {volunteer.progression && volunteer.progression.length > 0 && (
                  <div className="rounded-2xl border bg-card p-6 shadow-sm">
                    <h2 className="text-xl font-semibold mb-4">Earlier Roles</h2>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {volunteer.progression.map((role) => (
                        <li key={role.role} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{role.role}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-10 rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="text-xl font-semibold mb-4">Skills Developed</h2>
              <div className="flex flex-wrap gap-2">
                {volunteer.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>

              {volunteer.link && (
                <div className="mt-6">
                  <Button asChild>
                    <a href={volunteer.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      Visit Organization
                    </a>
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <PageLayout />
    </>
  )
}