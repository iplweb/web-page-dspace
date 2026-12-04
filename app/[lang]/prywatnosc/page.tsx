"use client"

import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"
import { PRIVACY } from "./content"

export default function PrywatnoscPage() {
  const { language: siteLanguage } = useLanguage()
  const language = siteLanguage === "pl" ? "pl" : "en"
  const t = PRIVACY[language]

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto max-w-3xl px-4">
          <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
            {t.title}
          </h1>
          <p className="mt-3 text-sm text-ink-muted">{t.updated}</p>
          {t.sections.map((section) => (
            <section key={section.title} className="mt-10 border-t border-rule pt-8">
              <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="mt-3 leading-relaxed text-ink-2">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
