"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { Reveal } from "./scroll-animation"

export function AboutSection() {
  const { language } = useLanguage()
  const t = translations[language]?.about ?? translations.en.about

  const facts = [
    { label: t.itExperience, value: t.itYears },
    { label: t.repositoryExperience, value: t.repositoryYears },
    { label: t.dspaceExperience, value: t.dspaceYears },
  ]

  return (
    <section id="about" className="border-t border-rule bg-paper-2 py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <Image
              src="/profile-photo.png"
              alt="Michał Pasternak"
              width={400}
              height={400}
              className="w-full max-w-sm rounded-card border border-rule"
            />
          </Reveal>

          <Reveal className="lg:col-span-8">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
            <p className="mt-3 text-lg text-ink-2">{t.subtitle}</p>
            <p className="mt-6 max-w-[65ch] leading-relaxed text-ink-2">{t.description}</p>

            <dl className="mt-10 grid gap-8 border-t border-rule pt-8 sm:grid-cols-3 [font-variant-numeric:tabular-nums]">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="label-mono text-ink-muted">{fact.label}</dt>
                  <dd className="mt-2 font-display text-base font-medium leading-snug text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
