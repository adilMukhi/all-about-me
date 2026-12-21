import { certificates, type Certificate } from "@/data/certificates"
import { educationData, type Education } from "@/data/education"
import { honorsAwards, type Award } from "@/data/honors-awards"
import { mediaItems, type MediaItem } from "@/data/media-items"
import { workExperiences, type WorkExperience } from "@/data/work-experience"
import { volunteerWork, type VolunteerWork } from "@/data/volunteer-work"
import { videos, type VideoItem } from "@/data/videos"

import { slugify } from "@/lib/slugify"

export { slugify }

export const drInterestedExperiencePath = "/experience/drinterested"


export function getWorkExperiencePath(experience: WorkExperience) {
  if (experience.company === "Dr. Interested") {
    return drInterestedExperiencePath
  }

  return `/experience/${experience.slug}`
}

export function getWorkExperienceBySlug(slug: string) {
  return workExperiences.find((experience) => experience.slug === slug)
}

export function getCertificatePath(certificate: Certificate) {
  return `/certificates/${certificate.slug || slugify(certificate.name)}`
}

export function getCertificateBySlug(slug: string) {
  return certificates.find((certificate) => (certificate.slug || slugify(certificate.name)) === slug)
}

export function getEducationPath(education: Education) {
  return `/education/${education.slug}`
}

export function getEducationBySlug(slug: string) {
  return educationData.find((education) => education.slug === slug)
}

export function getVolunteerPath(volunteer: VolunteerWork) {
  return `/volunteer/${slugify(`${volunteer.role}-${volunteer.organization}`)}`
}

export function getVolunteerBySlug(slug: string) {
  return volunteerWork.find((volunteer) => slugify(`${volunteer.role}-${volunteer.organization}`) === slug)
}

export function getHonorPath(award: Award) {
  return `/honors/${slugify(`${award.title}-${award.issuer}`)}`
}

export function getHonorBySlug(slug: string) {
  return honorsAwards.find((award) => slugify(`${award.title}-${award.issuer}`) === slug)
}

// A media item that is also a video has one page: its /watch page. Its old /media URL redirects there.
const linkKey = (url: string) => {
  try {
    const u = new URL(url)
    const v = u.searchParams.get("v")
    if (v) return `yt:${v}`
    if (u.hostname === "youtu.be") return `yt:${u.pathname.slice(1)}`
    return `${u.hostname.replace(/^www\./, "")}${u.pathname}`.replace(/\/$/, "").toLowerCase()
  } catch {
    return url
  }
}

export function getVideoForMedia(item: Pick<MediaItem, "link">): VideoItem | undefined {
  return videos.find((video) => linkKey(video.watchUrl) === linkKey(item.link))
}

export function getMediaForVideo(video: Pick<VideoItem, "watchUrl">): MediaItem | undefined {
  return mediaItems.find((item) => linkKey(item.link) === linkKey(video.watchUrl))
}

export function getMediaSlug(item: MediaItem) {
  return slugify(`${item.title}-${item.publication}`)
}

export function getMediaPath(item: MediaItem) {
  const video = getVideoForMedia(item)
  return video ? `/watch/${video.slug}` : `/media/${getMediaSlug(item)}`
}

/** Media items that keep their own /media page (the rest live on /watch). */
export const standaloneMediaItems = mediaItems.filter((item) => !getVideoForMedia(item))

export function getMediaBySlug(slug: string) {
  return standaloneMediaItems.find((item) => getMediaSlug(item) === slug)
}
// Search results show about 155 characters of a description, so longer text is cut at a word break
export function metaDescription(text: string, max = 155) {
  // Drop markup, then any stray angle brackets, so no fragment of a tag can survive
  const clean = text.replace(/<[^>]*>/g, " ").replace(/[<>]/g, "").replace(/\s+/g, " ").trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s-]+$/, "")}…`
}

// Search results show about 60 characters of a title; long titles skip the "| Adil Mukhi" suffix so the meaningful part fits
export function seoTitle(title: string) {
  return title.length > 47 ? { absolute: title } : title
}
