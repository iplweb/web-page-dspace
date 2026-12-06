"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, FileText, Pause, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { smoothScrollTo } from "@/lib/scroll-utils"
import { showcaseContent, type ShowcaseContent } from "@/components/showcase-content"

// Seconds each slide stays. The progress bar's CSS animation drives the
// rotation: when it ends, the next slide comes; pausing it pauses the rotation.
const SLIDE_SECONDS = 15

type Key = "turbo" | "ai" | "design"
const KEYS: Key[] = ["turbo", "ai", "design"]

export function ShowcaseBanner() {
  const { language, href } = useLanguage()
  const c = showcaseContent[language] ?? showcaseContent.en
  const [active, setActive] = useState(0)
  const [hovered, setHovered] = useState(false)
  const [stopped, setStopped] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const autoplay = !reduced && !stopped
  const running = autoplay && !hovered
  const next = () => setActive((i) => (i + 1) % KEYS.length)

  const ctaHref: Record<Key, string> = {
    turbo: href("/pobierz") + "#dspace-turbo-frontend",
    ai: "#ai-connection",
    design: href("/pobierz"),
  }

  return (
    <section className="pt-24 sm:pt-28" aria-roledescription="carousel" aria-label={c.region}>
      <div className="container mx-auto px-4">
        <div
          className="relative overflow-hidden rounded-[var(--radius-card)] text-[var(--color-graphite-ink)]"
          style={{ background: "var(--color-graphite)" }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          onFocus={() => setHovered(true)}
          onBlur={() => setHovered(false)}
        >
          {/* All slides share one grid cell, so the banner keeps the tallest height. */}
          <div className="grid">
            {KEYS.map((key, i) => {
              const s = c[key]
              const on = i === active
              return (
                <div
                  key={key}
                  id={`showcase-${key}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} / ${KEYS.length}: ${s.label}`}
                  aria-hidden={!on}
                  inert={!on ? true : undefined}
                  className="col-start-1 row-start-1 grid items-center gap-10 px-6 pt-10 pb-6 transition-opacity duration-700 sm:px-10 sm:pt-14 lg:grid-cols-12 lg:gap-14 lg:px-14"
                  style={{ opacity: on ? 1 : 0, zIndex: on ? 1 : 0 }}
                >
                  <div className="lg:col-span-5">
                    <p className="label-mono text-[var(--color-accent-on-dark)]">{s.label}</p>
                    <h2
                      className="mt-4 font-semibold text-balance text-white"
                      style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}
                    >
                      {s.title}
                    </h2>
                    <p className="mt-5 max-w-[52ch] leading-relaxed text-[var(--color-graphite-muted)]">{s.text}</p>
                    {key === "ai" ? (
                      <a
                        href={ctaHref[key]}
                        onClick={(e) => {
                          e.preventDefault()
                          smoothScrollTo("ai-connection")
                        }}
                        className="btn-cobalt mt-8 px-5 py-2.5 text-sm"
                      >
                        {s.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <Link href={ctaHref[key]} className="btn-cobalt mt-8 px-5 py-2.5 text-sm">
                        {s.cta}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <div className="lg:col-span-7">
                    {key === "turbo" && <TurboVisual c={c.turbo} language={language} />}
                    {key === "ai" && <AiVisual c={c.ai} />}
                    {key === "design" && <DesignVisual alt={c.design.alt} />}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Tabs with progress, and a pause button. */}
          <div className="relative z-10 flex items-stretch gap-2 px-6 pb-6 sm:px-10 lg:px-14">
            <div className="grid flex-1 grid-cols-3 gap-2" role="tablist" aria-label={c.region}>
              {KEYS.map((key, i) => {
                const on = i === active
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={on}
                    aria-controls={`showcase-${key}`}
                    onClick={() => setActive(i)}
                    className="group text-left"
                  >
                    <span className="relative block h-0.5 overflow-hidden rounded-full bg-white/15">
                      {on && (
                        <span
                          key={`${active}-${autoplay}`}
                          className="absolute inset-y-0 left-0 rounded-full bg-[var(--color-accent-on-dark)]"
                          style={
                            autoplay
                              ? {
                                  width: "100%",
                                  transformOrigin: "left",
                                  animation: `showcase-progress ${SLIDE_SECONDS}s linear forwards`,
                                  animationPlayState: running ? "running" : "paused",
                                }
                              : { width: "100%" }
                          }
                          onAnimationEnd={autoplay ? next : undefined}
                        />
                      )}
                    </span>
                    <span
                      className={`label-mono mt-3 block text-[0.7rem] transition-colors ${
                        on ? "text-white" : "text-[var(--color-graphite-muted)] group-hover:text-white"
                      }`}
                    >
                      {c[key].label}
                    </span>
                  </button>
                )
              })}
            </div>
            {!reduced && (
              <button
                onClick={() => setStopped((v) => !v)}
                aria-label={stopped ? c.play : c.pause}
                title={stopped ? c.play : c.pause}
                className="ml-2 -mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-graphite-muted)] hover:text-white"
              >
                {stopped ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function TurboVisual({ c, language }: { c: ShowcaseContent["turbo"]; language: string }) {
  const max = Math.max(...c.rows.map((r) => r.angular))
  const nf = new Intl.NumberFormat(language)
  return (
    <div className="rounded-[var(--radius-card)] border border-white/10 p-6 sm:p-8" style={{ background: "var(--color-graphite-deep)" }}>
      <div className="flex justify-end">
        <span className="label-mono rounded border border-white/15 px-2 py-0.5 text-[0.65rem] text-[var(--color-graphite-muted)]">
          {c.badge}
        </span>
      </div>
      <dl className="mt-2 space-y-7 [font-variant-numeric:tabular-nums]">
        {c.rows.map((r) => (
          <div key={r.page}>
            <dt className="flex items-baseline justify-between text-sm text-white">
              <span>{r.page}</span>
              <span className="font-display text-2xl font-semibold text-[var(--color-accent-on-dark)]">
                {Math.round(r.angular / r.turbo)}×
              </span>
            </dt>
            <dd className="mt-3 space-y-2">
              <Bar label="Turbo" ms={r.turbo} max={max} nf={nf} accent />
              <Bar label="Angular" ms={r.angular} max={max} nf={nf} />
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-xs text-[var(--color-graphite-muted)]">{c.note}</p>
    </div>
  )
}

function Bar({ label, ms, max, nf, accent = false }: { label: string; ms: number; max: number; nf: Intl.NumberFormat; accent?: boolean }) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-16 shrink-0 text-[var(--color-graphite-muted)]">{label}</span>
      <span className="relative h-3 flex-1 rounded-full bg-white/5">
        <span
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `max(6px, ${(ms / max) * 100}%)`,
            background: accent ? "var(--color-accent-on-dark)" : "var(--color-graphite-muted)",
            opacity: accent ? 1 : 0.5,
          }}
        />
      </span>
      <span className={`w-20 shrink-0 text-right ${accent ? "font-medium text-[var(--color-accent-on-dark)]" : ""}`}>
        {nf.format(ms)} ms
      </span>
    </div>
  )
}

function AiVisual({ c }: { c: ShowcaseContent["ai"] }) {
  return (
    <div className="space-y-4 rounded-[var(--radius-card)] border border-white/10 p-6 sm:p-8" style={{ background: "var(--color-graphite-deep)" }}>
      {/* The user's message, with the attached PDF */}
      <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-white/10 px-4 py-3 text-sm text-white">
        <span className="mb-2 flex w-fit items-center gap-2 rounded-md bg-white/10 px-2.5 py-1.5 text-xs text-[var(--color-graphite-muted)]">
          <FileText className="h-4 w-4" aria-hidden="true" />
          {c.file}
        </span>
        {c.prompt}
      </div>
      {/* The assistant's proposal: fields filled in, waiting for approval */}
      <div className="max-w-[90%] rounded-xl rounded-bl-sm border border-white/10 px-4 py-3 text-sm">
        <p className="text-white">{c.reply}</p>
        <dl className="mt-3 space-y-2">
          {c.fields.map((f, i) => (
            <div key={f} className="flex items-center gap-3">
              <dt className="w-28 shrink-0 text-xs text-[var(--color-graphite-muted)]">{f}</dt>
              <dd className="h-2 rounded-full bg-white/15" style={{ width: `${[70, 45, 85, 55][i] ?? 60}%` }} />
            </div>
          ))}
        </dl>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent-on-dark)] px-3 py-1.5 text-xs font-medium text-[var(--color-graphite-deep)]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          {c.approve}
        </span>
      </div>
    </div>
  )
}

function DesignVisual({ alt }: { alt: string }) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/5 shadow-2xl">
      <div className="flex gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <Image
        src="/images/dspace-iplweb/designer-sets.webp"
        alt={alt}
        width={1600}
        height={950}
        className="block h-auto w-full"
        sizes="(min-width: 1024px) 700px, 100vw"
      />
    </div>
  )
}
