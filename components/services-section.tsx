"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Link from "next/link"
import { Reveal } from "./scroll-animation"

export function ServicesSection() {
  const { language } = useLanguage()
  const t = translations[language] ?? translations.en

  // `path`: a page about the service; those pages are in Polish only.
  const services: { title: string; description: string; path?: string }[] = [
    { ...t.services.support, path: "/wsparcie" },
    { ...t.services.upgrade, path: "/aktualizacja-dspace" },
    t.services.translation,
    t.services.customization,
    t.services.plugins,
    t.services.optimization,
    t.services.ai,
  ]

  return (
    <section id="services" className="pt-10 pb-20 sm:pt-14 sm:pb-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <header className="max-w-2xl">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.services.title}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.services.subtitle}</p>
          </header>
        </Reveal>

        <Reveal>
          {/* Spec sheet: each service is a row, hairline rules between rows. */}
          <dl className="mt-12 border-t border-rule">
            {services.map((service, index) => (
              <div
                key={index}
                className="grid gap-2 border-b border-rule py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8"
              >
                <dt className="font-display text-lg font-medium text-ink">
                  {service.path && language === "pl" ? (
                    <Link href={service.path} className="underline decoration-rule-2 underline-offset-4 hover:text-cobalt">
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </dt>
                <dd className="max-w-[65ch] leading-relaxed text-ink-2">{service.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
