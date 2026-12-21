import Image from "next/image"
import Link from "next/link"
import { Reveal, Stagger } from "@/components/motion/reveal"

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

/** Spoken word, stage and writing highlights, shown on the Creative & Sports portfolio. The poem itself is shown only as the handwritten page. */
export function SpokenWordSection() {
  return (
    <section id="spoken-word" aria-labelledby="spoken-word-heading" className="mt-20 scroll-mt-24">
      <Reveal>
        <h2 id="spoken-word-heading" className="mb-2 text-3xl font-bold">
          Spoken Word &amp; Creative
        </h2>
        <p className="mb-8 max-w-3xl text-muted-foreground">
          I am a spoken word poet first. I write to be heard out loud, in a room, with the pauses where they belong.
        </p>
      </Reveal>

      <div className="mb-12 grid items-center gap-8 md:grid-cols-[320px_1fr]">
        <Reveal>
          <Image
            src="/walk-so-kids-can-talk-poem.jpg"
            alt="The handwritten page of the poem Walk So Kids Can Talk, with arrows marking the pauses"
            width={1600}
            height={1899}
            sizes="(max-width: 768px) 100vw, 320px"
            className="h-auto w-full rounded-xl border shadow-sm"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mb-3 text-2xl font-semibold">Walk So Kids Can Talk</h3>
          <p className="text-muted-foreground">
            The opening poem I performed on May 3 at Walk So Kids Can Talk in Mississauga. This is my handwritten page, with arrows where I pause.
          </p>
        </Reveal>
      </div>

      <div className="mb-12 grid gap-6 md:grid-cols-2">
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
              {s.title.startsWith("Youth Speaker Challenge") && (
                <Image src="/HSHRF.png" alt="Harry Singha Foundation logo" width={300} height={300} className="mt-4 rounded-lg object-contain" />
              )}
              {s.title.startsWith("Lights, Camera, Career") && (
                <Image src="/dbnc.jpg" alt="Dixie Bloor Neighbourhood Centre" width={300} height={300} className="mt-4 rounded-lg object-contain" />
              )}
              {s.title === "TEDx" && (
                <Image src="/pictures/adil-mukhi-tedx-speaking-2.jpeg" alt="Adil Mukhi speaking on the TEDx stage" width={300} height={660} className="mt-4 rounded-lg" />
              )}
            </div>
          </Stagger>
        ))}
      </div>

      <div className="grid gap-10 md:grid-cols-3">
        <Reveal>
          <h3 className="mb-4 text-2xl font-bold">Writing</h3>
          <List items={writing} />
        </Reveal>
        <Reveal delay={0.1}>
          <h3 className="mb-4 text-2xl font-bold">Environmental art</h3>
          <List items={art} />
          <Image src="/SeeDifferentHonorableMention.png" alt="See Different belonging sticker contest honourable mention" width={320} height={320} className="mt-4 rounded-lg" />
        </Reveal>
        <Reveal delay={0.2}>
          <h3 className="mb-4 text-2xl font-bold">Music</h3>
          <List items={music} />
        </Reveal>
      </div>
    </section>
  )
}
