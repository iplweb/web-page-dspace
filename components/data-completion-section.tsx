"use client"

import { useLanguage } from "@/lib/language-context"
import { GetAiNote } from "@/components/get-ai-note"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function DataCompletionSection() {
  const { language } = useLanguage()
  const t = translations[language]?.dataCompletion ?? translations.en.dataCompletion

  return (
    <section id="data-completion" className="py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <header className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-4 leading-relaxed text-ink-2">{t.intro}</p>
          </header>
        </Reveal>

        <Reveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {t.items.map((item: { title: string; description: string }, index: number) => (
              <div key={index} className="border-l border-rule-2 pl-5">
                <h3 className="font-display text-base font-medium text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <GetAiNote />
      </div>
    </section>
  )
}
