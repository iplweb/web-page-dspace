"use client"

import { useLanguage } from "@/lib/language-context"
import { GetAiNote } from "@/components/get-ai-note"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function AiConnectionSection() {
  const { language } = useLanguage()
  const t = translations[language]?.aiConnection ?? translations.en.aiConnection

  return (
    <section id="ai-connection" className="bg-graphite py-20 text-graphite-ink sm:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text half — intro + the terminal card in its natural context */}
          <Reveal className="lg:col-span-5">
            <h2 className="text-3xl font-semibold text-graphite-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-5 leading-relaxed text-graphite-muted">{t.intro}</p>

            <figure className="mt-8 rounded-card border border-graphite-2 bg-graphite-deep">
              <figcaption className="flex items-center justify-between border-b border-graphite-2 px-5 py-3">
                <span className="label-mono text-graphite-muted">dspace-mcp</span>
                <span className="label-mono text-cobalt-bright">read-only</span>
              </figcaption>
              <div className="px-5 py-5 font-mono text-[0.8125rem] leading-relaxed">
                <p className="text-graphite-muted">
                  <span aria-hidden="true">$ </span>uvx dspace-mcp
                </p>
                <p className="text-graphite-muted">✓ connected · demo.dspace.org</p>
                <p className="mt-4 text-graphite-ink">
                  <span className="text-cobalt-bright" aria-hidden="true">
                    &gt;{" "}
                  </span>
                  {t.promptText ?? translations.en.aiConnection.promptText}
                </p>
                <p className="mt-4 text-graphite-muted">
                  <span className="text-cobalt-bright" aria-hidden="true">
                    ●{" "}
                  </span>
                  report.pdf · 200 OK
                </p>
              </div>
            </figure>
          </Reveal>

          {/* Proof half — capability rows, hairline-separated */}
          <Reveal className="lg:col-span-7">
            <ul className="border-t border-graphite-2">
              {t.items.map((item: { title: string; description: string }, index: number) => (
                <li key={index} className="border-b border-graphite-2 py-5">
                  <h3 className="font-display text-base font-medium text-graphite-ink">{item.title}</h3>
                  <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-graphite-muted">{item.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
        <GetAiNote dark />
      </div>
    </section>
  )
}
