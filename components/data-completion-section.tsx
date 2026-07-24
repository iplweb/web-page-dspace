"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Wand2, ScrollText, ClipboardCheck, PieChart, UserRound, Languages } from "lucide-react"
import { ScrollAnimation } from "./scroll-animation"

// Icons matched positionally to dataCompletion.items in /lib/translations.ts
const itemIcons = [ScrollText, ClipboardCheck, Languages, PieChart, UserRound]

export function DataCompletionSection() {
  const { language } = useLanguage()
  const t = translations[language].dataCompletion

  return (
    <section id="data-completion" className="py-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(139,92,246,0.06),transparent_55%)]" />

      <div className="container mx-auto max-w-4xl relative z-10">
        <ScrollAnimation animation="fade-in">
          <div className="text-center mb-8">
            <div className="mb-6 inline-flex p-3 rounded-2xl bg-violet-500/10 border border-violet-500/20">
              <Wand2 className="w-8 h-8 text-violet-600" />
            </div>
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              {t.title}
            </h2>
            <p className="text-lg leading-relaxed text-muted-foreground max-w-3xl mx-auto">{t.intro}</p>
          </div>
        </ScrollAnimation>

        <div className="grid gap-5 sm:grid-cols-2 mt-10">
          {t.items.map((item: { title: string; description: string }, index: number) => {
            const Icon = itemIcons[index] ?? Wand2
            return (
              <ScrollAnimation key={index} animation="scale" delay={index * 80}>
                <div className="group h-full flex items-start gap-4 p-6 bg-card rounded-2xl border border-border hover:border-violet-500/40 transition-all duration-500 hover:shadow-xl hover:shadow-violet-500/10 hover:-translate-y-1">
                  <div className="flex-shrink-0 mt-0.5 p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-5 h-5 text-violet-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1.5 group-hover:text-violet-600 transition-colors">{item.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollAnimation>
            )
          })}
        </div>
      </div>
    </section>
  )
}
