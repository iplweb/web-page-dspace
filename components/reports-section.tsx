"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import Image from "next/image"
import { BarChart3, Layers, TrendingUp, BadgeCheck, ExternalLink, FileDown } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

// Icons matched positionally to reports.items in /lib/translations.ts
const itemIcons = [Layers, TrendingUp, BadgeCheck]

export function ReportsSection() {
  const { language } = useLanguage()
  const t = translations[language].reports ?? translations.en.reports
  // Polish UI → Polish report; every other language → English report.
  const isPl = language === "pl"
  const reportHref = isPl ? "/ai-report-demo.html" : "/ai-report-en.html"
  const shots = isPl
    ? ["/ai-report-pl-1.png", "/ai-report-pl-2.png"]
    : ["/ai-report-en-1.png", "/ai-report-en-2.png"]

  return (
    <section id="reports" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(2,132,199,0.06),transparent_55%)]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <ScrollAnimation animation="fade-in">
          <div className="text-center mb-8">
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-sky-500/10 border border-sky-500/20">
              <BarChart3 className="w-8 h-8 text-sky-600" />
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-sky-600 to-blue-600 bg-clip-text text-transparent">
              {t.title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto">{t.intro}</p>
          </div>
        </ScrollAnimation>

        <div className="grid gap-5 sm:grid-cols-3 mt-10">
          {t.items.map((item: { title: string; description: string }, index: number) => {
            const Icon = itemIcons[index] ?? BarChart3
            return (
              <ScrollAnimation key={index} animation="scale" delay={index * 80}>
                <div className="group h-full flex flex-col items-start gap-4 p-6 bg-card rounded-2xl border border-border hover:border-sky-500/40 transition-all duration-500 hover:shadow-xl hover:shadow-sky-500/10 hover:-translate-y-1">
                  <div className="flex-shrink-0 p-2.5 rounded-xl bg-sky-500/10 border border-sky-500/20 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-5 h-5 text-sky-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5 group-hover:text-sky-600 transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>

        <ScrollAnimation animation="fade-in" delay={200}>
          <div className="mt-12">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6 max-w-3xl mx-auto">
              {shots.map((src, index) => (
                <a
                  key={index}
                  href={reportHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-xl hover:shadow-sky-500/10 hover:border-sky-500/40 transition-all duration-500 hover:-translate-y-1"
                  aria-label={t.title}
                >
                  <span className="absolute top-3 left-3 z-10 font-mono text-xs px-2 py-1 rounded-md bg-background/80 backdrop-blur border border-border text-muted-foreground">
                    {index + 1} / 2
                  </span>
                  <Image src={src} alt={t.title} width={1240} height={1754} className="w-full h-auto" />
                </a>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <a
                href={reportHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 text-white font-medium hover:bg-sky-700 transition-colors"
              >
                <ExternalLink className="w-4 h-4" /> {t.ctaLabel}
              </a>
              <a
                href="/ai-report-pl.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-500/40 text-sky-700 font-medium hover:bg-sky-500/10 transition-colors"
              >
                <FileDown className="w-4 h-4" /> PDF · PL
              </a>
              <a
                href="/ai-report-en.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-sky-500/40 text-sky-700 font-medium hover:bg-sky-500/10 transition-colors"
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
