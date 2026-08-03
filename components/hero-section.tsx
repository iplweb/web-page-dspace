"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { smoothScrollTo } from "@/lib/scroll-utils"

export function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language] ?? translations.en
  const prompt = t.aiConnection?.promptText ?? translations.en.aiConnection.promptText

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

          {/* Proof half — the terminal card, 5/12 */}
          <div className="lg:col-span-5">
            <figure className="rounded-card border border-rule-2 bg-graphite shadow-[var(--shadow-whisper)]">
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
                  {prompt}
                </p>
                <p className="mt-4 text-graphite-muted">
                  <span className="text-cobalt-bright" aria-hidden="true">
                    ●{" "}
                  </span>
                  report.pdf · 200 OK
                </p>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
