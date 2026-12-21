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
  title: { absolute: "Adil Mukhi | Mississauga Public Speaker, Spoken Word Poet & Youth Advocate" },
  description:
    "Mississauga public speaker, spoken word poet and youth research advisor. Ontario Medal for Young Volunteers recipient and founder of Dr. Interested.",
  alternates: {
    canonical: `${siteUrl}/`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Adil Mukhi | Mississauga Public Speaker, Spoken Word Poet & Youth Advocate",
    description:
      "Adil Mukhi is a public speaker, consultant, and youth advocate. At 13 he started Dr. Interested, a youth-led global community of 2,200 members across 129 countries and territories that has impacted more than 389,000 young people.",
    url: `${siteUrl}/`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi, public speaker, consultant and youth advocate" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Adil Mukhi | Mississauga Public Speaker, Spoken Word Poet & Youth Advocate",
    description:
      "Public speaker, consultant, and youth advocate. Founder of Dr. Interested, a youth-led global community that has impacted 389,000+ youth in 129 countries.",
  },
}

export const backgroundMetadata: Metadata = {
  title: "Background",
  description:
    "Adil Mukhi's work experience, volunteering, education, certificates, awards, and testimonials, from SickKids research to founding Dr. Interested.",
  alternates: {
    canonical: `${siteUrl}/background`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Background",
    description:
      "Youth advocate, public speaker, advisor, and consultant with extensive experience in research, advocacy, mentoring, and community service across the Greater Toronto Area and worldwide. Ontario Volunteer Service Award recipient and TEDx speaker.",
    url: `${siteUrl}/background`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Background" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Background | Adil Mukhi",
    description:
      "Youth advocate, public speaker, advisor, and consultant with extensive experience in research, advocacy, and community service.",
  },
}

export const portfolioMetadata: Metadata = {
  title: "Portfolio",
  description:
    "Adil Mukhi's portfolios: published writing and op-eds, medical research, coding projects, and art and sports, all in one place.",
  alternates: {
    canonical: `${siteUrl}/portfolio`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Portfolio",
    description:
      "Diverse portfolio of youth advocacy projects, research initiatives, published writings, and technology solutions making impact globally.",
    url: `${siteUrl}/portfolio`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Portfolio | Adil Mukhi",
    description:
      "Diverse portfolio of youth advocacy projects, research initiatives, published writings, and technology solutions.",
  },
}

export const blogMetadata: Metadata = {
  title: "Blog: Student How-To Guides and Stories",
  description:
    "Student guides from Adil Mukhi: start a passion project or nonprofit, find research in high school, join a youth council, and write spoken word.",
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
      "Stories and updates from youth advocacy, research, community leadership, and public speaking.",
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
      "Stories and updates from youth advocacy, research, community leadership, and public speaking.",
  },
}

export const experienceIndexMetadata: Metadata = {
  title: "Experience Library",
  description:
    "Adil Mukhi's leadership roles, research appointments, advisory work, and public impact projects, from Dr. Interested to SickKids.",
  alternates: {
    canonical: `${siteUrl}/experience`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Experience Library",
    description:
      "Adil Mukhi's roles and leadership experience across youth advocacy, research, and public service.",
    url: `${siteUrl}/experience`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Experience Library" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Experience Library | Adil Mukhi",
    description:
      "Adil Mukhi's leadership roles, public speaking, research, and youth advocacy work.",
  },
}

export const certificateIndexMetadata: Metadata = {
  title: "Certificates & Credentials",
  description:
    "Adil Mukhi's certificates and credentials in healthcare, research, first aid, leadership, and data, each with its own page.",
  alternates: {
    canonical: `${siteUrl}/certificates`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Certificates & Credentials",
    description:
      "Adil Mukhi's training, credentials, and continuing education.",
    url: `${siteUrl}/certificates`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Certificates and Credentials" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Certificates & Credentials | Adil Mukhi",
    description:
      "Adil Mukhi's healthcare, accessibility, and leadership credentials.",
  },
}

export const educationIndexMetadata: Metadata = {
  title: "Education & Training",
  description:
    "Adil Mukhi's academic achievements, IB studies, and programs in medicine, research, and leadership at universities and hospitals.",
  alternates: {
    canonical: `${siteUrl}/education`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Education & Training",
    description:
      "Adil Mukhi's academic background, training, and professional development.",
    url: `${siteUrl}/education`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Education and Training" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Education & Training | Adil Mukhi",
    description:
      "Adil Mukhi's academic background, training, and professional development.",
  },
}

export const volunteerIndexMetadata: Metadata = {
  title: "Volunteer Work",
  description:
    "Adil Mukhi's volunteer work, covering community service, youth leadership, research volunteering, and public engagement.",
  alternates: {
    canonical: `${siteUrl}/volunteer`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Volunteer Work",
    description:
      "Adil Mukhi's community service, youth leadership, and research volunteering.",
    url: `${siteUrl}/volunteer`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Volunteer Work" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Volunteer Work | Adil Mukhi",
    description:
      "Adil Mukhi's community service, youth leadership, and research volunteering.",
  },
}

export const honorsIndexMetadata: Metadata = {
  title: "Honors & Awards",
  description:
    "Adil Mukhi's honours and awards, including the Ontario Medal for Young Volunteers, Rick Hansen Difference Maker, Canadian Biology Olympiad silver and Mississauga Civic Award.",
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
      "Adil Mukhi's honours, from the Ontario Medal for Young Volunteers to national science and community awards.",
    url: `${siteUrl}/honors`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Honors and Awards" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Honors & Awards | Adil Mukhi",
    description:
      "Adil Mukhi's academic distinctions, national awards, and community recognition.",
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
    "Adil Mukhi in the news: OMNI, CBC Radio, the United Nations Human Rights Office and youth podcasts on his advocacy, Dr. Interested and the Ontario Medal.",
  alternates: {
    canonical: `${siteUrl}/media`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Media Coverage",
    description:
      "Interviews, articles, and public coverage of Adil Mukhi's work.",
    url: `${siteUrl}/media`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Media Coverage" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Media Coverage | Adil Mukhi",
    description: "Interviews, articles, and public coverage of Adil Mukhi's work.",
  },
}

