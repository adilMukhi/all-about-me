import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"
const LAST_UPDATED = "December 22, 2026"

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "How Adil Mukhi researches, writes, dates and corrects the posts and pages on this site, including sourcing, quotations, figures and the use of AI.",
  alternates: { canonical: `${siteUrl}/editorial-policy` },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Editorial Policy | Adil Mukhi",
    description: "How the posts and pages on this site are sourced, dated and corrected.",
    url: `${siteUrl}/editorial-policy`,
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Editorial Policy" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Editorial Policy | Adil Mukhi",
    description: "How the posts and pages on this site are sourced, dated and corrected.",
    creator: "@adilm_0",
    site: "@adilm_0",
    images: [`${siteUrl}/og-image.png`],
  },
}

export default function EditorialPolicyPage() {
  return (
    <LegalPage
      title="Editorial Policy"
      slug="editorial-policy"
      lastUpdated={LAST_UPDATED}
      intro={
        <p>
          This page explains who writes the posts and pages on this site, how facts are checked, and how mistakes are
          corrected.
        </p>
      }
    >
      <h2>1. Who writes and publishes this site</h2>
      <p>
        Adil Mukhi writes and publishes everything on this site and is responsible for it. He is also the subject of
        many posts and the founder of Dr. Interested, so posts about his own work are first person accounts and are
        written that way. They are not independent reporting.
      </p>

      <h2>2. Types of posts</h2>
      <ul>
        <li>
          <strong>Reflections:</strong> first person accounts of events, awards, speaking and advocacy work, written
          from what Adil Mukhi saw and did.
        </li>
        <li>
          <strong>How to guides:</strong> practical guides for students, written from his own experience. They are not
          legal, medical or professional advice.
        </li>
      </ul>

      <h2>3. Sourcing and accuracy</h2>
      <ul>
        <li>Facts, figures and dates are checked against source material, such as official announcements, certificates, event pages and published reports.</li>
        <li>Figures for Dr. Interested come from its 2026 Annual Impact Report.</li>
        <li>Quotations from articles, videos and testimonials are exact. Skipped words are marked with &quot;...&quot; and nothing inside quotation marks is paraphrased.</li>
        <li>Numbers inside a quotation stay as originally stated. If a figure has since changed, the update appears in brackets after it.</li>
        <li>Captions and image descriptions describe only what is visible in the photo or known facts.</li>
        <li>Private individuals are not named without their permission.</li>
      </ul>

      <h2>4. Dates and updates</h2>
      <p>
        Each post shows its published date and, when it was edited later, an updated date. When an event happened on a
        different day than the post, the event date is recorded as well.
      </p>

      <h2 id="corrections">5. Corrections</h2>
      <p>
        If you find an error, email <a href="mailto:adilm@drinterested.org">adilm@drinterested.org</a> with the page
        address and what is wrong. Confirmed errors are fixed, and the updated date on the page changes. A significant
        correction is noted on the page itself.
      </p>

      <h2>6. Use of AI</h2>
      <p>
        AI tools help with drafting and editing, and a human reviews everything before it is published. The details are
        in the <a href="/ai-policy">AI &amp; Automated Access Policy</a>.
      </p>

      <h2>7. Paid work and independence</h2>
      <p>
        Adil Mukhi offers paid speaking and consulting, described on the <a href="/services">Services page</a>. Posts
        are not sponsored content. When a post covers an organization he works with, the post says so.
      </p>

      <h2>8. Contact</h2>
      <p>
        Questions about this policy or about a post: <a href="mailto:adilm@drinterested.org">adilm@drinterested.org</a>.
      </p>
    </LegalPage>
  )
}
