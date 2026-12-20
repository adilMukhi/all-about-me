import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import Header from "@/components/header"
import PageLayout from "@/components/page-layout"
import { SEOBreadcrumbs } from "@/components/seo-breadcrumbs"
import { Reveal, Stagger } from "@/components/motion/reveal"

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://adilmukhi.vercel.app"

export const metadata: Metadata = {
  title: "Spoken Word & Creative",
  description:
    "Spoken word poetry, story slams, speeches, essays, environmental art and music by Adil Mukhi, including the poem Walk So Kids Can Talk.",
  alternates: { canonical: `${siteUrl}/portfolio/spoken-word` },
  openGraph: {
    type: "website",
    title: "Spoken Word & Creative | Adil Mukhi",
    description: "Poetry, stories, speeches, essays, art and music.",
    url: `${siteUrl}/portfolio/spoken-word`,
    siteName: "Adil Mukhi",
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Adil Mukhi, spoken word and creative work" }],
  },
}

// Transcribed from Adil's handwritten copy. Each inner array is a stanza; each string is a line, and line breaks mark his pauses.
const poem: string[][] = [
  [
    "Somewhere right now a phone is ringing",
    "A young voice, heavy with worry and anxiety",
    "Holding more than it can carry",
    "Pretending to be okay",
    "But waiting to be heard",
    "And because of you",
    "Someone. Will. Answer.",
  ],
  [
    "Someone who knows to ask twice when we say",
    "\u201CI\u2019m fine\u201D",
    "Someone who knows that our silence still speaks",
    "Someone who knows that help is",
    "One text",
    "One call",
    "One moment of courage away",
    "For a kid choosing tomorrow",
    "For a young person choosing to stay",
  ],
  [
    "Today is not just a walk",
    "It\u2019s care being turned into action",
    "It\u2019s compassion refusing to stay still",
    "It\u2019s strangers from coast to coast to coast, deciding that they are not really strangers at all",
    "But a community showing up",
    "So we don\u2019t have to feel alone",
  ],
  [
    "To the ones who stayed on the line",
    "To the ones who choose to call",
    "To the ones who don\u2019t just listen but make us feel seen",
  ],
  [
    "Together...",
    "We walk because every youth deserves to feel out loud",
    "We walk because we know we can\u2019t cope without hope",
    "We walk because we know that reaching out is not the end of our story",
    "But the beginning of being heard",
    "We walk because we know...",
    "Help is always there",
  ],
  [
    "We walk as a reminder",
    "That our healing begins with dialing",
    "That a call for help",
    "Is saying \u201CI\u2019m not okay\u201D out loud",
    "And because of all of us...",
    "Someone. Will. Answer.",
  ],
]

const stage = [
  {
    title: "Story Slam, 1st place",
    detail: "Mississauga Library. I looked out at the young people in the audience and hoped at least one of them walked away loving storytelling the way I have grown to.",
  },
  {
    title: "Youth Speaker Challenge 2026",
    detail: "Harry Singha Foundation, Youth Doing Great Project. A 30 minute talk at Humber College on October 25, 2026.",
  },
  {
    title: "Lights, Camera, Career, 2nd place and $250",
    detail: "Dixie Bloor Neighbourhood Centre and Career Crate. A news report style pitch video on a city councillor career, ending on \u201Cthe city is your sandbox\u201D.",
  },
  {
    title: "TEDx",
    detail: "TEDxMcFarren Boulevard Youth, \u201CStress, Memory, and Why You Can\u2019t Find Your Keys\u201D.",
    href: "/watch/tedx-stress-memory-and-why-you-cant-find-your-keys",
  },
]

const writing = [
  "Published poet in the Polar Expressions Youth Poetry Anthologies",
  "1st place, Global Youth Scholars essay",
  "1st place, Branch Remembrance Day essay literary contest (November 2025)",
  "3rd place, Biopage Storytelling",
  "3rd place, Dites-le en vid\u00E9o (Canadian Parents for French)",
  "Honourable mention, GLOCAL Civic Essay Contest",
  "Honourable mention, Righting History Literary Contest",
  "Honourable mention, Journalism Olympiad",
]

const art = [
  "Human Nature Projects, \u201CThrough the Eyes of the Earth\u201D art competition",
  "Toronto Climate Week newsletter, \u201CFeeling Creative?\u201D feature",
  "See Different belonging sticker contest, honourable mention",
]

