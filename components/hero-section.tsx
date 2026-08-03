"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { smoothScrollTo } from "@/lib/scroll-utils"

// DSpace release line — matches the site's own copy ("from versions as old
// as 3.x", installer targets 9.1). Numerals are language-neutral. Alternate
// stops drop out below `sm` so the row fits a 320px viewport.
const UPGRADE_STOPS = [
  { version: "3.x", mobile: true },
  { version: "4", mobile: false },
  { version: "5", mobile: true },
  { version: "6", mobile: false },
  { version: "7", mobile: true },
  { version: "8", mobile: false },
]

export function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language] ?? translations.en

  const handleConnectAiClick = (e: React.MouseEvent) => {
    e.preventDefault()
    smoothScrollTo("ai-connection")
  }

  return (
    <section className="pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text half — left-biased, 7/12 */}
          <div className="lg:col-span-7">
            <h1
              className="font-semibold text-ink text-balance"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.08 }}
            >
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-2">{t.hero.subtitle}</p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://calendly.com/mpasternak/dspace/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-cobalt px-6 py-3 text-sm"
              >
                {t.hero.scheduleMeeting}
              </a>
              <button onClick={handleConnectAiClick} className="btn-hairline px-6 py-3 text-sm">
                {t.hero.connectAi}
              </button>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <Image
                src="/images/design-mode/ipl_only_ipl_logo_ifirma_male.png"
                alt="iplweb"
                width={120}
                height={48}
                className="h-8 w-auto"
              />
              <span className="text-ink-muted" aria-hidden="true">
                ·
              </span>
              <Image src="/dspace-logo.png" alt="DSpace" width={120} height={120} className="h-8 w-auto" />
            </div>
          </div>

          {/* Proof half — the upgrade path, 5/12. The page's primary service,
              drawn with a ruler: old release left, current release right. */}
          <div className="lg:col-span-5">
            <figure className="rounded-card border border-rule bg-card shadow-[var(--shadow-whisper)]">
              <figcaption className="flex items-center justify-between gap-3 border-b border-rule px-5 py-3">
                <span className="label-mono text-ink-muted">{t.services.upgrade.title}</span>
                <span className="label-mono text-cobalt">DSpace</span>
              </figcaption>
              <div className="flex items-center gap-2 px-5 py-8 font-mono text-sm [font-variant-numeric:tabular-nums] sm:gap-3">
                {UPGRADE_STOPS.map((stop) => (
                  <span
                    key={stop.version}
                    className={`min-w-0 flex-1 items-center gap-2 sm:flex sm:gap-3 ${stop.mobile ? "flex" : "hidden"}`}
                  >
                    <span className="text-ink-muted">{stop.version}</span>
                    <span className="h-px min-w-2 flex-1 border-t border-dashed border-rule-2" aria-hidden="true" />
                  </span>
                ))}
                <span className="rounded-[var(--radius-btn)] bg-cobalt px-2.5 py-1 font-medium text-cobalt-ink">
                  9.1
                </span>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
