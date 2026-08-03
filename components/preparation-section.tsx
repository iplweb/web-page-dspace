"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function PreparationSection() {
  const { language } = useLanguage()
  const t = translations[language]?.preparation ?? translations.en.preparation

  return (
    <section id="preparation" className="py-20 sm:py-28">
      <div className="container mx-auto max-w-3xl px-4">
        <Reveal>
          <header>
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{t.subtitle}</p>
          </header>
        </Reveal>

        <Reveal>
          <ol className="mt-10 border-t border-rule">
            {t.questions.map((question: string, index: number) => (
              <li key={index} className="flex gap-5 border-b border-rule py-4">
                <span className="label-mono pt-0.5 text-cobalt [font-variant-numeric:tabular-nums]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="leading-relaxed text-ink-2">{question}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm leading-relaxed text-ink-muted">{t.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
