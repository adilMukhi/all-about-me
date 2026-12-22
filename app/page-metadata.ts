import type { Metadata } from "next"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"
const defaultOgImage = {
  url: `${siteUrl}/og-image.png`,
  width: 1200,
  height: 630,
}

const defaultTwitter = {
  card: "summary_large_image" as const,
  creator: "@adilm_0",
  site: "@adilm_0",
  images: ["/og-image.png"],
}

export const homeMetadata: Metadata = {
  title: { absolute: "Adil Mukhi | Public Speaker, Consultant & Youth Advocate" },
  description:
    "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario. Ontario Medal for Young Volunteers recipient and founder of Dr. Interested. Book a free 15 minute call.",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Adil Mukhi | Public Speaker, Consultant & Youth Advocate",
    description:
      "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario. Ontario Medal for Young Volunteers recipient and founder of Dr. Interested. Book a free 15 minute call.",
    url: `${siteUrl}/`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi, public speaker, consultant and youth advocate" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Adil Mukhi | Public Speaker, Consultant & Youth Advocate",
    description:
      "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario. Ontario Medal for Young Volunteers recipient and founder of Dr. Interested. Book a free 15 minute call.",
  },
}

export const backgroundMetadata: Metadata = {
  title: "Who Is Adil Mukhi? Background and Awards",
  description:
    "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario: Ontario Medal for Young Volunteers (2026), TEDx speaker, founder of Dr. Interested and SickKids youth advisor.",
  alternates: {
    canonical: `${siteUrl}/background`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Who Is Adil Mukhi? Background and Awards",
    description:
      "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario: Ontario Medal for Young Volunteers (2026), TEDx speaker, founder of Dr. Interested and SickKids youth advisor.",
    url: `${siteUrl}/background`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Background" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Who Is Adil Mukhi? Background and Awards | Adil Mukhi",
    description:
      "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario: Ontario Medal for Young Volunteers (2026), TEDx speaker, founder of Dr. Interested and SickKids youth advisor.",
  },
}

export const portfolioMetadata: Metadata = {
  title: "Portfolio",
  description:
    "Adil Mukhi's portfolio: published writing and op eds, health research with DOIs, coding projects, and Creative & Sports with spoken word, tennis and art.",
  alternates: {
    canonical: `${siteUrl}/portfolio`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Portfolio",
    description:
      "Adil Mukhi's portfolio: published writing and op eds, health research with DOIs, coding projects, and Creative & Sports with spoken word, tennis and art.",
    url: `${siteUrl}/portfolio`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Portfolio | Adil Mukhi",
    description:
      "Adil Mukhi's portfolio: published writing and op eds, health research with DOIs, coding projects, and Creative & Sports with spoken word, tennis and art.",
  },
}

export const blogMetadata: Metadata = {
  title: "Blog: Student How-To Guides and Stories",
  description:
    "Student guides and stories from Adil Mukhi: start a passion project or nonprofit, find research in high school, join a youth council and write spoken word.",
  keywords: [
    "Adil Mukhi news",
    "Adil Mukhi blog",
    "how to start a passion project in high school",
    "how to start a nonprofit as a teen in Canada",
    "research experience in high school",
    "40 volunteer hours Ontario",
    "youth advisory council Canada",
    "how to write spoken word poetry",
    "how to start a school club",
    "Ontario Medal for Young Volunteers",
    "news updates",
    "youth advocacy",
    "research experience",
    "public speaking",
    "community leadership",
    "SickKids",
    "Children First Canada",
    "Dr. Interested",
    "youth leadership blog",
    "leadership stories",
  ],
  alternates: {
    canonical: `${siteUrl}/blog`,
  },
  openGraph: {
    type: "website",
    title: "Blog | Adil Mukhi",
    description:
      "Student guides and stories from Adil Mukhi: start a passion project or nonprofit, find research in high school, join a youth council and write spoken word.",
    url: `${siteUrl}/blog`,
    siteName: "Adil Mukhi",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Adil Mukhi's Blog",
      },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Blog | Adil Mukhi",
    description:
      "Student guides and stories from Adil Mukhi: start a passion project or nonprofit, find research in high school, join a youth council and write spoken word.",
  },
}

