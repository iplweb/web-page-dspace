"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { UserRound, Terminal, FileDown } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

export function ResearcherProfileSection() {
  const { language } = useLanguage()
  // Full copy exists for pl/en; other languages fall back to English until localised.
  const t = translations[language].researcherProfile ?? translations.en.researcherProfile

  const pages = [
    { src: "/researcher-profile-1.png", alt: t.page1Alt },
    { src: "/researcher-profile-2.png", alt: t.page2Alt },
  ]

  return (
    <section id="researcher-profile" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(245,158,11,0.06),transparent_55%)]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <ScrollAnimation animation="fade-in">
          <div className="text-center mb-10">
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20">
              <UserRound className="w-8 h-8 text-amber-600" />
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-amber-500 to-orange-600 bg-clip-text text-transparent">
              {t.title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto">{t.intro}</p>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fade-in" delay={150}>
          <div className="max-w-2xl mx-auto mb-10">
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-600 mb-2">{t.promptLabel}</div>
            <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
              <Terminal className="w-4 h-4 mt-1 flex-shrink-0 text-amber-600" />
              <code className="font-mono text-sm leading-relaxed text-foreground/90">{t.promptText}</code>
            </div>
          </div>
        </ScrollAnimation>

        <ScrollAnimation animation="fade-in" delay={250}>
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
            {pages.map((page, index) => (
              <a
                key={index}
                href="/researcher-profile-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:shadow-amber-500/10 hover:border-amber-500/40 transition-all duration-500 hover:-translate-y-1"
                aria-label={page.alt}
              >
                <span className="absolute top-3 left-3 z-10 font-mono text-xs px-2 py-1 rounded-md bg-background/80 backdrop-blur border border-border text-muted-foreground">
                  {index + 1} / {pages.length}
                </span>
                <Image
                  src={page.src}
                  alt={page.alt}
                  width={1240}
                  height={1754}
                  className="w-full h-auto"
                />
              </a>
            ))}
          </div>
        </ScrollAnimation>

        <p className="text-center text-sm text-muted-foreground mt-5">{t.demoNote}</p>

        <div className="flex flex-wrap justify-center gap-3 mt-8">
          <a
            href="/researcher-profile-pl.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 text-white font-medium hover:bg-orange-700 transition-colors"
          >
            <FileDown className="w-4 h-4" /> {t.pdfPl}
          </a>
          <a
            href="/researcher-profile-en.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-orange-500/40 text-orange-700 font-medium hover:bg-orange-500/10 transition-colors"
          >
            <FileDown className="w-4 h-4" /> {t.pdfEn}
          </a>
          <a
            href="/researcher-profile-en.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-amber-700 font-medium hover:bg-amber-500/10 transition-colors"
          >
            {t.htmlLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
