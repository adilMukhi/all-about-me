import type { MetadataRoute } from "next"
import { getPublishedPosts } from "@/lib/blog"
import { certificates } from "@/data/certificates"
import { educationData } from "@/data/education"
import { honorsAwards } from "@/data/honors-awards"
import { mediaItems } from "@/data/media-items"
import { portfolioItems } from "@/data/portfolio-items"
import { workExperiences } from "@/data/work-experience"
import { getCertificatePath, getEducationPath, getHonorPath, getMediaPath, standaloneMediaItems, getWorkExperiencePath, getVolunteerPath } from "@/lib/seo-paths"
import { volunteerWork } from "@/data/volunteer-work"
import { testimonials, getTestimonialPath } from "@/data/testimonials"
import { videos, getVideoPath, getVideoThumbnail } from "@/data/videos"

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

  // Current date for lastModified
  const currentDate = new Date()

  // Main pages with comprehensive coverage
  const mainPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/experience/drinterested`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/certificates`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/education`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/volunteer`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/honors`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/testimonials`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/background`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/portfolio/writing`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/coding`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/research`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/spoken-word`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/portfolio/art-sports`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/media`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    {
      url: `${baseUrl}/media-inquiries`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/media-inquiries/biography`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/media-inquiries/headshots`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/watch`,
      lastModified: currentDate,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/profiles`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${baseUrl}/ai-policy`,
      lastModified: currentDate,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ]

  // Next's sitemap serializer does not XML-escape the <video:*> extension
  // fields, so an unescaped & / < / > in a title or description produces
  // invalid XML. Escape them here.
  const xmlText = (value: string) =>
    value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

  const videoRoutes: MetadataRoute.Sitemap = videos.map((video) => {
    const publicationDate = new Date(video.date)
    const hasValidDate = !Number.isNaN(publicationDate.getTime())
    return {
      url: `${baseUrl}${getVideoPath(video)}`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: video.category === "TEDx Talk" ? 0.8 : 0.7,
      videos: [
        {
          title: xmlText(video.title.slice(0, 100)),
          thumbnail_loc: xmlText(getVideoThumbnail(video, baseUrl)),
          description: xmlText(video.description.slice(0, 2048)),
          player_loc: xmlText(
            video.platform === "youtube"
              ? `https://www.youtube-nocookie.com/embed/${video.videoId}`
              : video.watchUrl,
          ),
          ...(hasValidDate ? { publication_date: publicationDate.toISOString() } : {}),
        },
      ],
    }
  })

  // Blog / image filenames contain spaces and parentheses — encode for valid <image:loc>.
  const encodeImg = (path: string) =>
    /^https?:\/\//i.test(path)
      ? path
      : `${baseUrl}${encodeURI(path).replace(/\(/g, "%28").replace(/\)/g, "%29")}`

  // Blog posts with proper date handling + image references
  const blogRoutes: MetadataRoute.Sitemap = getPublishedPosts()
    .filter((post) => post.slug && post.date)
    .map((post) => {
      const images = Array.from(
        new Set([post.image, ...(post.images ?? [])].filter(Boolean).map((p) => encodeImg(p as string))),
      )
      return {
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.updated),
        changeFrequency: "monthly" as const,
        priority: 0.7,
        ...(images.length ? { images } : {}),
      }
    })

  // Portfolio items if they have individual pages
  const portfolioRoutes: MetadataRoute.Sitemap = portfolioItems
    .filter(
      (item): item is (typeof portfolioItems)[number] & { link: string } =>
        "link" in item && typeof item.link === "string" && item.link.startsWith("/"),
    )
    .map((item) => ({
      url: `${baseUrl}${item.link}`,
      lastModified: "date" in item && item.date ? new Date(item.date) : currentDate,
      changeFrequency: "monthly",
      priority: 0.6,
    }))

  const experienceRoutes: MetadataRoute.Sitemap = workExperiences
    .filter((experience) => experience.company !== "Dr. Interested")
    .map((experience) => ({
      url: `${baseUrl}${getWorkExperiencePath(experience)}`,
      lastModified: currentDate,
      changeFrequency: "monthly",
      priority: 0.7,
    }))

  const certificateRoutes: MetadataRoute.Sitemap = certificates.map((certificate) => ({
    url: `${baseUrl}${getCertificatePath(certificate)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const educationRoutes: MetadataRoute.Sitemap = educationData.map((education) => ({
    url: `${baseUrl}${getEducationPath(education)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.65,
  }))

  const volunteerRoutes: MetadataRoute.Sitemap = volunteerWork.map((volunteer) => ({
    url: `${baseUrl}${getVolunteerPath(volunteer)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const honorRoutes: MetadataRoute.Sitemap = honorsAwards.map((award) => ({
    url: `${baseUrl}${getHonorPath(award)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const mediaRoutes: MetadataRoute.Sitemap = standaloneMediaItems.map((item) => ({
    url: `${baseUrl}${getMediaPath(item)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  const testimonialRoutes: MetadataRoute.Sitemap = testimonials.map((testimonial) => ({
    url: `${baseUrl}${getTestimonialPath(testimonial)}`,
    lastModified: currentDate,
    changeFrequency: "monthly",
    priority: 0.6,
  }))

  return [
    ...mainPages,
    ...blogRoutes,
    ...portfolioRoutes,
    ...experienceRoutes,
    ...certificateRoutes,
    ...educationRoutes,
    ...volunteerRoutes,
    ...honorRoutes,
    ...mediaRoutes,
    ...testimonialRoutes,
    ...videoRoutes,
  ]
}
