import Image from "@/components/safe-image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Instagram, Linkedin, Github, Link, Building } from "lucide-react"
import CalEmbed from "@/components/cal-embed"
import { CAL_BOOKING_URL, CONTACT_EMAIL, WORK_PHONE_DISPLAY, WORK_PHONE_TEL } from "@/lib/site"

const socialLinks = [
  { name: "LinkedIn", icon: Linkedin, url: "https://www.linkedin.com/in/adil-mukhi", color: "text-blue-700 dark:text-sky-400" },
  { name: "GitHub", icon: Github, url: "https://github.com/adilMukhi", color: "text-foreground" },
  { name: "My Org", icon: Building, url: "https://linktr.ee/dr.interested", color: "text-sky-700 dark:text-sky-300" },
  { name: "Instagram", icon: Instagram, url: "https://www.instagram.com/adilm.0/", color: "text-pink-700 dark:text-pink-400" },
  { name: "Linktree", icon: Link, url: "https://linktr.ee/adilm.0", color: "text-green-700 dark:text-green-400" },
]

export default function Contact() {
  return (
    <section id="contact" className="container py-8" data-nosnippet>
      <h2
        className="mb-6 text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl normal-case"
        style={{ fontFamily: "'Sour Gummy', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }}
      >
        Contact Me
      </h2>
      <Card className="glass-card">
        <CardHeader className="pb-4">
          <CardTitle style={{ fontFamily: "'Bubblegum Sans', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif" }} className="text-2xl">
            Get in Touch
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col md:flex-row items-start gap-4 md:gap-8">
          <div className="w-full md:w-1/2 flex flex-col items-center space-y-6">
            <div className="relative w-64 h-64 md:w-72 md:h-72">
              <Image
                src="/pictures/adil-mukhi-portrait-closeup.jpg"
                alt="Adil Mukhi smiling"
                fill
                sizes="(max-width: 768px) 256px, 288px"
                className="rounded-full object-cover ring-4 ring-white shadow-xl"
                style={{ objectPosition: "50% 30%" }}
              />
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-4 w-full max-w-lg px-4 sm:px-6 sm:gap-x-8 sm:gap-y-6">
              {socialLinks.slice(0, 4).map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 ${social.color} hover:text-primary transition-colors justify-center text-hover-effect`}
                >
                  <social.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span style={{ fontFamily: "'Kirang Haerang', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif", fontSize: "18px" }}>{social.name}</span>
                </a>
              ))}
            </div>
            <div className="flex justify-center w-full px-4 sm:px-6">
              {socialLinks.slice(4).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 ${social.color} hover:text-primary transition-colors text-hover-effect`}
                >
                  <social.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                  <span style={{ fontFamily: "'Kirang Haerang', var(--font-fredoka), Fredoka, 'Trebuchet MS', system-ui, sans-serif", fontSize: "18px" }}>{social.name}</span>
                </a>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full max-w-lg mt-4">
              <Button asChild className="button-hover-effect flex-1 text-base h-12">
                <a href={`mailto:${CONTACT_EMAIL}`}>Email Me</a>
              </Button>
              <Button asChild variant="outline" className="button-hover-effect flex-1 text-base h-12">
                <a href={`tel:${WORK_PHONE_TEL}`}>Work line: {WORK_PHONE_DISPLAY}</a>
              </Button>
            </div>
            <p className="w-full max-w-lg text-xs text-muted-foreground text-center">
              {WORK_PHONE_DISPLAY} is my work number and hours vary day to day — for a guaranteed time,{" "}
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2"
              >
                book a call on Cal.com
              </a>
              .
            </p>
          </div>
          <div className="w-full md:w-1/2">
            <CalEmbed />
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
