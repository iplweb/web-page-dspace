"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"
import { TIMELINE } from "./timeline-content"

export function PreparationSection() {
  const { language, href } = useLanguage()
  const t = translations[language]?.preparation ?? translations.en.preparation

  return (
    <section id="preparation" className="py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <header className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{t.subtitle}</p>
          </header>
        </Reveal>

        <Reveal>
          <ol className="mt-12 grid border-t border-rule md:grid-cols-2 md:gap-x-16">
            {t.questions.map((question: string, index: number) => (
              <li key={index} className="flex gap-5 border-b border-rule py-5">
                <span className="label-mono pt-0.5 text-cobalt [font-variant-numeric:tabular-nums]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-relaxed text-ink-2">{question}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[75ch] text-sm leading-relaxed text-ink-muted">{t.note}</p>
          <Link href={href("/kwestionariusz")} className="btn-cobalt mt-6 inline-flex px-4 py-3 text-sm">
            {(TIMELINE[language] ?? TIMELINE.en).questionnaire}
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
