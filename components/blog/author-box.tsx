import Image from "@/components/safe-image"
import Link from "next/link"

export function AuthorBox({ howTo = false }: { howTo?: boolean }) {
  return (
    <aside aria-label="About the author" className="mt-12 flex items-center gap-4 rounded-xl border bg-card p-5">
      <Image src="/pixtin.jpg" alt="Adil Mukhi" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
      <div>
        <p className="font-semibold">Adil Mukhi</p>
        <p className="text-sm text-muted-foreground">
          {howTo
            ? "Public speaker, consultant and youth advocate from Mississauga, Ontario. I wrote this guide from experience: I have logged over 3,000 volunteer hours and founded Dr. Interested, which had 2,200 members across 129 countries and territories in 2026."
            : "Youth advocate, researcher and founder of Dr. Interested, writing from Mississauga, Ontario."}{" "}
          <Link href="/background" className="font-medium text-primary underline underline-offset-2">
            Read more about me
          </Link>
        </p>
        {howTo && (
          <p className="mt-2 text-sm text-muted-foreground">
            Want a speaker or workshop for your school or group?{" "}
            <Link href="/services#rates" className="font-medium text-primary underline underline-offset-2">
              See services and book a free 15 minute call
            </Link>
          </p>
        )}
      </div>
    </aside>
  )
}
