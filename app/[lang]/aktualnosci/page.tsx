"use client"

import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { CONTENT } from "./content"

const formatDate = (iso: string, language: string) =>
  new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso))

export default function AktualnosciPage() {
  const { language: siteLanguage, href } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto px-4">
          <header className="max-w-2xl">
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.lead}</p>
          </header>

          <ol className="mt-12 max-w-3xl">
            {t.entries.map((entry) => (
              <li key={`${entry.date}-${entry.title}`} className="border-t border-rule py-10">
                <article>
                  <time dateTime={entry.date} className="text-sm text-ink-muted tabular-nums">
                    {formatDate(entry.date, language)}
                  </time>
                  <h2 className="mt-2 text-2xl font-semibold text-ink">{entry.title}</h2>
                  {entry.paragraphs.map((text) => (
                    <p key={text} className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">
                      {text}
                    </p>
                  ))}
                  {entry.items && (
                    <ul className="mt-3 max-w-[75ch] list-disc space-y-2 pl-5 marker:text-cobalt">
                      {entry.items.map((item) => (
                        <li key={item} className="leading-relaxed text-ink-2">
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {entry.issue && (
                    <p className="mt-4">
                      <Link href={`${href("/problemy")}#${entry.issue}`} className="font-medium text-cobalt underline underline-offset-4 hover:text-ink">
                        {t.more} →
                      </Link>
                    </p>
                  )}
                  <p className="mt-4 text-sm text-ink-muted">
                    {t.sourcesLabel}:{" "}
                    {entry.sources.map(([label, url], index) => (
                      <span key={url}>
                        {index > 0 && " · "}
                        <a href={url} className="underline underline-offset-4 hover:text-ink" rel="noopener">
                          {label}
                        </a>
                      </span>
                    ))}
                  </p>
                </article>
              </li>
            ))}
          </ol>

          <section className="mt-6 max-w-3xl border-t border-rule pt-12">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{t.ctaTitle}</h2>
            <p className="mt-4 mb-6 max-w-[75ch] leading-relaxed text-ink-2">{t.ctaText}</p>
            <BookingLink labels={{ title: t.book, close: t.close, language: googleLanguage(language) }} className="btn-cobalt px-4 py-3 text-sm">
              {t.book}
            </BookingLink>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
