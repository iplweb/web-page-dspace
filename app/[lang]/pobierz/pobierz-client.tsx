"use client"

import { useState } from "react"
import Link from "next/link"
import { Check, Copy } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { OnThisPage } from "@/components/on-this-page"
import { OpenSourceProjects } from "@/components/open-source-projects"
import { useLanguage } from "@/lib/language-context"
import { CONTENT, DOCS_URL, GITHUB_URL, SECURITY, TAG_PLACEHOLDER } from "./content"

// A command block with a copy button; each command on its own line, never wrapped.
function CopyCode({ code, copy, copied }: { code: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false)
  const onCopy = async () => {
    await navigator.clipboard.writeText(code)
    setDone(true)
    setTimeout(() => setDone(false), 2000)
  }
  return (
    <div className="relative">
      <pre className="overflow-x-auto rounded-[var(--radius-btn)] bg-ink py-3 pr-28 pl-4 text-sm leading-relaxed text-paper">
        <code>{code}</code>
      </pre>
      <button
        type="button"
        data-event="Instalacja: kopia polecenia"
        onClick={onCopy}
        className="absolute top-2 right-2 inline-flex items-center gap-1.5 rounded-[var(--radius-btn)] border border-white/25 bg-ink px-2.5 py-1.5 text-xs font-medium text-paper transition-colors duration-200 hover:bg-white/10"
      >
        {done ? <Check aria-hidden className="h-3.5 w-3.5" /> : <Copy aria-hidden className="h-3.5 w-3.5" />}
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  )
}

const sectionClass = "mt-20 border-t border-rule pt-16"
const h2Class = "text-2xl font-semibold text-ink sm:text-3xl"

// `releaseTag`: the latest release of dspace-iplweb, put into the clone command.
export function PobierzClient({ releaseTag }: { releaseTag: string }) {
  const { language: siteLanguage, href } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]
  const [hero, ...gallery] = t.gallery
  const security = SECURITY[language] ?? SECURITY.en
  const auditPdf = `/audyt-bezpieczenstwa-${language === "pl" ? "pl" : "en"}.pdf`

  const projectLinks = (
    <div className="flex flex-wrap gap-3">
      <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn-cobalt px-4 py-2.5 text-sm">
        {t.docs}
      </a>
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-hairline px-4 py-2.5 text-sm">
        {t.github}
      </a>
      <a href={auditPdf} target="_blank" rel="noopener noreferrer" className="btn-hairline px-4 py-2.5 text-sm">
        {security.button}
      </a>
    </div>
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
            <OnThisPage
              items={[
                ["dspace-iplweb", "dspace-iplweb"],
                ["funkcje", t.featuresTitle],
                ["instalacja", t.stepsTitle],
                ["zrzuty-ekranu", t.galleryTitle],
                ["wdrozenie", t.helpTitle],
                ["projekty", t.othersTitle],
              ]}
            />
          </header>

          <section id="dspace-iplweb" className="mt-14 scroll-mt-24">
            <p className="label-mono text-cobalt">
              {t.featuredLabel} · <span className="font-mono">dspace-iplweb</span>
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink text-balance sm:text-4xl">{t.title}</h2>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="font-mono text-sm font-semibold text-cobalt">{t.plusLabel}</span>
              <ul className="contents">
                {t.plus.map((feature) => (
                  <li key={feature.label}>
                    <a
                      href={DOCS_URL + feature.doc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block rounded-full border border-rule bg-card px-3 py-1 text-sm text-ink-2 transition-colors duration-200 hover:border-cobalt hover:text-cobalt"
                    >
                      {feature.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:items-start">
              <div>
                <p className="max-w-[65ch] text-lg leading-relaxed text-ink-2">{t.intro}</p>
                <dl className="mt-8 space-y-6">
                  {t.aims.map((aim) => (
                    <div key={aim.title} className="border-l-2 border-cobalt pl-4">
                      <dt className="font-semibold text-ink">{aim.title}</dt>
                      <dd className="mt-1 leading-relaxed text-ink-2">{aim.text}</dd>
                    </div>
                  ))}
                  <div id="bezpieczenstwo" className="scroll-mt-24 border-l-2 border-cobalt pl-4">
                    <dt className="font-semibold text-ink">{security.title}</dt>
                    <dd className="mt-1 leading-relaxed text-ink-2">
                      {security.text}{" "}
                      <a href={auditPdf} target="_blank" rel="noopener noreferrer" className="link-quiet text-cobalt">
                        {security.pdf} →
                      </a>
                    </dd>
                  </div>
                </dl>
                <div className="mt-8">{projectLinks}</div>
              </div>
              <figure>
                <a href={hero.src} target="_blank" rel="noopener noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={hero.src}
                    alt={hero.caption}
                    width={hero.width}
                    height={hero.height}
                    className="w-full rounded-card border border-rule shadow-sm"
                  />
                </a>
                <figcaption className="mt-2 text-sm text-ink-muted">{hero.caption}</figcaption>
              </figure>
            </div>
          </section>

          <section id="funkcje" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.featuresTitle}</h2>
            <dl className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {t.features.map((feature) => (
                <div key={feature.title}>
                  <dt className="font-semibold text-ink">{feature.title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-2">{feature.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="instalacja" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.stepsTitle}</h2>
            <ol className="mt-8 space-y-4">
              {t.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid gap-4 rounded-card border border-rule bg-card p-6 md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)] md:items-center md:gap-8"
                >
                  <div>
                    <p className="label-mono text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-semibold text-ink">{step.title}</h3>
                    {step.text && <p className="mt-2 text-sm leading-relaxed text-ink-2">{step.text}</p>}
                  </div>
                  <CopyCode code={step.code.replace(TAG_PLACEHOLDER, releaseTag)} copy={t.copy} copied={t.copied} />
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-[75ch] leading-relaxed text-ink-2">
              {t.requirements}{" "}
              <Link href={href("/wymagania")} className="link-quiet text-cobalt">
                {t.requirementsLink} →
              </Link>
            </p>
          </section>

          <section id="zrzuty-ekranu" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.galleryTitle}</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {gallery.map((image, index) => (
                <figure key={image.src} className={index === 0 ? "md:col-span-2 lg:col-span-3" : undefined}>
                  <a href={image.src} target="_blank" rel="noopener noreferrer">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={image.src}
                      alt={image.caption}
                      width={image.width}
                      height={image.height}
                      loading="lazy"
                      className="w-full rounded-card border border-rule shadow-sm transition-shadow duration-200 hover:shadow-md"
                    />
                  </a>
                  <figcaption className="mt-2 text-sm text-ink-muted">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div className="mt-10">{projectLinks}</div>
          </section>

          <section id="wdrozenie" className={`${sectionClass} scroll-mt-24`}>
            <div className="rounded-card border border-rule bg-card p-6 sm:p-8">
              <h2 className={h2Class}>{t.helpTitle}</h2>
              <p className="mt-4 mb-6 max-w-[75ch] leading-relaxed text-ink-2">{t.helpText}</p>
              <BookingLink
                labels={{ title: t.book, close: t.close, language: language }}
                className="btn-cobalt px-4 py-3 text-sm"
              >
                {t.book}
              </BookingLink>
            </div>
          </section>

          <section id="projekty" className={`${sectionClass} scroll-mt-24`}>
            <h2 className={h2Class}>{t.othersTitle}</h2>
            <p className="mt-4 mb-10 max-w-[75ch] leading-relaxed text-ink-2">{t.othersLead}</p>
            <OpenSourceProjects />
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
