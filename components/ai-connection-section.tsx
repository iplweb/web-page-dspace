"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Sparkles, Search, FileText, BarChart3, Server, FileDown } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

// Icons matched positionally to aiConnection.items in /lib/translations.ts
const itemIcons = [Search, FileText, BarChart3, Server, FileDown]

export function AiConnectionSection() {
  const { language } = useLanguage()
  const t = translations[language].aiConnection

  return (
    <section className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(16,185,129,0.06),transparent_55%)]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <ScrollAnimation animation="fade-in">
          <div className="text-center mb-8">
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
              <Sparkles className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {t.title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto">{t.intro}</p>
          </div>
        </ScrollAnimation>

        <div className="grid gap-5 sm:grid-cols-2 mt-10">
          {t.items.map((item: { title: string; description: string }, index: number) => {
            const Icon = itemIcons[index] ?? Sparkles
            return (
              <ScrollAnimation key={index} animation="scale" delay={index * 80}>
                <div className="group h-full flex items-start gap-4 p-6 bg-card rounded-2xl border border-border hover:border-emerald-500/40 transition-all duration-500 hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1">
                  <div className="flex-shrink-0 mt-0.5 p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5 group-hover:text-emerald-600 transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>

        {/*
          REPORT PLACEHOLDER — activate once the PNG/PDF report is provided.
          1. Drop the file into /public (e.g. /public/ai-report.png or /public/ai-report.pdf).
          2. For a PNG: uncomment the <Image> block below.
          3. For a PDF: uncomment the download-card block below.

          <ScrollAnimation animation="fade-in" delay={200}>
            <div className="mt-12">
              <Image
                src="/ai-report.png"
                alt={t.title}
                width={1600}
                height={900}
                className="w-full h-auto rounded-2xl border border-border shadow-xl"
              />
            </div>
          </ScrollAnimation>
        */}
      </div>
    </section>
  )
}
