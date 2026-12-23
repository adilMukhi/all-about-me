"use client"

import CollectionGrid from "@/components/collection-grid"
import CertificatesModal from "@/components/certificates-modal"
import { certificates, type Certificate } from "@/data/certificates"
import { getCertificatePath } from "@/lib/seo-paths"

const slugOf = (certificate: Certificate) => getCertificatePath(certificate).split("/").pop() as string

// Additional certificates, ordered from most to least impactful for professional image
const ADDITIONAL_ORDER = [
  "canada-service-corps-glocal-120-hours",
  "results-canada-outstanding-youth",
  "results-canada-leadership-excellence",
  "global-youth-scholars-first-place",
  "google-data-analytics-professional-v2",
  "dbnc-civic-engagement",
  "rhf-difference-maker-recognition-2026",
  "young-canadians-parliament-graduation-2026",
  "young-canadians-parliament-graduation",
  "library-story-slam-first-place",
  "stemhiss-accomplishment-vp",
  "international-health-leaders-recognition",
  "medlife-global-leadership",
  "gen-writers-research-achievement",
  "stembuddies-third-place",
  "stemhiss-stem-history-scholar",
  "chem13-news-distinction-2026",
  "mitosisphere-semifinalist",
  "cpf-dites-le-en-video-third-place",
  "your-voice-is-power-runner-up",
  "biopage-appreciation-silver",
  "sdg-accelerator-completion",
  "noso-advocacy-achievement-2025",
  "gba-plus-introduction",
  "mfotg-certification",
  "ministry-labour-health-safety",
  "immigrant-refugee-mental-health-course",
  "fundamentals-social-epidemiology-research",
  "cosmic-us-honor-mention",
  "hnp-ontario-third-place",
  "ib-middle-years-programme-certificate",
  "hosa-maroon-leadership-certification",
  "hosa-navy-leadership",
  "see-different-honourable-mention",
  "medicine4youth-research-contribution",
  "sdg-accelerator-2025-sessions",
  "waterloo-intro-problem-solving-with-ai",
  "google-accelerate-job-search-with-ai",
  "wicking-preventing-dementia",
  "see-different-principles-dei",
  "blue-ocean-student-entrepreneurs-mini-course",
  "iiac-financial-literacy-youth-competition",
  "high-school-market-simulation-challenge-2024",
  "hnp-bc-advocates-for-change-workshop",
  "aid4need-certification-of-service",
  "datasphere-unicef-attendance",
  "hnp-earth-day-contribution",
  "project-green-challenge-2025",
  "our-digital-world-our-say",
  "hosa-bronze-participation-2026",
  "uhn-stem-pathways-participation-2026",
  "uhn-stem-pathways-participation",
  "national-biology-competition-2026-participation",
  "national-biology-competition-2025-participation",
  "cambridge-rethink-2025-participation",
  "glocal-essay-contest-2026-participation",
  "dixie-bloor-youth-employment",
  "genetics-and-beyond-completion",
  "biomedizone-immunology-research",
  "ashg-dna-day-essay-participation",
  "hosa-dental-professions-mini-series",
  "hosa-physical-therapy-mini-series",
  "imjo-2024-participation",
  "project-scruto-literary-recognition",
  "project-scruto-literary",
  "hnp-ontario-creativity-mention",
  "hnp-through-eyes-of-earth-arts",
  "hnp-ontario-earth-day-participation-2024",
  "cosmic-us-research-participation",
  "careerfest-2025-global-participant",
  "youthful-lawyers-2025-participation",
  "pq1-exam-participation-2025",
  "sketch-for-survival-junior-2025",
  "aid4need-healthcare-poster-contest",
  "forest-of-reading-yellow-cedar-participation",
  "gauss-contest-2022-participation",
  "pdsb-summer-coding-camp-2022",
  "hour-of-code-completion",
]

const rank = (certificate: Certificate) => {
  const i = ADDITIONAL_ORDER.indexOf(certificate.slug ?? "")
  return i === -1 ? ADDITIONAL_ORDER.length : i
}

const additionalCertificates = certificates.slice(6).sort((a, b) => rank(a) - rank(b))

// Certificates, used on the Background page and on /certificates
export default function CertificatesSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <CollectionGrid<Certificate>
      heading="Certificates"
      sectionId={showHeading ? "certificates-list" : undefined}
      showHeading={showHeading}
      groups={[
        { items: certificates.slice(0, 6) },
        { title: "Additional Certificates", items: additionalCertificates },
      ]}
      param="certificate"
      getSlug={slugOf}
      getHref={getCertificatePath}
      toCard={(certificate) => ({
        title: certificate.name,
        subtitle: certificate.issuer,
        date: certificate.date,
        description: certificate.description,
        image: certificate.image,
        imageAlt: `${certificate.name} certificate`,
        fit: "contain",
        tags: certificate.skills,
        sourceUrl: certificate.link?.startsWith("http") ? certificate.link : undefined,
      })}
      renderModal={({ item, isOpen, onClose, pageHref }) => (
        <CertificatesModal certificate={item} isOpen={isOpen} onClose={onClose} pageHref={pageHref} />
      )}
    />
  )
}
