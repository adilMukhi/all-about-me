import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import SafeImage from "@/components/safe-image"
import SchoolRolesBreakdown from "@/components/school-roles-breakdown"
import { ArrowLeft, ExternalLink, Sparkles } from "lucide-react"

import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { workExperiences } from "@/data/work-experience"
import { getWorkExperienceBySlug, getWorkExperiencePath, metaDescription, seoTitle } from "@/lib/seo-paths"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

export function generateStaticParams() {
  return workExperiences
    .filter((experience) => experience.company !== "Dr. Interested")
    .map((experience) => ({ slug: experience.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const experience = getWorkExperienceBySlug(slug)

  if (!experience || experience.company === "Dr. Interested") {
    return {
      title: "Experience",
      description: "Explore Adil Mukhi's experience.",
    }
  }

  const title = `${experience.title} at ${experience.company}`
  const description = metaDescription(experience.longDescription || experience.description)

  return {
    title: seoTitle(title),
    description,
    alternates: {
      canonical: `${siteUrl}${getWorkExperiencePath(experience)}`,
    },
    openGraph: {
      type: "website",
      siteName: "Adil Mukhi",
      url: `${siteUrl}${getWorkExperiencePath(experience)}`,
      title,
      description,
      images: [{ url: `${siteUrl}${experience.image}`, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}${experience.image}`],
    },
  }
}

export default async function ExperienceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const experience = getWorkExperienceBySlug(slug)

  if (!experience || experience.company === "Dr. Interested") {
    notFound()
  }

  const canonicalPath = getWorkExperiencePath(experience)
  const pageTitle = `${experience.title} at ${experience.company}`
  const canonicalUrl = `${siteUrl}${canonicalPath}`
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": `${canonicalUrl}#webpage`,
      name: pageTitle,
      url: canonicalUrl,
      description: experience.longDescription || experience.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      ...(experience.image ? { primaryImageOfPage: `${siteUrl}${experience.image}` } : {}),
      mentions: [
        { "@type": "Organization", name: experience.company },
        ...experience.skills.map((skill) => ({ "@type": "Thing", name: skill })),
      ],
      inLanguage: "en-CA",
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      hasOccupation: {
        "@type": "Occupation",
        name: experience.title,
        occupationalCategory: experience.company,
      },
      memberOf: {
        "@type": "Organization",
        name: experience.company,
        ...(experience.link && experience.link.startsWith("http") ? { url: experience.link } : {}),
      },
    },
  ]

  return (
    <>
      <Header />
      <script
        id={`experience-${experience.slug}-structured-data`}
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: (JSON.stringify(structuredData)).replace(/</g, "\\u003c") }}
      />
      <main className="min-h-screen bg-background page-transition">
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container">
            <SEOBreadcrumbs
              items={[
                { label: "Experience", href: "/experience" },
                { label: experience.company, href: canonicalPath, active: true },
              ]}
            />

            <Button variant="ghost" size="sm" asChild className="mb-8">
              <Link href="/experience">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Experience Library
              </Link>
            </Button>

            <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary mb-5">
                  <Sparkles className="h-4 w-4" />
                  Experience
                </div>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl" style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
                  {experience.title}
                </h1>
                <p className="mt-4 text-2xl font-semibold text-primary">{experience.company}</p>
                <p className="mt-2 text-lg text-muted-foreground">{experience.period}</p>
                <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground">
                  {experience.longDescription || experience.description}
                </p>

                {experience.progression && experience.progression.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-2xl font-semibold mb-4">Role Progression</h2>
                    <div className="space-y-4">
                      {experience.progression.map((role) => (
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

                {experience.schoolRoles && experience.schoolRoles.length > 0 && (
                  <div className="mt-10">
                    <h2 className="text-2xl font-semibold mb-4">Roles</h2>
                    <SchoolRolesBreakdown roles={experience.schoolRoles} headingAs="h3" />
                  </div>
                )}
              </div>

              <div className="space-y-6">
                <SafeImage
                  src={experience.image || "/placeholder.svg"}
                  alt={`${experience.title} at ${experience.company}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, (max-width: 1400px) 60vw, 800px"
                  className="object-cover"
                  wrapperClassName="relative aspect-[4/3] overflow-hidden rounded-2xl border bg-card shadow-lg"
                />

                {experience.images && experience.images.length > 0 && (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {experience.images.map((image, index) => (
                      <SafeImage
                        key={image}
                        src={image}
                        alt={`${experience.company} image ${index + 1}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                        className="object-cover"
                        wrapperClassName="relative aspect-video overflow-hidden rounded-xl border"
                      />
                    ))}
                  </div>
                )}

                {experience.stats && experience.stats.length > 0 && (
                  <div className="rounded-2xl border bg-card p-6 shadow-sm">
                    <h2 className="text-xl font-semibold mb-4">Key Impact</h2>
                    <ul className="space-y-3 text-sm text-muted-foreground">
                      {experience.stats.map((stat) => (
                        <li key={stat} className="flex gap-2">
                          <span className="text-primary">•</span>
                          <span>{stat}</span>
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
                {experience.skills.map((skill) => (
                  <Badge key={skill} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>

              {experience.link && (
                <div className="mt-6">
                  <Button asChild>
                    <a href={experience.link} target="_blank" rel="noopener noreferrer">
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