export const writingPortfolioMetadata: Metadata = {
  title: "Writing Portfolio",
  description:
    "Adil Mukhi's writing: books, op-eds, letters to the editor, and blogs on youth health, education, and advocacy, published across Canada.",
  alternates: {
    canonical: `${siteUrl}/portfolio/writing`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Writing Portfolio",
    description:
      "Published articles, research papers, and advocacy writings on youth empowerment, mental health, and healthcare policy by youth advocate Adil Mukhi.",
    url: `${siteUrl}/portfolio/writing`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Writing Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Writing Portfolio | Adil Mukhi",
    description:
      "Published articles, research papers, and advocacy writings on youth empowerment, mental health, and healthcare policy.",
  },
}

export const codingPortfolioMetadata: Metadata = {
  title: "Coding Portfolio",
  description:
    "Coding projects by Adil Mukhi, including the Dr. Interested website and tools that support youth education and healthcare outreach.",
  alternates: {
    canonical: `${siteUrl}/portfolio/coding`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Coding Portfolio",
    description:
      "Software development projects and technology solutions by youth advocate and developer Adil Mukhi, including platforms serving youth in 129 countries and territories.",
    url: `${siteUrl}/portfolio/coding`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Coding Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Coding Portfolio | Adil Mukhi",
    description:
      "Software development projects and technology solutions by youth advocate and developer Adil Mukhi.",
  },
}

export const researchPortfolioMetadata: Metadata = {
  title: "Research Portfolio",
  description:
    "Adil Mukhi's research, from neuroscience and oncology reviews to a UN youth mental health report contribution, with DOIs and links.",
  alternates: {
    canonical: `${siteUrl}/portfolio/research`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Research Portfolio",
    description:
      "Academic and scientific research projects by youth researcher Adil Mukhi, focusing on healthcare, neuroscience, and youth mental health initiatives.",
    url: `${siteUrl}/portfolio/research`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Research Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Research Portfolio | Adil Mukhi",
    description:
      "Academic and scientific research projects focused on healthcare, neuroscience, and youth mental health.",
  },
}

export const artSportsPortfolioMetadata: Metadata = {
  title: "Creative & Sports Portfolio",
  description:
    "Adil Mukhi's art and sports: photography, design, tennis, and the Play-to-Heal movement linking sport and youth mental health.",
  alternates: {
    canonical: `${siteUrl}/portfolio/art-sports`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Creative & Sports Portfolio",
    description:
      "Creative works and athletic achievements by youth advocate Adil Mukhi, including published poetry and artistic projects.",
    url: `${siteUrl}/portfolio/art-sports`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Creative & Sports Portfolio" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Creative & Sports Portfolio | Adil Mukhi",
    description: "Creative works and athletic achievements by youth advocate Adil Mukhi.",
  },
}

export const servicesMetadata: Metadata = {
  title: "Services - Public Speaking, Spoken Word & Research Advising",
  description:
    "Book TEDx speaker Adil Mukhi in Mississauga and the GTA: keynotes, workshops, spoken word openers, panels and youth research advising, in person or online.",
  keywords: [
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
      "Professional speaking, advising, and consulting services by youth advocate and TEDx speaker Adil Mukhi. Specializing in youth advocacy, mental health, public engagement, and policy consultation.",
    url: `${siteUrl}/services`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi's Speaking & Consulting Services" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Mississauga Public Speaker Hire | Adil Mukhi",
    description:
      "Professional speaking, advising, and consulting services by youth advocate and TEDx speaker Adil Mukhi.",
  },
}

export const mediaMetadata: Metadata = {
  title: "Media Coverage",
  description:
    "News coverage, interviews, and features on Adil Mukhi, from CBC and the United Nations to inSauga and The Global Indian.",
  alternates: {
    canonical: `${siteUrl}/media`,
  },
  openGraph: {
    type: "website",
    siteName: "Adil Mukhi",
    title: "Media Coverage",
    description:
      "Press coverage and media features highlighting the advocacy work and achievements of youth leader Adil Mukhi.",
    url: `${siteUrl}/media`,
    images: [
      { ...defaultOgImage, alt: "Adil Mukhi Media Coverage" },
    ],
  },
  twitter: {
    ...defaultTwitter,
    title: "Media Coverage | Adil Mukhi",
    description: "Press coverage and media features highlighting the advocacy work and achievements of Adil Mukhi.",
  },
}

export const profilesMetadata: Metadata = {
  title: "Follow & Profiles",
  description:
    "Find and follow Adil Mukhi on LinkedIn, Instagram, YouTube, and more, plus Dr. Interested's official profiles.",
  alternates: {
    canonical: `${siteUrl}/profiles`,
  },
  openGraph: {
    type: "profile",
    siteName: "Adil Mukhi",
    title: "Follow & Profiles | Adil Mukhi",
    description:
      "Official profile hub for Adil Mukhi across social media and web platforms.",
    url: `${siteUrl}/profiles`,
    images: [{ ...defaultOgImage, alt: "Adil Mukhi Follow & Profiles" }],
  },
  twitter: {
    ...defaultTwitter,
    title: "Follow & Profiles | Adil Mukhi",
    description: "Official profile hub for Adil Mukhi across social channels and websites.",
  },
}
