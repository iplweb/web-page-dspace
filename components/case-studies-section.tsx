"use client"

import { ArrowUpRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { CASE_STUDIES, type CaseId } from "./case-studies-content"
import { Reveal } from "./scroll-animation"

const CASES: { id: CaseId; url: string; image: string }[] = [
  { id: "wsbnlu", url: "https://repozytorium.wsb-nlu.edu.pl", image: "/images/realizacje/wsb-nlu.jpg" },
  { id: "uafm", url: "https://repozytorium.uafm.edu.pl", image: "/images/realizacje/uafm-erika.jpg" },
]

export function CaseStudiesSection() {
  const { language } = useLanguage()
  const t = CASE_STUDIES[language] ?? CASE_STUDIES.en

  return (
    <section id="case-studies" className="border-t border-rule py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
          <p className="mt-4 max-w-[70ch] text-lg leading-relaxed text-ink-2">{t.intro}</p>
        </Reveal>

        <div className="mt-14 space-y-20">
          {CASES.map(({ id, url, image }) => {
            const item = t.cases[id]
            const host = new URL(url).host
            return (
              <Reveal key={id}>
                <article className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-12">
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block overflow-hidden rounded-card border border-rule bg-card shadow-sm transition-shadow duration-200 hover:shadow-md"
                  >
                    <img
                      src={image}
                      alt={`${t.screenshotAlt}: ${item.name}`}
                      width={1440}
                      height={900}
                      loading="lazy"
                      className="h-auto w-full"
                    />
                  </a>
                  <div>
                    <p className="label-mono text-ink-muted">{item.period}</p>
                    <h3 className="mt-2 text-2xl font-semibold text-ink">{item.name}</h3>
                    <p className="mt-1 text-ink-2">{item.institution}</p>
                    <p className="mt-4 max-w-[65ch] leading-relaxed text-ink-2">{item.lead}</p>
                    <h4 className="mt-6 text-sm font-medium text-ink">{t.scope}</h4>
                    <ul className="mt-3 max-w-[65ch] list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-2 marker:text-cobalt">
                      {item.points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-quiet mt-6 inline-block text-sm font-medium"
                    >
                      {t.visit}: <span className="whitespace-nowrap">{host}</span>
                      <ArrowUpRight aria-hidden className="ml-1 inline h-4 w-4 align-[-2px]" />
                    </a>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
