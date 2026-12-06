"use client"

import Link from "next/link"
import { BookingLink } from "@/components/booking-link"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { heroContent } from "@/components/hero-content"
import Image from "next/image"
import { ArrowRight, Check, Heart } from "lucide-react"

export function HeroSection() {
  const { language, href } = useLanguage()
  const t = translations[language] ?? translations.en
  const h = heroContent[language] ?? heroContent.en
  const max = Math.max(...h.turbo.rows.map((r) => r.angular))
  const nf = new Intl.NumberFormat(language)

  return (
    <section className="pt-32 pb-12 sm:pt-40 sm:pb-16">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Text half — left-biased, 7/12 */}
          <div className="lg:col-span-7">
            <p className="label-mono text-cobalt">{h.eyebrow}</p>
            <h1
              className="mt-4 font-semibold text-ink text-balance"
              style={{ fontSize: "var(--text-display)", lineHeight: 1.08 }}
            >
              {h.title}
            </h1>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink-2">{h.subtitle}</p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <BookingLink
                labels={{ title: t.hero.scheduleMeeting, language: googleLanguage(language) }}
                className="btn-cobalt px-6 py-3 text-sm"
              >
                {t.hero.scheduleMeeting}
              </BookingLink>
              <Link href={href("/pobierz")} className="btn-hairline px-6 py-3 text-sm">
                {h.download}
              </Link>
            </div>

            {/* ipl ♥ DSpace — the brand lockup */}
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

          {/* Proof half — one graphite card, three readouts: speed, AI, upgrade. */}
          <div className="lg:col-span-5">
            <div
              className="overflow-hidden rounded-[var(--radius-card)] text-[var(--color-graphite-ink)]"
              style={{ background: "var(--color-graphite)" }}
            >
              {/* Turbo vs Angular */}
              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="label-mono text-[var(--color-graphite-muted)]">{h.turbo.label}</span>
                  <span className="label-mono rounded border border-white/15 px-1.5 py-0.5 text-[0.65rem] text-[var(--color-graphite-muted)]">
                    {h.turbo.badge}
                  </span>
                </div>
                <p
                  className="mt-3 font-display font-semibold leading-none text-[var(--color-accent-on-dark)]"
                  style={{ fontSize: "clamp(2.25rem, 3vw, 3rem)" }}
                >
                  {h.turbo.times}
                </p>
                <dl className="mt-5 space-y-4 [font-variant-numeric:tabular-nums]">
                  {h.turbo.rows.map((r) => (
                    <div key={r.page}>
                      <dt className="text-sm text-[var(--color-graphite-ink)]">{r.page}</dt>
                      <dd className="mt-1.5 space-y-1">
                        <Bar label="Turbo" ms={r.turbo} max={max} nf={nf} accent />
                        <Bar label="Angular" ms={r.angular} max={max} nf={nf} />
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs text-[var(--color-graphite-muted)]">{h.turbo.note}</p>
              </div>

              {/* AI */}
              <div className="border-t border-white/10 p-6" style={{ background: "var(--color-graphite-deep)" }}>
                <span className="label-mono text-[var(--color-graphite-muted)]">{h.ai.label}</span>
                <p className="mt-3 font-mono text-sm">
                  <span className="text-[var(--color-accent-on-dark)]">&gt; </span>
                  {h.ai.prompt}
                </p>
                <p className="mt-2 flex items-start gap-2 text-sm text-[var(--color-graphite-muted)]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-on-dark)]" aria-hidden="true" />
                  {h.ai.reply}
                </p>
              </div>

              {/* Version upgrade: 3.x → 10 */}
              <div className="flex items-center gap-4 border-t border-white/10 p-6">
                <span className="label-mono flex-1 text-[var(--color-graphite-muted)]">{h.upgrade.label}</span>
                <span className="font-display text-2xl font-medium leading-none text-[var(--color-graphite-muted)]">
                  3.x
                </span>
                <ArrowRight className="h-5 w-5 text-[var(--color-graphite-muted)]" aria-hidden="true" />
                <span className="font-display text-4xl font-semibold leading-none text-[var(--color-accent-on-dark)]">
                  10
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* DSpace 10 + — what the stack adds to standard DSpace. */}
        <div className="mt-16 border-t border-rule pt-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-baseline lg:gap-8">
            <div className="shrink-0">
              <span className="font-display text-2xl font-semibold text-cobalt">{h.plus.label}</span>
              <p className="mt-1 text-sm text-ink-muted">{h.plus.lead}</p>
            </div>
            <ul className="flex flex-wrap gap-2">
              {h.plus.items.map((item) => (
                <li key={item} className="rounded-full border border-rule-2 px-3 py-1.5 text-sm text-ink-2">
                  {item}
                </li>
              ))}
              <li>
                <Link
                  href={href("/pobierz")}
                  className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-medium text-cobalt hover:underline"
                >
                  {h.plus.more}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function Bar({
  label,
  ms,
  max,
  nf,
  accent = false,
}: {
  label: string
  ms: number
  max: number
  nf: Intl.NumberFormat
  accent?: boolean
}) {
  return (
    <div className="flex items-center gap-3 text-xs">
      <span className="w-14 shrink-0 text-[var(--color-graphite-muted)]">{label}</span>
      <span className="relative h-2 flex-1 rounded-full bg-white/5">
        <span
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `max(4px, ${(ms / max) * 100}%)`,
            background: accent ? "var(--color-accent-on-dark)" : "var(--color-graphite-muted)",
            opacity: accent ? 1 : 0.55,
          }}
        />
      </span>
      <span className={`w-16 shrink-0 text-right ${accent ? "text-[var(--color-accent-on-dark)] font-medium" : ""}`}>
        {nf.format(ms)} ms
      </span>
    </div>
  )
}
