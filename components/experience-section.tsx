"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { OpenSourceProjects } from "./open-source-projects"
import { Reveal } from "./scroll-animation"

export function ExperienceSection() {
  const { language, href } = useLanguage()
  const t = translations[language]?.experience ?? translations.en.experience
  const text = (key: string): string => t[key] ?? translations.en.experience[key]

  return (
    <section id="experience" className="border-t border-rule py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
        </Reveal>

        {/* The main project, presented in full on /pobierz. */}
        <Reveal>
          <Link
            href={href("/pobierz")}
            className="mt-12 grid gap-6 rounded-card border border-rule bg-card p-6 shadow-sm transition-shadow duration-200 hover:shadow-md md:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] md:items-center md:p-8"
          >
            <div>
              <h3 className="font-mono text-sm font-medium text-cobalt">dspace-iplweb</h3>
              <p className="mt-3 max-w-[60ch] text-lg leading-relaxed text-ink">{text("downloadTeaser")}</p>
              <p className="label-mono mt-4 text-cobalt">{text("downloadMore")} →</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/dspace-iplweb/designer-sets.webp"
              alt=""
              width={1600}
              height={950}
              loading="lazy"
              className="w-full rounded-card border border-rule"
            />
          </Link>
        </Reveal>

        <Reveal>
          <div className="mt-12">
            <OpenSourceProjects />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