export const experienceIndexMetadata: Metadata = {
  title: "Experience Library",
  description:
    "Adil Mukhi's experience: founder of Dr. Interested, SickKids youth advisor, Results Canada lead and roles in youth advocacy, research and public speaking.",
  alternates: {
    canonical: `${siteUrl}/experience`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Experience Library",
    description:
      "Adil Mukhi's experience: founder of Dr. Interested, SickKids youth advisor, Results Canada lead and roles in youth advocacy, research and public speaking.",
    url: `${siteUrl}/experience`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Experience Library" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Experience Library | Adil Mukhi",
    description:
      "Adil Mukhi's experience: founder of Dr. Interested, SickKids youth advisor, Results Canada lead and roles in youth advocacy, research and public speaking.",
  },
}

export const certificateIndexMetadata: Metadata = {
  title: "Certificates & Credentials",
  description:
    "Adil Mukhi's certificates in healthcare, research ethics, first aid, data analytics and leadership, each with the issuer, date and its own page.",
  alternates: {
    canonical: `${siteUrl}/certificates`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Certificates & Credentials",
    description:
      "Adil Mukhi's certificates in healthcare, research ethics, first aid, data analytics and leadership, each with the issuer, date and its own page.",
    url: `${siteUrl}/certificates`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Certificates and Credentials" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Certificates & Credentials | Adil Mukhi",
    description:
      "Adil Mukhi's certificates in healthcare, research ethics, first aid, data analytics and leadership, each with the issuer, date and its own page.",
  },
}

export const educationIndexMetadata: Metadata = {
  title: "Education & Training",
  description:
    "Adil Mukhi's education: IB Diploma student at Glenforest Secondary in Mississauga, plus university and hospital programs in medicine, research and leadership.",
  alternates: {
    canonical: `${siteUrl}/education`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Education & Training",
    description:
      "Adil Mukhi's education: IB Diploma student at Glenforest Secondary in Mississauga, plus university and hospital programs in medicine, research and leadership.",
    url: `${siteUrl}/education`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Education and Training" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Education & Training | Adil Mukhi",
    description:
      "Adil Mukhi's education: IB Diploma student at Glenforest Secondary in Mississauga, plus university and hospital programs in medicine, research and leadership.",
  },
}

export const volunteerIndexMetadata: Metadata = {
  title: "Volunteer Work",
  description:
    "Adil Mukhi's volunteer work in Mississauga and beyond: community service, youth leadership, research volunteering and 3,000+ hours logged.",
  alternates: {
    canonical: `${siteUrl}/volunteer`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Volunteer Work",
    description:
      "Adil Mukhi's volunteer work in Mississauga and beyond: community service, youth leadership, research volunteering and 3,000+ hours logged.",
    url: `${siteUrl}/volunteer`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Volunteer Work" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Volunteer Work | Adil Mukhi",
    description:
      "Adil Mukhi's volunteer work in Mississauga and beyond: community service, youth leadership, research volunteering and 3,000+ hours logged.",
  },
}

export const honorsIndexMetadata: Metadata = {
  title: "Honors & Awards",
  description:
    "Adil Mukhi's awards: Ontario Medal for Young Volunteers, Top 20 Under 18 in Canada, Rick Hansen Difference Maker, Biology Olympiad silver and Civic Awards.",
  keywords: [
    "Adil Mukhi awards",
    "Adil Mukhi Ontario Medal",
    "Ontario Medal for Young Volunteers",
    "Rick Hansen Difference Maker",
    "Future is NOW Top 20 Under 18",
    "Ontario Volunteer Service Award",
    "City of Mississauga Civic Award",
    "Canadian Biology Olympiad",
  ],
  alternates: {
    canonical: `${siteUrl}/honors`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Honors & Awards | Adil Mukhi, Ontario Medal for Young Volunteers",
    description:
      "Adil Mukhi's awards: Ontario Medal for Young Volunteers, Top 20 Under 18 in Canada, Rick Hansen Difference Maker, Biology Olympiad silver and Civic Awards.",
    url: `${siteUrl}/honors`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Honors and Awards" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Honors & Awards | Adil Mukhi",
    description:
      "Adil Mukhi's awards: Ontario Medal for Young Volunteers, Top 20 Under 18 in Canada, Rick Hansen Difference Maker, Biology Olympiad silver and Civic Awards.",
  },
}

