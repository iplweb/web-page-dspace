"use client"

import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { OpenSourceProjects } from "@/components/open-source-projects"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { CONTENT, DOCS_URL, GITHUB_URL } from "./content"

const sectionClass = "mt-20 border-t border-rule pt-16"
const h2Class = "text-2xl font-semibold text-ink sm:text-3xl"

export default function PobierzPage() {
  const { language: siteLanguage, href } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]
  const [hero, ...gallery] = t.gallery

  const projectLinks = (
    <div className="flex flex-wrap gap-3">
      <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="btn-cobalt px-4 py-2.5 text-sm">
        {t.docs}
      </a>
      <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="btn-hairline px-4 py-2.5 text-sm">
        {t.github}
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
          </header>

          <section className="mt-14">
            <p className="label-mono text-cobalt">
              {t.featuredLabel} · <span className="font-mono">dspace-iplweb</span>
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-ink text-balance sm:text-4xl">{t.title}</h2>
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

          <section className={sectionClass}>
            <h2 className={h2Class}>{t.stepsTitle}</h2>
            <ol className="mt-8 grid gap-6 lg:grid-cols-3">
              {t.steps.map((step, index) => (
                <li key={step.title} className="flex flex-col rounded-card border border-rule bg-card p-6">
                  <p className="label-mono text-cobalt">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-lg font-semibold text-ink">{step.title}</h3>
                  {step.text && <p className="mt-2 mb-4 text-sm leading-relaxed text-ink-2">{step.text}</p>}
                  {!step.text && <div className="mb-4" />}
                  <pre className="mt-auto overflow-x-auto rounded-[var(--radius-btn)] bg-ink px-4 py-3 text-sm leading-relaxed break-all whitespace-pre-wrap text-paper">
                    <code>{step.code}</code>
                  </pre>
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

          <section className={sectionClass}>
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

          <section className={sectionClass}>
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

          <section className={sectionClass}>
            <div className="rounded-card border border-rule bg-card p-6 sm:p-8">
              <h2 className={h2Class}>{t.helpTitle}</h2>
              <p className="mt-4 mb-6 max-w-[75ch] leading-relaxed text-ink-2">{t.helpText}</p>
              <BookingLink
                labels={{ title: t.book, close: t.close, language: googleLanguage(language) }}
                className="btn-cobalt px-4 py-3 text-sm"
              >
                {t.book}
              </BookingLink>
            </div>
          </section>

          <section className={sectionClass}>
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
