"use client"

import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { OnThisPage } from "@/components/on-this-page"
import { useLanguage } from "@/lib/language-context"
import { CONTENT } from "./content"

const sectionClass = "mt-20 border-t border-rule pt-16"
const h2Class = "text-2xl font-semibold text-ink sm:text-3xl"

export default function WymaganiaPage() {
  const { language: siteLanguage } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]

  const bookButton = (className: string) => (
    <BookingLink labels={{ title: t.book, close: t.close, language: language }} className={className}>
      {t.book}
    </BookingLink>
  )

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto px-4">
          <header className="max-w-2xl">
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.lead}</p>
            <p className="mt-3 leading-relaxed text-ink-2">{t.install}</p>
            <OnThisPage
              items={[
                ["serwer", `${t.head[1]} / ${t.head[2]}`],
                ["pamiec", t.memoryTitle],
                ["oprogramowanie", t.softwareTitle],
                ["siec", t.networkTitle],
              ]}
            />
          </header>

          <section id="serwer" className="mt-12 scroll-mt-24">
            <table className="w-full max-w-4xl border-collapse text-left">
              <thead>
                <tr className="border-y border-rule text-sm text-ink-muted">
                  {t.head.map((heading, column) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`py-3 font-medium ${column === 0 ? "pr-4" : "px-4"} ${column === 2 ? "text-cobalt" : ""}`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {t.rows.map(([label, minimum, recommended]) => (
                  <tr key={label} className="border-b border-rule align-top">
                    <th scope="row" className="py-4 pr-4 font-medium text-ink">
                      {label}
                    </th>
                    <td className="px-4 py-4 text-ink-2 tabular-nums">{minimum}</td>
                    <td className="px-4 py-4 font-medium text-ink tabular-nums">{recommended}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-6 max-w-[75ch] leading-relaxed text-ink-2">{t.why}</p>
            <p className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">{t.bigger}</p>
          </section>

          <section id="pamiec" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.memoryTitle}</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{t.memoryLead}</p>
            <dl className="mt-6 max-w-2xl">
              {t.memory.map(([component, amount]) => (
                <div key={component} className="flex items-baseline justify-between gap-6 border-b border-rule py-3">
                  <dt className="text-ink-2">{component}</dt>
                  <dd className="shrink-0 font-medium whitespace-nowrap text-ink tabular-nums">{amount}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="oprogramowanie" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.softwareTitle}</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{t.softwareLead}</p>
            <dl className="mt-6 flex flex-wrap gap-3">
              {t.software.map(([name, version]) => (
                <div key={name} className="rounded-card border border-rule bg-card px-4 py-3">
                  <dt className="text-sm text-ink-muted">{name}</dt>
                  <dd className="font-display text-xl font-semibold text-ink tabular-nums">{version}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="siec" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.networkTitle}</h2>
            <ul className="mt-6 max-w-[75ch] list-disc space-y-3 pl-5 marker:text-cobalt">
              {t.network.map((item) => (
                <li key={item} className="leading-relaxed text-ink-2">
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl font-semibold text-ink">{t.sharedTitle}</h3>
            <p className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">{t.sharedText}</p>
          </section>

          <section className={sectionClass}>
            <h2 className={h2Class}>{t.ctaTitle}</h2>
            <p className="mt-4 mb-6 max-w-[75ch] leading-relaxed text-ink-2">{t.ctaText}</p>
            {bookButton("btn-cobalt px-4 py-3 text-sm")}
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
