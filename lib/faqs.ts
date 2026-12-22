import type { FaqItem } from "@/components/faq-section"

/** Who is Adil Mukhi: facts only, matching public/llms.txt. */
export const aboutFaqs: FaqItem[] = [
  {
    q: "Who is Adil Mukhi?",
    a: "Adil Mukhi is a public speaker, consultant and youth advocate from Mississauga, Ontario. He is a 2026 recipient of the Ontario Medal for Young Volunteers and the founder of Dr. Interested.",
    href: "/honors",
    linkLabel: "See his honors and awards",
  },
  {
    q: "What are Adil Mukhi's main accomplishments?",
    a: "Ontario Medal for Young Volunteers (2026), Top 20 Under 18 in Canada from Children First Canada (2026), a TEDx talk, and youth advisor roles with SickKids, Children First Canada and the 5Rights Youth Council. He has logged over 3,000 volunteer hours.",
    href: "/media",
    linkLabel: "See media coverage",
  },
  {
    q: "What is Dr. Interested?",
    a: "Dr. Interested is a youth led global organization that Adil Mukhi founded at 13 to help young people explore healthcare. In 2026 it had 2,200 members across 129 countries and territories.",
    href: "/experience",
    linkLabel: "See his experience",
  },
  {
    q: "How can I hire Adil Mukhi to speak or consult?",
    a: "Book the free 15 minute call, which is complimentary with every event or project. Base rates start at $400 per hour in person for keynotes, workshops, panels and event MC work for organizations, and $150 per hour for consulting. All rates are in CAD.",
    href: "/services#rates",
    linkLabel: "See rates and book",
  },
]

/** Student how-to questions, mapped to the guides on the blog. Only published guides are used. */
export const howToQuestions: Record<string, string> = {
  "how-to-finish-40-volunteer-hours-ontario": "How do I finish my 40 volunteer hours in Ontario?",
  "how-to-start-a-passion-project-in-high-school": "How do I start a passion project in high school?",
  "how-to-start-a-nonprofit-as-a-teen-in-canada": "How do I start a nonprofit as a teen in Canada?",
  "how-to-get-research-experience-in-high-school": "How do I get research experience in high school?",
  "how-to-join-a-youth-advisory-council-in-canada": "How do I join a youth advisory council in Canada?",
  "how-to-start-a-school-club-that-lasts": "How do I start a school club that lasts?",
}
