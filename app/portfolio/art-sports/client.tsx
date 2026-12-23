"use client"

import { useState } from "react"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Camera, Palette, Eye, ExternalLink } from "lucide-react"
import Link from "next/link"
import Image from "@/components/safe-image"
import { artProjects, sportsAchievements } from "@/data/portfolio-items"
import { ArtModal } from "@/components/art-modal"
import { SpokenWordSection } from "@/components/portfolio/spoken-word-section"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"

export default function ArtSportsPortfolioPageClient() {
  // Map icons to art projects
  const artProjectsWithIcons = artProjects.map((project) => ({
    ...project,
    icon: project.title.includes("Photography") ? Camera : Palette,
  }))

  const [selectedArtProject, setSelectedArtProject] = useState<{
    title: string
    images: string[]
  } | null>(null)


  const openArtModal = (title: string, images: string[]) => {
    setSelectedArtProject({ title, images })
  }

  const closeArtModal = () => {
    setSelectedArtProject(null)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <section className="py-16 bg-gradient-to-b from-orange-50 to-background">
          <div className="container">
            <SEOBreadcrumbs
              items={[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Creative & Sports", href: "/portfolio/art-sports", active: true },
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
              Creative & Sports Portfolio
            </h1>
            <p className="text-muted-foreground max-w-3xl mb-16">
              A showcase of my creative works and athletic achievements.
            </p>

            {/* Sports Section */}
            <div className="mb-16">
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
                Sports Achievements
              </h2>

              <div className="mb-8">
                <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-lg font-semibold mb-2">NCSA Sports Profile</h3>
                        <p className="text-muted-foreground">
                          Check out my official NCSA recruiting profile for tennis achievements and statistics.
                        </p>
                      </div>
                      <Button asChild variant="outline">
                        <Link
                          href="https://www.ncsasports.org/mens-tennis-recruiting/international/can/adil-mukhi"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View NCSA Profile
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mb-8">
                <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold mb-4">Intramural Sports</h3>
                    <p className="text-muted-foreground mb-4">
                      I actively participate in various intramural sports, staying engaged in competitive athletics
                      across multiple disciplines:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {["Badminton", "Volleyball", "Dodgeball", "Table Tennis", "Soccer"].map((sport) => (
                        <Badge key={sport} variant="secondary" className="bg-green-100 text-green-800">
                          {sport}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {sportsAchievements.map((achievement, index) => (
                <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg mb-6">
                  <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/2">
                      <div className="relative aspect-video w-full">
                        {achievement.videoId ? (
                          <iframe
                            className="absolute inset-0 h-full w-full"
                            src={`https://www.youtube.com/embed/${achievement.videoId}?autoplay=1&mute=1&loop=1&playlist=${achievement.videoId}&playsinline=1&rel=0&modestbranding=1`}
                            title={achievement.title}
                            allow="autoplay; encrypted-media; picture-in-picture"
                            allowFullScreen
                          />
                        ) : (
                          <Image src={achievement.image} alt={achievement.title} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                        )}
                      </div>
                    </div>
                    <div className="md:w-1/2">
                      <CardHeader>
                        <CardTitle style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>{achievement.title}</CardTitle>
                        <CardDescription>{achievement.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex flex-wrap gap-2">
                          {achievement.tags.map((tag) => (
                            <Badge key={tag} variant="secondary">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <SpokenWordSection />

            {/* Art Projects Section */}
            <div>
              <h2 className="text-2xl font-bold mb-6" style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>
                Art Projects
              </h2>
              <div className="mb-8 flex justify-center">
                <a
                  href="https://feeling-creations.com/articles/artist-adil-mukhi-on-innovation-and-environmental-art"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-[450px]"
                >
                  <img
                    src="https://images.squarespace-cdn.com/content/v1/68e1be9512be5f7bb811355c/b72fc8af-3804-4154-a505-1263bc1caa69/as+featured+FC+FULL+HORIZONTAL.jpg?format=1000w"
                    alt="As Featured on Feeling Creative"
                    className="w-full h-auto block rounded-lg"
                  />
                </a>
              </div>
              <div className="grid gap-6 md:grid-cols-2">
                {artProjectsWithIcons.map((project, index) => (
                  <Card key={index} className="overflow-hidden transition-all duration-300 hover:shadow-lg">
                    <div className="relative h-48">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1400px) 50vw, 700px"
                        // Animated WebP files are served as they are, so skip the image optimizer for them.
                        unoptimized={project.image?.endsWith(".webp")}
                        className="object-cover"
                      />
                    </div>
                    <CardHeader className="flex flex-row items-center gap-4">
                      <project.icon className="h-8 w-8" />
                      <div>
                        <CardTitle style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}>{project.title}</CardTitle>
                        <CardDescription>{project.description}</CardDescription>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Button
                        variant="outline"
                        className="w-full flex items-center justify-center gap-2 bg-transparent"
                        onClick={() => openArtModal(project.title, project.images || [project.image])}
                      >
                        <Eye className="h-4 w-4" />
                        See Final Piece
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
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

      {/* Art Modal */}
      {selectedArtProject && (
        <ArtModal
          isOpen={!!selectedArtProject}
          onClose={closeArtModal}
          title={selectedArtProject.title}
          images={selectedArtProject.images}
        />
      )}

      <PageLayout />
    </>
  )
}
