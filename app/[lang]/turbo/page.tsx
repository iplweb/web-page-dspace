"use client"

import { ArrowDown, ArrowRight } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { BENCH_URL, CONTENT, GITHUB_URL } from "./content"

const sectionClass = "mt-20 border-t border-rule pt-16"
const h2Class = "text-2xl font-semibold text-ink sm:text-3xl"

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 max-w-[75ch] list-disc space-y-3 pl-5 marker:text-cobalt">
      {items.map((item) => (
        <li key={item} className="leading-relaxed text-ink-2">
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function TurboPage() {
  const { language: siteLanguage } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]
  const nf = new Intl.NumberFormat(language)

  const bookButton = (className: string) => (
    <BookingLink labels={{ title: t.book, close: t.close, language: googleLanguage(language) }} className={className}>
      {t.book}
    </BookingLink>
  )
  const githubButton = (
    <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-hairline px-4 py-3 text-sm">
      {t.github}
    </a>
  )

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto px-4">
          <header className="max-w-3xl">
            <p className="label-mono text-cobalt">{t.label}</p>
            <h1 className="mt-3 font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.h1}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-2">{t.lead}</p>
            <p className="mt-4 rounded-card border border-rule bg-[var(--color-paper-2)] px-4 py-3 text-sm leading-relaxed text-ink-2">
              {t.status}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {bookButton("btn-cobalt px-4 py-3 text-sm")}
              {githubButton}
            </div>
          </header>

          {/* Why: the two approaches side by side */}
          <section className={sectionClass}>
            <h2 className={h2Class}>{t.why.title}</h2>
            <div className="mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
              {[t.why.angular, t.why.turbo].map((b, i) => (
                <div key={b.title} className={`rounded-card border p-6 ${i ? "border-cobalt" : "border-rule"}`}>
                  <h3 className={`font-mono text-sm font-medium ${i ? "text-cobalt" : "text-ink-muted"}`}>{b.title}</h3>
                  <ul className="mt-4 space-y-3">
                    {b.items!.map((item) => (
                      <li key={item} className="leading-relaxed text-ink-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Architecture: a drawn diagram, not a picture */}
          <section className={sectionClass}>
            <h2 className={h2Class}>{t.arch.title}</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{t.arch.lead}</p>
            <div className="mt-10 max-w-4xl">
              <div className="mx-auto w-fit rounded-card border border-rule px-5 py-2 text-sm font-medium text-ink">{t.arch.browser}</div>
              <ArrowDown className="mx-auto my-2 h-5 w-5 text-ink-muted" aria-hidden="true" />
              <div className="grid gap-4 sm:grid-cols-[2fr_1fr] sm:items-stretch">
                <div className="rounded-card border-2 border-cobalt bg-card p-5">
                  <p className="font-semibold text-cobalt">{t.arch.turbo}</p>
                  <p className="mt-1 text-sm text-ink-muted">{t.arch.turboNote}</p>
                </div>
                <div className="flex items-center gap-3 rounded-card border border-dashed border-rule-2 p-5">
                  <ArrowRight className="hidden h-5 w-5 shrink-0 text-ink-muted sm:block" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-ink">{t.arch.panel}</p>
                    <p className="mt-1 text-sm text-ink-muted">{t.arch.panelNote}</p>
                  </div>
                </div>
              </div>
              <ArrowDown className="my-2 h-5 w-5 text-ink-muted sm:ml-[33%]" aria-hidden="true" />
              <div className="grid gap-4 sm:grid-cols-3">
                {t.arch.stores.map((st) => (
                  <div key={st.name} className="rounded-card border border-rule bg-[var(--color-paper-2)] p-4">
                    <p className="font-mono text-sm font-medium text-ink">{st.name}</p>
                    <p className="mt-1 text-sm text-ink-muted">{st.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {t.sections.map((s) => (
            <section key={s.title} className={sectionClass}>
              <h2 className={h2Class}>{s.title}</h2>
              {s.text && <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{s.text}</p>}
              {s.items && <Bullets items={s.items} />}
            </section>
          ))}

          {/* Measurements */}
          <section className={sectionClass}>
            <h2 className={h2Class}>{t.bench.title}</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{t.bench.lead}</p>
            <div className="mt-8 max-w-5xl overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm tabular-nums">
                <thead>
                  <tr className="border-y border-rule text-ink-muted">
                    {t.bench.head.map((h, i) => (
                      <th key={h} scope="col" className={`py-3 font-medium ${i ? "px-3 text-right" : "pr-3"} ${i === 1 ? "text-cobalt" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.bench.rows.map(([page, turbo, angular, tk, ak]) => (
                    <tr key={page} className="border-b border-rule">
                      <th scope="row" className="py-3 pr-3 font-medium text-ink">
                        {page}
                      </th>
                      <td className="px-3 py-3 text-right font-semibold text-cobalt">{nf.format(turbo)} ms</td>
                      <td className="px-3 py-3 text-right text-ink-2">{nf.format(angular)} ms</td>
                      <td className="px-3 py-3 text-right text-ink-2">{tk}</td>
                      <td className="px-3 py-3 text-right text-ink-2">{ak}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-12 text-xl font-semibold text-ink">{t.bench.tpTitle}</h3>
            <div className="mt-4 max-w-3xl overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm tabular-nums">
                <thead>
                  <tr className="border-y border-rule text-ink-muted">
                    {t.bench.tpHead.map((h, i) => (
                      <th key={i} scope="col" className={`py-3 font-medium ${i ? "px-3 text-right" : "pr-3"}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.bench.tpRows.map(([what, rps, median]) => (
                    <tr key={what} className="border-b border-rule">
                      <th scope="row" className={`py-3 pr-3 font-medium ${what.startsWith("Turbo") ? "text-cobalt" : "text-ink"}`}>
                        {what}
                      </th>
                      <td className="px-3 py-3 text-right text-ink-2">{rps}</td>
                      <td className="px-3 py-3 text-right text-ink-2">{median}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-ink-muted">{t.bench.tpNote}</p>
            <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-ink-muted">
              {t.bench.method}{" "}
              <a href={BENCH_URL} target="_blank" rel="noopener noreferrer" className="text-cobalt underline underline-offset-4">
                bench/
              </a>
            </p>
          </section>

          {/* Running it */}
          <section className={sectionClass}>
            <h2 className={h2Class}>{t.run.title}</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">{t.run.text}</p>
            <pre className="mt-6 max-w-3xl overflow-x-auto rounded-card bg-graphite p-5 font-mono text-sm leading-relaxed text-graphite-ink">
              <code>{t.run.code}</code>
            </pre>
            <p className="mt-6 max-w-[75ch] leading-relaxed text-ink-2">{t.run.docker}</p>
          </section>

          {/* Closing */}
          <section className={sectionClass}>
            <h2 className={h2Class}>{t.closing.title}</h2>
            {t.closing.text.map((p) => (
              <p key={p} className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">
                {p}
              </p>
            ))}

            <h3 className="mt-12 text-xl font-semibold text-ink">{t.closing.rewriteTitle}</h3>
            <div className="mt-6 grid max-w-5xl gap-4 md:grid-cols-3">
              {t.closing.rewrite.map((r) => (
                <div key={r.title} className="rounded-card border border-rule bg-card p-5">
                  <p className="font-mono text-sm font-medium text-cobalt">{r.title}</p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">{r.text}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[75ch] rounded-card border border-rule bg-[var(--color-paper-2)] px-4 py-3 text-sm leading-relaxed text-ink-2">
              {t.closing.rewriteNote}
            </p>

            <h3 className="mt-12 text-xl font-semibold text-ink">{t.closing.fasterTitle}</h3>
            <p className="mt-3 max-w-[75ch] leading-relaxed text-ink-2">{t.closing.fasterLead}</p>
            <div className="mt-6 grid max-w-5xl gap-8 md:grid-cols-3">
              {t.closing.faster.map((g) => (
                <div key={g.title}>
                  <p className="label-mono text-ink-muted">{g.title}</p>
                  <ul className="mt-3 list-disc space-y-3 pl-5 marker:text-cobalt">
                    {g.items!.map((item) => (
                      <li key={item} className="text-sm leading-relaxed text-ink-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <h3 className="mt-12 text-xl font-semibold text-ink">{t.closing.startTitle}</h3>
            <ol className="mt-4 max-w-[75ch] list-decimal space-y-2 pl-5 marker:font-semibold marker:text-cobalt">
              {t.closing.start.map((item) => (
                <li key={item} className="leading-relaxed text-ink-2">
                  {item}
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              {bookButton("btn-cobalt px-4 py-3 text-sm")}
              {githubButton}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
