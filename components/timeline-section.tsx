"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { TIMELINE } from "./timeline-content"
import { Reveal } from "./scroll-animation"

// Index of the migration step in `steps`, which only applies when there is a migration.
const MIGRATION_STEP = 4

export function TimelineSection({ language: forced }: { language?: string } = {}) {
  const { language: siteLanguage, href } = useLanguage()
  const language = forced ?? siteLanguage
  const t = TIMELINE[language] ?? TIMELINE.en

  return (
    <section id="timeline" className="scroll-mt-20 border-t border-rule py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <header className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.intro}</p>
          </header>
        </Reveal>

        <Reveal>
          <ol className="mt-12 border-t border-rule">
            {t.steps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-3 border-b border-rule py-6 md:grid-cols-[3rem_minmax(0,16rem)_minmax(0,1fr)_minmax(0,1fr)] md:gap-6"
              >
                <span className="label-mono pt-1 text-cobalt [font-variant-numeric:tabular-nums]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm font-medium text-cobalt">{step.time}</p>
                  {index === MIGRATION_STEP && <p className="mt-1 text-xs text-ink-muted">{t.optional}</p>}
                </div>
                <p className="text-sm leading-relaxed text-ink-2">
                  <span className="label-mono mr-2 text-ink-muted">{t.weLabel}</span>
                  {step.we}
                </p>
                <p className="text-sm leading-relaxed text-ink-2">
                  <span className="label-mono mr-2 text-ink-muted">{t.youLabel}</span>
                  {step.you}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-[75ch] leading-relaxed text-ink">{t.total}</p>
          <Link href={href("/kwestionariusz")} className="btn-cobalt mt-6 inline-flex px-4 py-3 text-sm">
            {t.questionnaire}
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