const music = [
  "Royal Conservatory of Music piano, level 8 repertoire",
  "Royal Conservatory of Music piano, level 5",
  "Royal Conservatory of Music theory, level 8",
  "Royal Conservatory of Music violin, level 2",
]

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5">
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
)

export default function SpokenWordPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${siteUrl}/portfolio/spoken-word#page`,
    name: "Spoken Word & Creative",
    url: `${siteUrl}/portfolio/spoken-word`,
    author: { "@id": `${siteUrl}/#person` },
    hasPart: {
      "@type": "CreativeWork",
      name: "Walk So Kids Can Talk",
      genre: "Spoken word poetry",
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "en-CA",
    },
  }

  return (
    <>
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <main className="min-h-screen bg-background page-transition">
        <section className="py-16 bg-gradient-to-b from-primary/10 to-background">
          <div className="container max-w-5xl">
            <SEOBreadcrumbs
              items={[
                { label: "Portfolio", href: "/portfolio" },
                { label: "Spoken Word & Creative", href: "/portfolio/spoken-word", active: true },
              ]}
            />
            <h1
              className="mb-6 text-center text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl"
              style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
            >
              Spoken Word &amp; Creative
            </h1>
            <p className="mx-auto mb-14 max-w-3xl text-center text-lg text-muted-foreground">
              I am a spoken word poet first. I write to be heard out loud, in a room, with the pauses where they belong.
            </p>

            <Reveal>
              <h2 className="mb-2 text-3xl font-bold">Walk So Kids Can Talk</h2>
              <p className="mb-8 text-muted-foreground">
                The opening poem I performed on May 3 at Walk So Kids Can Talk in Mississauga. Each line break is a pause.
              </p>
            </Reveal>

            <div className="mb-16 grid gap-8 md:grid-cols-[1fr_320px]">
              <Reveal>
                <div className="space-y-6 text-lg leading-relaxed">
                  {poem.map((stanza, i) => (
                    <p key={i} className="border-l-4 border-primary pl-5">
                      {stanza.map((line, j) => (
                        <span key={j} className="block">
                          {line}
                        </span>
                      ))}
                    </p>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <Image
                  src="/walk-so-kids-can-talk-poem.jpg"
                  alt="The handwritten page of the poem Walk So Kids Can Talk, with arrows marking the pauses"
                  width={1600}
                  height={1899}
                  className="h-auto w-full rounded-xl border shadow-sm"
                />
              </Reveal>
            </div>

            <Reveal>
              <h2 className="mb-6 text-3xl font-bold">On stage</h2>
            </Reveal>
            <div className="mb-16 grid gap-6 md:grid-cols-2">
              {stage.map((s, i) => (
                <Stagger key={s.title} index={i}>
                  <div className="h-full rounded-xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                    <h3 className="mb-2 text-xl font-semibold">
                      {s.href ? (
                        <Link href={s.href} className="text-primary underline underline-offset-2">
                          {s.title}
                        </Link>
                      ) : (
                        s.title
                      )}
                    </h3>
                    <p className="text-muted-foreground">{s.detail}</p>
                    {s.title.startsWith("Story Slam") && (
                      <Image src="/story-slam-2025-library-stage.png" alt="Adil Mukhi on stage at the Mississauga Library Story Slam" width={300} height={451} className="mt-4 rounded-lg" />
                    )}
                    {s.title === "TEDx" && (
                      <Image src="/tedx-2025-stage-sign.jpg" alt="Adil Mukhi beside the TEDx sign" width={300} height={400} className="mt-4 rounded-lg" />
                    )}
                  </div>
                </Stagger>
              ))}
            </div>

            <div className="grid gap-10 md:grid-cols-3">
              <Reveal>
                <h2 className="mb-4 text-2xl font-bold">Writing</h2>
                <List items={writing} />
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="mb-4 text-2xl font-bold">Environmental art</h2>
                <List items={art} />
                <Image src="/SeeDifferentHonorableMention.png" alt="See Different belonging sticker contest honourable mention" width={320} height={320} className="mt-4 rounded-lg" />
              </Reveal>
              <Reveal delay={0.2}>
                <h2 className="mb-4 text-2xl font-bold">Music</h2>
                <List items={music} />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <PageLayout />
    </>
  )
}
