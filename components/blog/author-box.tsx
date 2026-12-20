import Image from "next/image"
import Link from "next/link"

export function AuthorBox() {
  return (
    <aside aria-label="About the author" className="mt-12 flex items-center gap-4 rounded-xl border bg-card p-5">
      <Image src="/pixtin.jpg" alt="Adil Mukhi" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-full object-cover" />
      <div>
        <p className="font-semibold">Adil Mukhi</p>
        <p className="text-sm text-muted-foreground">
          Youth advocate, researcher and founder of Dr. Interested, writing from Mississauga, Ontario.{" "}
          <Link href="/background" className="font-medium text-primary underline underline-offset-2">
            Read more about me
          </Link>
        </p>
      </div>
    </aside>
  )
}
