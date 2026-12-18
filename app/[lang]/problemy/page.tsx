"use client"

import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { CONTENT, type Part } from "./content"

const sectionClass = "mt-16 border-t border-rule pt-12 scroll-mt-28"
const formatDate = (iso: string, language: string) =>
  new Intl.DateTimeFormat(language, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso))

function PartBlock({ part }: { part: Part }) {
  return (
    <div className="mt-6">
      {part.heading && <h3 className="text-lg font-semibold text-ink">{part.heading}</h3>}
      {part.paragraphs?.map((text) => (
        <p key={text} className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">
          {text}
        </p>
      ))}
      {part.items && (
        <ul className="mt-3 max-w-[75ch] list-disc space-y-2 pl-5 marker:text-cobalt">
          {part.items.map((item) => (
            <li key={item} className="leading-relaxed text-ink-2">
              {item}
            </li>
          ))}
        </ul>
      )}
      {part.code && (
        <pre className="mt-4 max-w-4xl overflow-x-auto rounded-card border border-rule bg-paper-2 p-4 text-sm leading-relaxed text-ink">
          <code>{part.code}</code>
        </pre>
      )}
      {part.after?.map((text) => (
        <p key={text} className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">
          {text}
        </p>
      ))}
    </div>
  )
}

export default function ProblemyPage() {
  const { language: siteLanguage } = useLanguage()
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

          <nav aria-label={t.contentsTitle} className="mt-10 max-w-2xl">
            <h2 className="text-sm font-medium text-ink-muted">{t.contentsTitle}</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-cobalt">
              {t.issues.map((issue) => (
                <li key={issue.id}>
                  <a href={`#${issue.id}`} className="text-ink underline decoration-rule-2 underline-offset-4 hover:text-cobalt">
                    {issue.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {t.issues.map((issue) => (
            <section key={issue.id} id={issue.id} className={sectionClass}>
              <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{issue.title}</h2>
              <dl className="mt-5 grid max-w-3xl gap-x-6 gap-y-2 text-sm sm:grid-cols-[auto_1fr]">
                <dt className="text-ink-muted">{t.labels.versions}</dt>
                <dd className="text-ink">{issue.versions}</dd>
                <dt className="text-ink-muted">{t.labels.status}</dt>
                <dd className="text-ink">{issue.status}</dd>
                <dt className="text-ink-muted">{t.labels.updated}</dt>
                <dd className="text-ink tabular-nums">
                  <time dateTime={issue.updated}>{formatDate(issue.updated, language)}</time>
                </dd>
              </dl>
              {issue.parts.map((part, index) => (
                <PartBlock key={`${issue.id}-${index}`} part={part} />
              ))}
              <h3 className="mt-8 text-sm font-medium text-ink-muted">{t.labels.sources}</h3>
              <ul className="mt-2 max-w-[75ch] space-y-1.5">
                {issue.sources.map(([label, url]) => (
                  <li key={url}>
                    <a href={url} className="text-cobalt underline underline-offset-4 hover:text-ink" rel="noopener">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section className={sectionClass}>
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
