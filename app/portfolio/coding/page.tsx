import type { Metadata } from "next"
import { codingPortfolioMetadata } from "../../page-metadata"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Github, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "@/components/safe-image"
import { codingProjects } from "@/data/portfolio-items"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"

export const metadata: Metadata = codingPortfolioMetadata

export default function CodingPortfolioPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <section className="py-16 bg-gradient-to-b from-purple-50 to-background">
          <div className="container">
            <SEOBreadcrumbs
              items={[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Coding", href: "/portfolio/coding", active: true },
              ]}
            />
            <div className="flex items-center gap-2 mb-8">
              <Button variant="ghost" size="sm" asChild>
                <Link href="/portfolio">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to My Portfolios
                </Link>
              </Button>
            </div>

            <h1
              className="text-4xl font-bold tracking-tighter mb-8 sm:text-5xl"
              style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
            >
              Coding Portfolio
            </h1>
            <p className="text-muted-foreground max-w-3xl mb-8">
              A showcase of my software development projects, web applications, and coding experiments.
            </p>

            <div className="mb-8 inline-flex flex-col rounded-lg border border-primary/20 bg-white/60 px-5 py-4 dark:bg-card">
              <span
                className="text-3xl font-bold text-primary"
                style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
              >
                1,066,000
              </span>
              <span className="text-sm text-muted-foreground">
                views across the Dr. Interested websites in 2026, source: Dr. Interested 2026 Annual Impact Report
              </span>
            </div>

            <div className="flex flex-wrap gap-4 mb-16">
              <Button asChild variant="outline" size="lg">
                <a href="https://github.com/adilMukhi" target="_blank" rel="noopener noreferrer">
                  <Github className="mr-2 h-5 w-5" />
                  Check out my GitHub
                </a>
              </Button>
              <Button asChild variant="outline" size="lg">
                <a href="https://devpost.com/AdilM" target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="mr-2 h-5 w-5" />
                  Check out my Devpost
                </a>
              </Button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {codingProjects.map((project, index) => (
                <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                  <div className="relative h-48">
                    <Image
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 700px"
                      className="object-cover"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle as="h2" style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="flex justify-between">
                    <Button asChild>
                      <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href={project.codeLink} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>

            <div className="mt-12 text-center">
              <Button asChild>
                <Link href="/portfolio">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to All Portfolios
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <PageLayout />
    </>
  )
}
