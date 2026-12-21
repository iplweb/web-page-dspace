"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Check, FileText, Pause, Play, ShieldCheck } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { showcaseContent, type ShowcaseContent } from "@/components/showcase-content"
import { AUTOSTART_KEY } from "@/lib/scholar/autostart"

// One clock drives the banner: `elapsed` ms on the active slide. It moves the
// progress bar, picks the screenshot inside the slide, and moves on to
// the next slide at the end. A slide lasts the sum of its items' times,
// so every one of them is seen.
const SHOT_SECONDS = 3.5
const AI_SECONDS = 12
const TICK_MS = 100

type Key = "test" | "ai" | "design" | "reports"

export function ShowcaseBanner() {
  const { language, href } = useLanguage()
  const c = showcaseContent[language] ?? showcaseContent.en
  const test = language === "pl" ? c.test : undefined
  const KEYS: Key[] = test ? ["test", "ai", "reports", "design"] : ["ai", "reports", "design"]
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
    test: [AI_SECONDS],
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
  }, [elapsed, duration, active, KEYS.length])

  const ctaHref: Record<Key, string> = {
    test: "/google-scholar",
    ai: href("/pobierz") + "#dspace-iplweb",
    design: href("/pobierz") + "#dspace-iplweb",
    reports: "#reports",
  }

  return (
    <section className="pb-4" aria-roledescription="carousel" aria-label={c.region}>
      <div className="container mx-auto px-4">
        <div
          className="relative overflow-hidden rounded-[var(--radius-card)] text-[var(--color-graphite-ink)]"
          style={{ background: "var(--color-graphite)" }}
        >
          {/* All slides share one grid cell, so the banner keeps the tallest height. */}
          <div className="grid">
            {KEYS.map((key, i) => {
              const s = key === "test" ? test! : c[key]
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
                    <p className="label-mono text-[var(--color-accent-on-dark)]">{s.label}</p>
                    {/* Not a heading: the banner comes before the page's h1, and
                        each slide has its own section with an h2 further down. */}
                    <p
                      className="mt-4 font-semibold text-balance text-white"
                      style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}
                    >
                      {s.title}
                    </p>
                    <p className="mt-5 max-w-[52ch] leading-relaxed text-[var(--color-graphite-muted)]">{s.text}</p>
                    <Link href={ctaHref[key]} className="btn-cobalt mt-8 px-5 py-2.5 text-sm">
                      {s.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <div className="lg:col-span-7">
                    {key === "test" && test && <TestVisual c={test} onFocus={() => setStopped(true)} />}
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
                    <span className="relative block h-0.5 overflow-hidden rounded-full bg-white/15">
                      {on && (
                        <span
                          className="absolute inset-y-0 left-0 rounded-full bg-[var(--color-accent-on-dark)]"
                          style={{ width: reduced ? "100%" : `${Math.min(100, (elapsed / duration) * 100)}%` }}
                        />
                      )}
                    </span>
                    <span
                      className={`label-mono mt-3 block text-[0.7rem] transition-colors ${
                        on ? "text-white" : "text-[var(--color-graphite-muted)] group-hover:text-white"
                      }`}
                    >
                      {key === "test" ? test!.label : c[key].label}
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
              background: i === current ? "var(--color-accent-on-dark)" : "rgb(255 255 255 / 0.25)",
            }}
          />
        </button>
      ))}
    </span>
  )
}

// The repository test right in the banner: the address goes to /google-scholar,
// which starts the test at once. Typing stops the rotation.
function TestVisual({ c, onFocus }: { c: NonNullable<ShowcaseContent["test"]>; onFocus: () => void }) {
  const router = useRouter()
  const [url, setUrl] = useState("")
  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const value = url.trim()
    // Lets /google-scholar start the test at once (only for our own form).
    if (value) window.sessionStorage.setItem(AUTOSTART_KEY, value)
    router.push(value ? `/google-scholar?url=${encodeURIComponent(value)}` : "/google-scholar")
  }
  return (
    <form
      onSubmit={submit}
      className="rounded-[var(--radius-card)] border border-white/10 p-6 sm:p-8"
      style={{ background: "var(--color-graphite-deep)" }}
    >
      <label htmlFor="showcase-repo-url" className="flex items-center gap-2 text-sm font-medium text-white">
        <ShieldCheck className="h-4 w-4 text-[var(--color-accent-on-dark)]" aria-hidden="true" />
        {c.formLabel}
      </label>
      <div className="mt-3 flex flex-col gap-3 sm:flex-row">
        <input
          id="showcase-repo-url"
          type="text"
          inputMode="url"
          autoComplete="url"
          placeholder={c.placeholder}
          value={url}
          onFocus={onFocus}
          onChange={(event) => setUrl(event.target.value)}
          className="min-w-0 flex-1 rounded-md border border-white/15 bg-white/5 px-3 py-2.5 text-white placeholder:text-[var(--color-graphite-muted)]"
        />
        <button type="submit" className="btn-cobalt px-5 py-2.5 text-sm">
          {c.button}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <ul className="mt-6 space-y-3">
        {c.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--color-graphite-ink)]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-on-dark)]" aria-hidden="true" />
            {pt}
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-[var(--color-graphite-muted)]">{c.note}</p>
    </form>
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
            className="absolute inset-0 h-full w-full rounded-md border border-white/10 object-cover shadow-2xl"
            style={{
              transform: i === 0 ? "rotate(-4deg) translateX(-8%)" : "rotate(3deg) translateX(10%) translateY(4%)",
              zIndex: i === 0 ? 1 : 0,
            }}
          />
        ))}
      </div>
      <ul className="space-y-3">
        {c.points.map((pt) => (
          <li key={pt} className="flex items-start gap-2.5 text-sm text-[var(--color-graphite-ink)]">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent-on-dark)]" aria-hidden="true" />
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
      <div className="overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/5 shadow-2xl">
        <div className="flex gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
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
      <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-[var(--color-graphite-muted)]">
        <span>{shots[shot].caption}</span>
        <Dots count={shots.length} current={shot} onPick={onPick} labels={shots.map((x) => x.caption)} />
      </figcaption>
    </figure>
  )
}
