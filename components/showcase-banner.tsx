"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, FileText, Pause, Play } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { showcaseContent, type Chart, type ShowcaseContent } from "@/components/showcase-content"

// One clock drives the banner: `elapsed` ms on the active slide. It moves the
// progress bar, picks the chart or screenshot inside the slide, and moves on to
// the next slide at the end. A slide lasts the sum of its items' times,
// so every one of them is seen.
const CHART_SECONDS = 4
const CLOSING_SECONDS = 8 // the closing text card after the Turbo charts
const SHOT_SECONDS = 3.5
const AI_SECONDS = 12
const TICK_MS = 100
const BENCH_URL = "https://github.com/iplweb/dspace-turbo-frontend/tree/main/bench"

type Key = "turbo" | "ai" | "design" | "reports"
const KEYS: Key[] = ["turbo", "ai", "reports", "design"]

export function ShowcaseBanner() {
  const { language, href } = useLanguage()
  const c = showcaseContent[language] ?? showcaseContent.en
  const [active, setActive] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [stopped, setStopped] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])

  const running = !reduced && !stopped
  // Seconds of each item inside a slide.
  const items: Record<Key, number[]> = {
    turbo: [...c.turbo.charts.map(() => CHART_SECONDS), CLOSING_SECONDS],
    ai: [AI_SECONDS],
    reports: [AI_SECONDS],
    design: c.design.shots.map(() => SHOT_SECONDS),
  }
  const starts = (k: Key) => items[k].reduce<number[]>((acc, sec, i) => [...acc, (acc[i] ?? 0) + sec * 1000], [0])
  const durationOf = (k: Key) => starts(k)[items[k].length]
  const key = KEYS[active]
  const duration = durationOf(key)
  const sub = Math.max(0, starts(key).findLastIndex((t, i) => i < items[key].length && elapsed >= t))

  const go = (i: number) => {
    setActive(i)
    setElapsed(0)
  }
  // Show item `i` inside the active slide, restarting its clock there.
  const pick = (i: number) => setElapsed(starts(key)[i])

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    const id = window.setInterval(() => {
      const now = performance.now()
      const dt = now - last
      last = now
      setElapsed((e) => e + dt)
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [running])

  useEffect(() => {
    if (elapsed >= duration) go((active + 1) % KEYS.length)
  }, [elapsed, duration, active])

  const ctaHref: Record<Key, string> = {
    turbo: href("/pobierz") + "#dspace-turbo-frontend",
    ai: href("/pobierz") + "#dspace-iplweb",
    design: href("/pobierz") + "#dspace-iplweb",
    reports: "#reports",
  }

  return (
    <section className="pt-4 pb-12 sm:pb-16" aria-roledescription="carousel" aria-label={c.region}>
      <div className="container mx-auto px-4">
        <h2 className="mb-6 font-semibold text-ink" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
          {c.region}
        </h2>
        <div
          className="relative overflow-hidden rounded-[var(--radius-card)] border border-rule text-ink shadow-[var(--shadow-whisper)]"
          style={{ background: "var(--color-paper-0)" }}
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
                  className="col-start-1 row-start-1 grid items-center gap-10 px-6 pt-12 pb-8 transition-opacity duration-700 sm:px-10 sm:pt-16 lg:min-h-[600px] lg:grid-cols-12 lg:gap-14 lg:px-14 lg:pt-20 lg:pb-12"
                  style={{ opacity: on ? 1 : 0, zIndex: on ? 1 : 0 }}
                >
                  <div className="lg:col-span-5">
                    <p className="label-mono text-[var(--color-accent)]">{s.label}</p>
                    <h2
                      className="mt-4 font-semibold text-balance text-ink"
                      style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}
                    >
                      {s.title}
                    </h2>
                    <p className="mt-5 max-w-[52ch] leading-relaxed text-[var(--color-ink-muted)]">{s.text}</p>
                    <Link href={ctaHref[key]} className="btn-cobalt mt-8 px-5 py-2.5 text-sm">
                      {s.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="lg:col-span-7">
                    {key === "turbo" && <TurboVisual c={c.turbo} language={language} current={on ? sub : 0} onPick={pick} />}
                    {key === "ai" && <AiVisual c={c.ai} />}
                    {key === "reports" && <ReportsVisual c={c.reports} />}
                    {key === "design" && <DesignVisual shots={c.design.shots} current={on ? sub : 0} onPick={pick} />}
                  </div>
                </div>
              )
            })}
          </div>

          {/* Tabs with progress, and a pause button. */}
          <div className="relative z-10 flex items-stretch gap-2 px-6 pb-6 sm:px-10 lg:px-14">
            <div className="grid flex-1 grid-cols-4 gap-2" role="tablist" aria-label={c.region}>
              {KEYS.map((key, i) => {
                const on = i === active
                return (
                  <button
                    key={key}
                    role="tab"
                    aria-selected={on}
                    aria-controls={`showcase-${key}`}
                    onClick={() => go(i)}
                    className="group text-left"
                  >
                    <span className="relative block h-0.5 overflow-hidden rounded-full bg-[var(--color-rule)]">
                      {on && (
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-[var(--color-accent)]"
                          style={{ width: reduced ? "100%" : `${Math.min(100, (elapsed / duration) * 100)}%` }}
                        />
                      )}
                    </span>
                    <span
                      className={`label-mono mt-3 block text-[0.7rem] transition-colors ${
                        on ? "text-ink" : "text-[var(--color-ink-muted)] group-hover:text-ink"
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
                className="ml-2 -mt-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[var(--color-ink-muted)] hover:text-ink"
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

function TurboVisual({
  c,
  language,
  current,
  onPick,
}: {
  c: ShowcaseContent["turbo"]
  language: string
  current: number
  onPick: (i: number) => void
}) {
  const nf = new Intl.NumberFormat(language)
  return (
    <div className="rounded-[var(--radius-card)] border border-rule p-6 sm:p-8" style={{ background: "var(--color-paper)" }}>
      <div className="flex items-start justify-between gap-4">
        <Dots
          count={c.charts.length + 1}
          current={current}
          onPick={onPick}
          labels={[...c.charts.map((ch) => ch.title), c.closing.title]}
        />
        <span className="label-mono rounded border border-rule-2 px-2 py-0.5 text-[0.65rem] text-[var(--color-ink-muted)]">
          {c.badge}
        </span>
      </div>
      {/* Charts share one grid cell and cross-fade. */}
      <div className="mt-4 grid">
        {c.charts.map((chart, i) => (
          <div
            key={chart.title}
            className="col-start-1 row-start-1 transition-opacity duration-700"
            style={{ opacity: i === current ? 1 : 0 }}
            aria-hidden={i !== current}
          >
            <ChartView chart={chart} nf={nf} />
          </div>
        ))}
        {/* Closing card: Turbo is a correction of one assumption, not the final word. */}
        <div
          className="col-start-1 row-start-1 flex flex-col justify-center transition-opacity duration-700"
          style={{ opacity: current === c.charts.length ? 1 : 0 }}
          aria-hidden={current !== c.charts.length}
        >
          <p className="font-display text-2xl font-semibold text-ink">{c.closing.title}</p>
          {c.closing.text.map((t) => (
            <p key={t} className="mt-4 leading-relaxed text-[var(--color-ink-muted)]">
              {t}
            </p>
          ))}
        </div>
      </div>
      <a
        href={BENCH_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-block text-xs text-[var(--color-ink-muted)] underline decoration-[var(--color-rule-2)] underline-offset-4 hover:text-ink"
      >
        {c.method}
      </a>
    </div>
  )
}

function ChartView({ chart, nf }: { chart: Chart; nf: Intl.NumberFormat }) {
  const max = Math.max(...chart.groups.flatMap((g) => g.bars.map((b) => b.value)))
  return (
    <figure>
      <figcaption className="text-lg font-medium text-ink">{chart.title}</figcaption>
      <dl className="mt-5 space-y-6 [font-variant-numeric:tabular-nums]">
        {chart.groups.map((g) => {
          const values = g.bars.map((b) => b.value)
          const ratio = Math.max(...values) / Math.min(...values)
          const times = new Intl.NumberFormat(nf.resolvedOptions().locale, {
            maximumFractionDigits: ratio < 10 ? 1 : 0,
          }).format(ratio < 10 ? ratio : Math.round(ratio))
          return (
            <div key={g.name}>
              <dt className="flex items-baseline justify-between text-sm text-[var(--color-ink-2)]">
                <span>{g.name}</span>
                <span className="font-display text-2xl font-semibold text-[var(--color-accent)]">{times}×</span>
              </dt>
              <dd className="mt-3 space-y-2">
                {g.bars.map((bar) => (
                  <Bar key={bar.label} bar={bar} max={max} unit={chart.unit} nf={nf} />
                ))}
              </dd>
            </div>
          )
        })}
      </dl>
      <p className="mt-6 text-xs text-[var(--color-ink-muted)]">{chart.note}</p>
    </figure>
  )
}

function Bar({
  bar,
  max,
  unit,
  nf,
}: {
  bar: Chart["groups"][number]["bars"][number]
  max: number
  unit: string
  nf: Intl.NumberFormat
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="w-28 shrink-0 text-[var(--color-ink-muted)]">{bar.label}</span>
      <span className="relative h-3 flex-1 rounded-full bg-[var(--color-paper-2)]">
        <span
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            width: `max(6px, ${(bar.value / max) * 100}%)`,
            background: bar.turbo ? "var(--color-accent)" : "var(--color-ink-muted)",
            opacity: bar.turbo ? 1 : 0.5,
          }}
        />
      </span>
      <span className={`w-32 shrink-0 text-right ${bar.turbo ? "font-medium text-[var(--color-accent)]" : ""}`}>
        {nf.format(bar.value)} {unit}
      </span>
    </div>
  )
}

function Dots({
  count,
  current,
  onPick,
  labels,
}: {
  count: number
  current: number
  onPick: (i: number) => void
  labels: string[]
}) {
  return (
    <span className="flex gap-1">
      {Array.from({ length: count }, (_, i) => (
        <button key={i} onClick={() => onPick(i)} aria-label={labels[i]} aria-current={i === current} className="p-1">
          <span
            className="block h-1.5 rounded-full transition-all"
            style={{
              width: i === current ? "1rem" : "0.375rem",
              background: i === current ? "var(--color-accent)" : "var(--color-rule-2)",
            }}
          />
        </button>
      ))}
    </span>
  )
}

function AiVisual({ c }: { c: ShowcaseContent["ai"] }) {
  return (
    <div className="space-y-4 rounded-[var(--radius-card)] border border-rule p-6 sm:p-8" style={{ background: "var(--color-paper)" }}>
      {/* The user's message, with the attached PDF */}
      <div className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-[var(--color-paper-2)] px-4 py-3 text-sm text-ink">
        <span className="mb-2 flex w-fit items-center gap-2 rounded-md bg-[var(--color-paper-2)] px-2.5 py-1.5 text-xs text-[var(--color-ink-muted)]">
          <FileText className="h-4 w-4" aria-hidden="true" />
          {c.file}
        </span>
        {c.prompt}
      </div>
      {/* The assistant's proposal: fields filled in, waiting for approval */}
      <div className="max-w-[90%] rounded-xl rounded-bl-sm border border-rule px-4 py-3 text-sm">
        <p className="text-ink">{c.reply}</p>
        <dl className="mt-3 space-y-2">
          {c.fields.map((f, i) => (
            <div key={f} className="flex items-center gap-3">
              <dt className="w-28 shrink-0 text-xs text-[var(--color-ink-muted)]">{f}</dt>
              <dd className="h-2 rounded-full bg-[var(--color-rule)]" style={{ width: `${[70, 45, 85, 55][i] ?? 60}%` }} />
            </div>
          ))}
        </dl>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-[var(--color-accent)] px-3 py-1.5 text-xs font-medium text-[var(--color-accent-ink)]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          {c.approve}
        </span>
      </div>
    </div>
  )
}

function ReportsVisual({ c }: { c: ShowcaseContent["reports"] }) {
  return (
    <div className="grid items-center gap-8 sm:grid-cols-2">
      {/* Two pages of the sample report, fanned */}
      <div className="relative mx-auto aspect-[1240/1754] w-[62%] sm:w-[80%]">
        {c.pages.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt={i === 0 ? c.alt : ""}
            width={1240}
            height={1754}
            sizes="(min-width: 1024px) 260px, 50vw"
            className="absolute inset-0 h-full w-full rounded-md border border-rule object-cover shadow-lg"
            style={{
              transform: i === 0 ? "rotate(-4deg) translateX(-8%)" : "rotate(3deg) translateX(10%) translateY(4%)",
              zIndex: i === 0 ? 1 : 0,
            }}
          />
        ))}
      </div>
      <ul className="space-y-3">
        {c.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--color-ink-2)]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            {pt}
          </li>
        ))}
      </ul>
    </div>
  )
}

function DesignVisual({
  shots,
  current: shot,
  onPick,
}: {
  shots: ShowcaseContent["design"]["shots"]
  current: number
  onPick: (i: number) => void
}) {
  return (
    <figure>
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-rule bg-[var(--color-paper-2)] shadow-lg">
        <div className="flex gap-1.5 border-b border-rule px-3 py-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-rule-2)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-rule-2)]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-rule-2)]" />
        </div>
        {/* One fixed frame; screenshots of other proportions are cropped from the top. */}
        <div className="relative aspect-[16/10]">
          {shots.map((s, i) => (
            <Image
              key={s.src}
              src={`/images/dspace-iplweb/${s.src}.webp`}
              alt={s.caption}
              fill
              sizes="(min-width: 1024px) 700px, 100vw"
              className="object-cover object-top transition-opacity duration-700"
              style={{ opacity: i === shot ? 1 : 0 }}
              aria-hidden={i !== shot}
            />
          ))}
        </div>
      </div>
      <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-[var(--color-ink-muted)]">
        <span>{shots[shot].caption}</span>
        <Dots count={shots.length} current={shot} onPick={onPick} labels={shots.map((x) => x.caption)} />
      </figcaption>
    </figure>
  )
}