const testimonialsDescription =
  "Recommendations for Adil Mukhi from researchers, mentors, managers and clients at the University of Toronto, Children First Canada, Results Canada and more."

export const testimonialsIndexMetadata: Metadata = {
  title: "Testimonials & Recommendations",
  description: testimonialsDescription,
  alternates: {
    canonical: `${siteUrl}/testimonials`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Testimonials & Recommendations for Adil Mukhi",
    description: testimonialsDescription,
    url: `${siteUrl}/testimonials`,
    images: [{ ...defaultOgImage, alt: "Testimonials and recommendations for Adil Mukhi" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Testimonials & Recommendations | Adil Mukhi",
    description: testimonialsDescription,
  },
}

export const mediaIndexMetadata: Metadata = {
  title: "Media Coverage",
  description:
    "Adil Mukhi in the news: OMNI, CBC Radio, the UN Human Rights Office and youth podcasts on his advocacy, Dr. Interested and the Ontario Medal.",
  alternates: {
    canonical: `${siteUrl}/media`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Media Coverage",
    description:
      "Adil Mukhi in the news: OMNI, CBC Radio, the UN Human Rights Office and youth podcasts on his advocacy, Dr. Interested and the Ontario Medal.",
    url: `${siteUrl}/media`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Media Coverage" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Media Coverage | Adil Mukhi",
    description: "Adil Mukhi in the news: OMNI, CBC Radio, the UN Human Rights Office and youth podcasts on his advocacy, Dr. Interested and the Ontario Medal.",
  },
}

export const writingPortfolioMetadata: Metadata = {
  title: "Writing Portfolio",
  description:
    "Adil Mukhi's writing: published stories and poems, op eds and letters to the editor on youth health, education and advocacy, published across Canada.",
  alternates: {
    canonical: `${siteUrl}/portfolio/writing`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Writing Portfolio",
    description:
      "Adil Mukhi's writing: published stories and poems, op eds and letters to the editor on youth health, education and advocacy, published across Canada.",
    url: `${siteUrl}/portfolio/writing`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Writing Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Writing Portfolio | Adil Mukhi",
    description:
      "Adil Mukhi's writing: published stories and poems, op eds and letters to the editor on youth health, education and advocacy, published across Canada.",
  },
}

export const codingPortfolioMetadata: Metadata = {
  title: "Coding Portfolio",
  description:
    "Coding projects by Adil Mukhi, including the Dr. Interested website, data tools and apps that support youth education and health outreach.",
  alternates: {
    canonical: `${siteUrl}/portfolio/coding`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Coding Portfolio",
    description:
      "Coding projects by Adil Mukhi, including the Dr. Interested website, data tools and apps that support youth education and health outreach.",
    url: `${siteUrl}/portfolio/coding`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Coding Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Coding Portfolio | Adil Mukhi",
    description:
      "Coding projects by Adil Mukhi, including the Dr. Interested website, data tools and apps that support youth education and health outreach.",
  },
}

export const researchPortfolioMetadata: Metadata = {
  title: "Research Portfolio",
  description:
    "Adil Mukhi's health research: neuroscience and oncology reviews, SickKids youth advisory work and a UN youth mental health contribution, with DOIs.",
  alternates: {
    canonical: `${siteUrl}/portfolio/research`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Research Portfolio",
    description:
      "Adil Mukhi's health research: neuroscience and oncology reviews, SickKids youth advisory work and a UN youth mental health contribution, with DOIs.",
    url: `${siteUrl}/portfolio/research`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Research Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Research Portfolio | Adil Mukhi",
    description:
      "Adil Mukhi's health research: neuroscience and oncology reviews, SickKids youth advisory work and a UN youth mental health contribution, with DOIs.",
  },
}

export const artSportsPortfolioMetadata: Metadata = {
  title: "Creative & Sports Portfolio",
  description:
    "Adil Mukhi's Creative & Sports portfolio: Story Slam winning spoken word poetry, a TEDx talk, environmental art, photography and competitive tennis.",
  alternates: {
    canonical: `${siteUrl}/portfolio/art-sports`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Creative & Sports Portfolio",
    description:
      "Adil Mukhi's Creative & Sports portfolio: Story Slam winning spoken word poetry, a TEDx talk, environmental art, photography and competitive tennis.",
    url: `${siteUrl}/portfolio/art-sports`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Creative & Sports Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Creative & Sports Portfolio | Adil Mukhi",
    description: "Adil Mukhi's Creative & Sports portfolio: Story Slam winning spoken word poetry, a TEDx talk, environmental art, photography and competitive tennis.",
  },
}

export const servicesMetadata: Metadata = {
  title: "Hire Adil Mukhi: Public Speaker, Consultant & Youth Advocate",
  description:
    "Hire Adil Mukhi, public speaker, consultant and youth advocate. Base rates from $200 per hour online and $400 in person (CAD) for keynotes, workshops, panels and MC work, consulting from $75. Every project starts with a free 15 minute call.",
  keywords: [
    "how to hire Adil Mukhi",
    "Adil Mukhi speaking fees",
    "public speaker, consultant and youth advocate",
    "public speaker Mississauga",
    "youth speaker GTA",
    "TEDx speaker Mississauga",
    "spoken word poet Mississauga",
    "spoken word performer Toronto",
    "youth research advisor",
    "youth engagement in health research",
    "youth keynote speaker Ontario",
    "Mississauga public speaker hire",
    "Mississauga youth public speaker",
    "Greater Toronto Area speaker",
    "youth advisor",
    "consultant",
    "keynote speaker",
    "speaking engagements",
    "public speaking services",
    "youth advocacy consulting",
    "GTA speaker",
  ],
  alternates: {
    canonical: `${siteUrl}/services`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Services - Speaking & Consulting",
    description:
      "Hire Adil Mukhi, public speaker, consultant and youth advocate. Base rates from $200 per hour online and $400 in person (CAD) for keynotes, workshops, panels and MC work, consulting from $75. Every project starts with a free 15 minute call.",
    url: `${siteUrl}/services`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Speaking & Consulting Services" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Mississauga Public Speaker Hire | Adil Mukhi",
    description:
      "Hire Adil Mukhi, public speaker, consultant and youth advocate. Base rates from $200 per hour online and $400 in person (CAD) for keynotes, workshops, panels and MC work, consulting from $75. Every project starts with a free 15 minute call.",
  },
}

export const mediaMetadata: Metadata = {
  title: "Media Coverage",
  description:
    "News coverage, interviews and features on Adil Mukhi, from CBC and the United Nations to OMNI, inSauga and The Global Indian.",
  alternates: {
    canonical: `${siteUrl}/media`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Media Coverage",
    description:
      "News coverage, interviews and features on Adil Mukhi, from CBC and the United Nations to OMNI, inSauga and The Global Indian.",
    url: `${siteUrl}/media`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi Media Coverage" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Media Coverage | Adil Mukhi",
    description: "News coverage, interviews and features on Adil Mukhi, from CBC and the United Nations to OMNI, inSauga and The Global Indian.",
  },
}

export const profilesMetadata: Metadata = {
  title: "Follow & Profiles",
  description:
    "Find Adil Mukhi on LinkedIn, Instagram, YouTube, ORCID and Wikidata, plus the official Dr. Interested profiles, all in one verified list.",
  alternates: {
    canonical: `${siteUrl}/profiles`,
  },
  openGraph: {
    type: "profile",
    siteName: "Adil Mukhi",
    title: "Follow & Profiles | Adil Mukhi",
    description:
      "Find Adil Mukhi on LinkedIn, Instagram, YouTube, ORCID and Wikidata, plus the official Dr. Interested profiles, all in one verified list.",
    url: `${siteUrl}/profiles`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Follow & Profiles" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Follow & Profiles | Adil Mukhi",
    description: "Find Adil Mukhi on LinkedIn, Instagram, YouTube, ORCID and Wikidata, plus the official Dr. Interested profiles, all in one verified list.",
  },
}
