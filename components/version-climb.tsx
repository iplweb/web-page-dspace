"use client"

import { useEffect, useRef, useState } from "react"

// The version upgrade as a climb: the number counts up from DSpace 3 to 10
// while the versions on the track light up left to right. Runs once, when the
// figure comes into view; with reduced motion it shows 10 at once.
const VERSIONS = [3, 4, 5, 6, 7, 8, 9, 10]
const STEP_MS = 320

export function VersionClimb() {
  const ref = useRef<HTMLDivElement>(null)
  const [i, setI] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setI(VERSIONS.length - 1)
      return
    }
    let timer: number | undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        timer = window.setInterval(() => {
          setI((n) => {
            if (n >= VERSIONS.length - 1) {
              window.clearInterval(timer)
              return n
            }
            return n + 1
          })
        }, STEP_MS)
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [])

  const last = VERSIONS.length - 1
  const done = i === last

  return (
    <div ref={ref} className="[font-variant-numeric:tabular-nums]">
      <div className="flex items-baseline gap-3" aria-label="DSpace 3 → DSpace 10">
        <span className="label-mono text-ink-muted">DSpace</span>
        <span
          className={`font-display font-semibold leading-none transition-colors duration-300 ${done ? "text-cobalt" : "text-ink"}`}
          style={{ fontSize: "clamp(4.5rem, 6vw, 6.5rem)" }}
          aria-hidden="true"
        >
          {VERSIONS[i]}
        </span>
      </div>
      {/* The track: one dot per major version, lit up to the current one. */}
      <div className="relative mt-6" aria-hidden="true">
        <div className="absolute left-0 right-0 top-[5px] h-0.5 rounded-full bg-rule" />
        <div
          className="absolute left-0 top-[5px] h-0.5 rounded-full bg-cobalt transition-[width] ease-out"
          style={{ width: `${(i / last) * 100}%`, transitionDuration: `${STEP_MS}ms` }}
        />
        <ol className="relative flex justify-between">
          {VERSIONS.map((v, n) => (
            <li key={v} className="flex flex-col items-center gap-2">
              <span
                className={`h-3 w-3 rounded-full border-2 transition-colors duration-300 ${
                  n <= i ? "border-cobalt bg-cobalt" : "border-rule-2 bg-[var(--color-paper)]"
                }`}
              />
              <span className={`text-xs transition-colors duration-300 ${n === i ? "font-semibold text-cobalt" : "text-ink-muted"}`}>
                {v}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
