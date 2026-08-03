"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function ResearcherProfileSection() {
  const { language } = useLanguage()
  // Full copy exists for pl/en; other languages fall back to English until localised.
  const t = translations[language]?.researcherProfile ?? translations.en.researcherProfile

  const pages = [
    { src: "/researcher-profile-1.png", alt: t.page1Alt },
    { src: "/researcher-profile-2.png", alt: t.page2Alt },
  ]

  return (
    <section id="researcher-profile" className="border-t border-rule bg-paper-2 py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text half */}
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-ink-2">{t.intro}</p>

            <figure className="mt-8 rounded-card border border-rule bg-card">
              <figcaption className="border-b border-rule px-5 py-3">
                <span className="label-mono text-ink-muted">{t.promptLabel}</span>
              </figcaption>
              <p className="px-5 py-4 font-mono text-[0.8125rem] leading-relaxed text-ink-2">
                <span className="text-cobalt" aria-hidden="true">
                  &gt;{" "}
                </span>
                {t.promptText}
              </p>
            </figure>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/researcher-profile-pl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono link-quiet whitespace-nowrap"
              >
                {t.pdfPl}
              </a>
              <a
                href="/researcher-profile-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono link-quiet whitespace-nowrap"
              >
                {t.pdfEn}
              </a>
              <a
                href="/researcher-profile-en.html"
                target="_blank"
                rel="noopener noreferrer"
                className="link-quiet text-sm"
              >
                {t.htmlLabel}
              </a>
            </div>
          </Reveal>

          {/* Proof half — the two dossier pages */}
          <Reveal className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {pages.map((page, index) => (
                <a
                  key={index}
                  href="/researcher-profile-en.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-card border border-rule bg-card transition-colors duration-200 hover:border-rule-2"
                  aria-label={page.alt}
                >
                  <Image src={page.src} alt={page.alt} width={1240} height={1754} className="h-auto w-full" />
                </a>
              ))}
            </div>
            <p className="mt-4 text-sm text-ink-muted">{t.demoNote}</p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
