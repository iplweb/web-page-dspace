"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Sparkles, Search, FileText, BarChart3, Server, FileDown, Terminal, ExternalLink } from "lucide-react"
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

        {/* Live example: prompt → preview → downloads */}
        <ScrollAnimation animation="fade-in" delay={200}>
          <div className="mt-16">
            <div className="text-center mb-8">
              <h3 className="text-2xl sm:text-3xl font-bold mb-3">{t.reportTitle}</h3>
              <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto">{t.reportText}</p>
            </div>

            <div className="max-w-2xl mx-auto mb-10">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 mb-2">
                {t.promptLabel}
              </div>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-card border border-border">
                <Terminal className="w-4 h-4 mt-1 flex-shrink-0 text-emerald-600" />
                <code className="font-mono text-sm leading-relaxed text-foreground/90">{t.promptText}</code>
              </div>
            </div>

            <a
              href="/ai-report-demo.html"
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
              aria-label={t.reportTitle}
            >
              <Image
                src="/ai-report-preview.png"
                alt={t.reportTitle}
                width={2300}
                height={3320}
                className="w-full h-auto rounded-2xl transition-transform duration-500 group-hover:-translate-y-1"
              />
            </a>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a
                href="/ai-report-demo.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> {t.reportHtml}
              </a>
              <a
                href="/ai-report-pl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 text-emerald-700 font-medium hover:bg-emerald-500/10 transition-colors"
              >
                <FileDown className="w-4 h-4" /> PDF · PL
              </a>
              <a
                href="/ai-report-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-emerald-500/40 text-emerald-700 font-medium hover:bg-emerald-500/10 transition-colors"
              >
                <FileDown className="w-4 h-4" /> PDF · EN
              </a>
            </div>
          </div>
        </ScrollAnimation>
      </div>
    </section>
  )
}
