"use client"

import { useLanguage } from "@/lib/language-context"
import { GetAiNote } from "@/components/get-ai-note"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { Reveal } from "./scroll-animation"

export function ReportsSection() {
  const { language } = useLanguage()
  const t = translations[language]?.reports ?? translations.en.reports
  // Polish UI → Polish report; every other language → English report.
  const isPl = language === "pl"
  const reportHref = isPl ? "/ai-report-demo.html" : "/ai-report-en.html"
  const shots = isPl ? ["/ai-report-pl-1.png", "/ai-report-pl-2.png"] : ["/ai-report-en-1.png", "/ai-report-en-2.png"]

  return (
    <section id="reports" className="py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Proof half — real report pages, hairline-framed */}
          <Reveal className="order-last lg:order-first lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              {shots.map((src, index) => (
                <a
                  key={index}
                  href={reportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-card border border-rule bg-card transition-colors duration-200 hover:border-rule-2"
                  aria-label={t.ctaLabel}
                >
                  <Image src={src} alt={t.title} width={1240} height={1754} className="h-auto w-full" />
                </a>
              ))}
            </div>
          </Reveal>

          {/* Text half */}
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-5 max-w-[58ch] leading-relaxed text-ink-2">{t.intro}</p>

            <ul className="mt-8 border-t border-rule">
              {t.items.map((item: { title: string; description: string }, index: number) => (
                <li key={index} className="border-b border-rule py-4">
                  <h3 className="font-display text-base font-medium text-ink">{item.title}</h3>
                  <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-ink-muted">{item.description}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={reportHref} target="_blank" rel="noopener noreferrer" className="btn-cobalt px-5 py-2.5 text-sm">
                {t.ctaLabel}
              </a>
              <a
                href="/ai-report-pl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono link-quiet whitespace-nowrap"
              >
                PDF · PL
              </a>
              <a
                href="/ai-report-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="label-mono link-quiet whitespace-nowrap"
              >
                PDF · EN
              </a>
            </div>
          </Reveal>
        </div>
        <GetAiNote />
      </div>
    </section>
  )
}
