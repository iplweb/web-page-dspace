"use client"

import { BookingLink } from "@/components/booking-link"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { Heart } from "lucide-react"
import { smoothScrollTo } from "@/lib/scroll-utils"
import { VersionClimb } from "@/components/version-climb"

export function HeroSection() {
  const { language } = useLanguage()
  const t = translations[language] ?? translations.en

  const handleConnectAiClick = (e: React.MouseEvent) => {
    e.preventDefault()
    smoothScrollTo("ai-connection")
  }

  return (
    <section className="pt-32 pb-12 sm:pt-40 sm:pb-16">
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
              <BookingLink
                labels={{ title: t.hero.scheduleMeeting, language: googleLanguage(language) }}
                className="btn-cobalt px-6 py-3 text-sm"
              >
                {t.hero.scheduleMeeting}
              </BookingLink>
              <button onClick={handleConnectAiClick} className="btn-hairline px-6 py-3 text-sm">
                {t.hero.connectAi}
              </button>
            </div>

            {/* ipl ♥ DSpace — the brand lockup, sized to be seen */}
            <div className="mt-10 flex items-center gap-5">
              <Image
                src="/images/design-mode/ipl_only_ipl_logo_ifirma_male.png"
                alt="iplweb"
                width={180}
                height={72}
                className="h-12 w-auto sm:h-14"
              />
              <Heart className="h-6 w-6 text-cobalt" fill="currentColor" aria-hidden="true" />
              <Image src="/dspace-logo.png" alt="DSpace" width={180} height={180} className="h-12 w-auto sm:h-14" />
            </div>
          </div>

          {/* Proof half — the version upgrade, 5/12: DSpace 3 counts up to 10. */}
          <div className="lg:col-span-5">
            <figure>
              <VersionClimb />
              <figcaption className="mt-6 flex items-center justify-between gap-3 border-t border-rule pt-4">
                <span className="label-mono text-ink-muted">{t.services.upgrade.title}</span>
                <span className="label-mono text-cobalt">DSpace</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
