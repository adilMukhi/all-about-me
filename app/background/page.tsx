import type { Metadata } from "next"
import { backgroundMetadata } from "@/app/page-metadata"
import ClientBackgroundPage from "./ClientBackgroundPage"
import { WIKIDATA_ADIL_MUKHI, ORCID_ID } from "@/lib/site"
import { FaqSection } from "@/components/faq-section"
import { aboutFaqs } from "@/lib/faqs"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteUrl}/background#profile`,
  url: `${siteUrl}/background`,
  name: "Adil Mukhi, Background",
  inLanguage: "en-CA",
  mainEntity: {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "Adil Mukhi",
    url: siteUrl,
    jobTitle: "Public Speaker, Consultant & Youth Advocate",
    description:
      "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario, a 2026 recipient of the Ontario Medal for Young Volunteers and the founder of Dr. Interested.",
    sameAs: [WIKIDATA_ADIL_MUKHI, `https://orcid.org/${ORCID_ID}`],
  },
}

export const metadata: Metadata = backgroundMetadata

export default function BackgroundPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd).replace(/</g, "\\u003c") }} />
      <ClientBackgroundPage />
      <FaqSection id="about-faq" heading="Who is Adil Mukhi? Quick answers" path="/background" items={aboutFaqs} />
    </>
  )
}
