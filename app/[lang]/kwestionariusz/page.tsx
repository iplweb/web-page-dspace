"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"
import { trackEvent, trackOnce } from "@/components/site-events"
import { QUESTIONNAIRE, type QuestionnaireContent } from "./content"
import {
  EXCLUSIVE_OPTIONS,
  RIVAL_OPTIONS,
  INSTITUTION_TYPES,
  STEPS,
  isAsked,
  noticeKey,
  visibleOptions,
  withInstitutionType,
  type Answers,
  type Field,
  type Step,
} from "./schema"
import { absoluteUrl, localePath } from "@/lib/i18n"
import { calculatorHref } from "./calculator-link"

const EMAIL = "m+dspace@iplweb.pl"
const STORAGE_KEY = "dspace-questionnaire"
const LAST = STEPS.length - 1
const YEAR = new Date().getFullYear()

function optionLabel(t: QuestionnaireContent, id: string) {
  // Options added after the translations fall back to Polish until they are translated.
  return (t.options[id] ?? QUESTIONNAIRE.pl.options[id] ?? id).replace("{year}", String(YEAR)).replace("{next}", String(YEAR + 1))
}

// The help under a field; it may depend on the institution type.
function hintText(t: QuestionnaireContent, field: Field, answers: Answers) {
  const hint = t.hints[field.id]
  if (!hint || typeof hint === "string") return hint ?? ""
  return hint[String(answers.instType ?? "")] ?? hint.default ?? ""
}

// Answers no longer offered (an option hidden for the institution type, or
// dropped from an older version of the form) are left out.
function answerText(field: Field, answers: Answers, t: QuestionnaireContent) {
  const value = answers[field.id]
  if (!value || (Array.isArray(value) && value.length === 0)) return ""
  if (field.kind === "radio" || field.kind === "checkbox") {
    const shown = visibleOptions(field, answers)
    const chosen = (Array.isArray(value) ? value : [value]).filter((id) => shown.includes(id))
    return chosen.map((id) => optionLabel(t, id)).join(", ")
  }
  return String(value).trim()
}

function answered(step: Step, answers: Answers, t: QuestionnaireContent) {
  return step.fields
    .filter((field) => isAsked(field, answers))
    .map((field) => [t.fields[field.id], answerText(field, answers, t)] as const)
    .filter(([, text]) => text)
}

// The e-mail: contact first, then the steps in order, notes last.
function summary(answers: Answers, t: QuestionnaireContent, language: string) {
  const lines = [t.heading, new Date().toISOString().slice(0, 10), ""]
  const push = (title: string, rows: (readonly [string, string])[]) => {
    if (rows.length === 0) return
    lines.push(`## ${title}`)
    for (const [label, text] of rows) lines.push(text.includes("\n") ? `${label}:\n${text}` : `${label}: ${text}`)
    lines.push("")
  }
  const contact = STEPS[LAST]
  const rows = answered(contact, answers, t)
  const notesLabel = t.fields.notes
  push(t.steps[contact.id], [...answered(STEPS[0], answers, t), ...rows.filter(([label]) => label !== notesLabel)])
  for (const step of STEPS.slice(1, LAST)) push(t.steps[step.id], answered(step, answers, t))
  push(
    notesLabel,
    rows.filter(([label]) => label === notesLabel),
  )
  lines.push(absoluteUrl(language, "/kwestionariusz"))
  return lines.join("\n")
}

// A draft holds personal data and may sit on a shared library computer: keep it
// for a limited time only.
const DRAFT_DAYS = 30

type Stored = { answers: Answers; step: number }

function readStored(): Stored {
  const empty = { answers: {}, step: 0 }
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return empty
    const stored = JSON.parse(raw) as {
      savedAt?: number
      answers?: Answers
      step?: number
    }
    if (!stored.savedAt || !stored.answers || Date.now() - stored.savedAt > DRAFT_DAYS * 86_400_000) {
      localStorage.removeItem(STORAGE_KEY)
      return empty
    }
    const step = Number.isInteger(stored.step) ? Math.min(Math.max(stored.step as number, 0), LAST) : 0
    // Without an institution type the later steps make no sense.
    return {
      answers: stored.answers,
      step: stored.answers.instType ? step : 0,
    }
  } catch (error) {
    // A broken or foreign value in storage: start with an empty form.
    console.error("Could not read saved questionnaire answers:", error)
    return empty
  }
}

const inputClass =
  "mt-2 w-full rounded-[var(--radius-btn)] border border-ink-muted bg-paper px-3 py-2.5 text-ink transition-colors focus:border-cobalt"

export default function KwestionariuszPage() {
  const { language: siteLanguage } = useLanguage()
  const language = siteLanguage in QUESTIONNAIRE ? siteLanguage : "en"
  const t = QUESTIONNAIRE[language]

  const [answers, setAnswers] = useState<Answers>({})
  const [step, setStep] = useState(0)
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState<"" | "copied" | "copyFailed">("")
  const [confirmClear, setConfirmClear] = useState(false)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const progressRef = useRef<HTMLElement>(null)
  // Set when the visitor moves between steps, so focus follows; not on load.
  const moved = useRef(false)

  useEffect(() => {
    const stored = readStored()
    setAnswers(stored.answers)
    setStep(stored.step)
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      if (Object.keys(answers).length === 0) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), answers, step }))
    } catch (error) {
      // Storage full or blocked: the form still works, the draft is just not kept.
      console.error("Could not save questionnaire answers:", error)
    }
  }, [answers, step, loaded])

  useEffect(() => {
    if (!moved.current) return
    moved.current = false
    // A visible scroll up, so the visitor sees the step change.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    // Up to the step list, not to the page title: the step list then sits just
    // under the fixed site header (its scroll-margin).
    progressRef.current?.scrollIntoView({ block: "start", behavior: reduced ? "auto" : "smooth" })
    headingRef.current?.focus({ preventScroll: true })
  }, [step])

  // Direction of the last move, for the slide-in of the new step.
  const [forward, setForward] = useState(true)

  const goTo = (index: number) => {
    // Only the number of the step reached, never the answers.
    if (index > step) trackOnce("Kwestionariusz: krok", { krok: index + 1 })
    moved.current = true
    setForward(index >= step)
    setStep(Math.min(Math.max(index, 0), LAST))
    setStatus("")
    setConfirmClear(false)
  }

  const set = (id: string, value: Answers[string]) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setStatus("")
    setConfirmClear(false)
  }

  // "I don't know" excludes the other answers of a checkbox list, and back.
  const toggle = (id: string, option: string) => {
    const current = (answers[id] as string[] | undefined) ?? []
    if (current.includes(option))
      set(
        id,
        current.filter((o) => o !== option),
      )
    else if (EXCLUSIVE_OPTIONS.includes(option)) set(id, [option])
    else {
      const rivals = RIVAL_OPTIONS.find((group) => group.includes(option)) ?? []
      set(id, [...current.filter((o) => !EXCLUSIVE_OPTIONS.includes(o) && (o === option || !rivals.includes(o))), option])
    }
  }

  const pickType = (type: string) => {
    setAnswers((current) => withInstitutionType(current, type))
    goTo(1)
  }

  const text = summary(answers, t, language)
  const subject = `${t.subject}${answers.name ? `: ${answers.name}` : ""}`

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    // Enter in a text field on an earlier step moves on instead of sending.
    if (step < LAST) {
      goTo(step + 1)
      return
    }
    trackEvent("Kwestionariusz: e-mail")
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus("copied")
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setStatus("copyFailed")
    }
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "kwestionariusz-dspace.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  const clear = () => {
    setAnswers({})
    setConfirmClear(false)
    setStatus("")
    goTo(0)
  }

  const renderHelp = (field: Field) => {
    const hint = hintText(t, field, answers)
    if (!hint && !field.link) return null
    return (
      <p id={`h-${field.id}`} className="mt-1 text-sm leading-relaxed text-ink-muted">
        {hint}
        {field.link && (
          <>
            {hint && " "}
            <a href={localePath(language, field.link)} target="_blank" rel="noopener" className="link-quiet">
              {t.links[field.id] ?? QUESTIONNAIRE.pl.links[field.id]}
            </a>
          </>
        )}
      </p>
    )
  }

  // Beside the budget question: the pricing calculator, opened in a new tab with the scope the
  // answers so far describe. On a wide screen it stands to the right of the form column.
  const calculatorCard = (
    <aside className="mb-4 flex flex-wrap items-center gap-3 rounded-card border border-rule-2 bg-card p-4 xl:absolute xl:top-4 xl:left-full xl:mb-0 xl:ml-10 xl:w-72 xl:flex-col xl:items-start">
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-ink">{t.calcTitle ?? QUESTIONNAIRE.pl.calcTitle}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-muted">{t.calcText ?? QUESTIONNAIRE.pl.calcText}</p>
      </div>
      <a href={calculatorHref(answers, language)} target="_blank" rel="noopener" className="btn-cobalt px-4 py-3 text-sm">
        {t.calcButton ?? QUESTIONNAIRE.pl.calcButton} ↗
      </a>
    </aside>
  )

  const renderField = (field: Field) => {
    if (!isAsked(field, answers)) return null
    const label = t.fields[field.id]
    const help = renderHelp(field)
    const describedBy = help ? `h-${field.id}` : undefined
    if (field.kind === "radio" || field.kind === "checkbox") {
      const selected = answers[field.id]
      const notice = noticeKey(field, answers)
      return (
        // The padding sits on a wrapper: inside a fieldset it would open a gap under the legend.
        <div key={field.id} className="relative py-4">
          {field.calculator && calculatorCard}
          <fieldset aria-describedby={describedBy}>
            <legend className="font-medium text-ink">{label}</legend>
            {help}
            <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
              {visibleOptions(field, answers).map((option) => (
                <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 text-ink-2">
                  <input
                    type={field.kind}
                    name={field.id}
                    checked={field.kind === "radio" ? selected === option : ((selected as string[] | undefined) ?? []).includes(option)}
                    onChange={() => (field.kind === "radio" ? set(field.id, option) : toggle(field.id, option))}
                    className="h-4 w-4 shrink-0 accent-cobalt"
                  />
                  {optionLabel(t, option)}
                </label>
              ))}
            </div>
          </fieldset>
          {notice && (
            <p role="status" className="mt-3 rounded-[var(--radius-btn)] border-l-4 border-cobalt bg-paper-2 px-3 py-2 text-sm text-ink">
              {t.notices[notice]}
            </p>
          )}
        </div>
      )
    }
    const common = {
      id: `q-${field.id}`,
      name: field.id,
      value: (answers[field.id] as string | undefined) ?? "",
      required: field.required,
      "aria-describedby": describedBy,
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => set(field.id, event.target.value),
      className: inputClass,
    }
    return (
      <div key={field.id} className="py-4">
        <label htmlFor={common.id} className="font-medium text-ink">
          {label}
          {field.required && (
            <span className="ml-1 text-cobalt" aria-hidden>
              *
            </span>
          )}
          {field.required && <span className="sr-only"> ({t.required})</span>}
        </label>
        {help}
        {field.kind === "textarea" ? (
          <textarea {...common} rows={field.id === "notes" ? 4 : 3} />
        ) : (
          <input
            {...common}
            type={field.kind}
            autoComplete={
              field.id === "email"
                ? "email"
                : field.id === "person"
                  ? "name"
                  : field.id === "phone"
                    ? "tel"
                    : field.id === "name"
                      ? "organization"
                      : "off"
            }
          />
        )}
      </div>
    )
  }

  const current = STEPS[step]
  const chosenType = String(answers.instType ?? "")

  const progress = (
    <nav ref={progressRef} aria-label={t.progress} className="mt-8 scroll-mt-24">
      <p className="text-sm font-medium text-ink-2">{t.stepOf.replace("{n}", String(step + 1)).replace("{total}", String(STEPS.length))}</p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-paper-2" aria-hidden>
        <div className="h-full bg-cobalt transition-[width] duration-300" style={{ width: `${((step + 1) / STEPS.length) * 100}%` }} />
      </div>
      <ol className="mt-3 flex flex-wrap gap-x-2 gap-y-1 sm:gap-x-4">
        {STEPS.map((s, index) => {
          const isCurrent = index === step
          const reachable = index === 0 || Boolean(chosenType)
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => goTo(index)}
                disabled={!reachable}
                aria-current={isCurrent ? "step" : undefined}
                className={`flex min-h-11 items-center gap-2 text-sm disabled:cursor-not-allowed disabled:opacity-60 ${
                  isCurrent ? "font-semibold text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                <span
                  aria-hidden
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs ${
                    isCurrent ? "border-cobalt bg-cobalt text-cobalt-ink" : index < step ? "border-cobalt text-cobalt" : "border-rule-2"
                  }`}
                >
                  {index + 1}
                </span>
                {/* On a phone only the current step's name is shown. */}
                <span className={isCurrent ? "" : "sr-only sm:not-sr-only"}>{t.steps[s.id]}</span>
              </button>
            </li>
          )
        })}
      </ol>
    </nav>
  )

  const tiles = (
    <fieldset className="mt-2">
      <legend className="font-medium text-ink">{t.fields.instType}</legend>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INSTITUTION_TYPES.map((type) => {
          const selected = chosenType === type
          return (
            <button
              key={type}
              type="button"
              aria-pressed={selected}
              onClick={() => pickType(type)}
              className={`flex min-h-32 flex-col items-start justify-start rounded-card border bg-card px-5 py-5 text-left transition-colors hover:border-cobalt ${
                selected ? "border-cobalt ring-2 ring-cobalt" : "border-rule-2"
              }`}
            >
              <span className="text-lg font-semibold text-ink">{t.options[type]}</span>
              <span className="mt-1.5 text-sm leading-relaxed text-ink-muted">{t.tileNotes[type]}</span>
            </button>
          )
        })}
      </div>
    </fieldset>
  )

  const summaryBlock = (
    <section aria-labelledby="podsumowanie" className="mt-8 rounded-card border border-rule bg-paper-2 p-5">
      <h3 id="podsumowanie" className="text-lg font-semibold text-ink">
        {t.summaryTitle}
      </h3>
      <p className="mt-1 text-sm text-ink-muted">{t.summaryLead}</p>
      {STEPS.slice(0, LAST).map((s, index) => {
        const rows = answered(s, answers, t)
        return (
          <div key={s.id} className="mt-4 border-t border-rule pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <h4 className="font-medium text-ink">{t.steps[s.id]}</h4>
              <button type="button" onClick={() => goTo(index)} className="link-quiet min-h-11 text-sm">
                {t.edit}
                <span className="sr-only">: {t.steps[s.id]}</span>
              </button>
            </div>
            {rows.length === 0 ? (
              <p className="text-sm text-ink-muted">{t.summaryEmpty}</p>
            ) : (
              <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                {rows.map(([label, value]) => (
                  <div key={label} className="contents">
                    <dt className="text-ink-muted">{label}</dt>
                    <dd className="whitespace-pre-line text-ink-2">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        )
      })}
    </section>
  )

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <header>
              <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
                {t.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.lead}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.privacy}</p>
            </header>

            {progress}

            <form onSubmit={submit} className="mt-6 border-t border-rule pt-6">
              {/* Keyed by step: each new step slides in from the side it comes from. */}
              <div
                key={step}
                className={`animate-in fade-in-0 duration-500 motion-reduce:animate-none ${forward ? "slide-in-from-right-12" : "slide-in-from-left-12"}`}
              >
                <h2 ref={headingRef} tabIndex={-1} className="text-2xl font-semibold text-ink focus:outline-none focus-visible:outline-2">
                  {t.steps[current.id]}
                </h2>

                {step === 0 ? tiles : <div className="mt-2 divide-y divide-rule">{current.fields.map(renderField)}</div>}

                {step === LAST && summaryBlock}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-rule pt-5">
                {step > 0 && (
                  <button type="button" onClick={() => goTo(step - 1)} className="btn-hairline px-4 py-3 text-sm">
                    ← {t.back}
                  </button>
                )}
                {step > 0 && step < LAST && (
                  <button type="button" onClick={() => goTo(step + 1)} className="btn-cobalt px-4 py-3 text-sm">
                    {t.next} →
                  </button>
                )}
                {step === LAST && (
                  <>
                    <button type="submit" className="btn-cobalt px-4 py-3 text-sm">
                      {t.send}
                    </button>
                    <button type="button" data-event="Kwestionariusz: kopia" onClick={copy} className="btn-hairline px-4 py-3 text-sm">
                      {t.copy}
                    </button>
                    <button type="button" data-event="Kwestionariusz: pobranie" onClick={download} className="btn-hairline px-4 py-3 text-sm">
                      {t.download}
                    </button>
                  </>
                )}
                {Object.keys(answers).length > 0 && (
                  <button
                    type="button"
                    onClick={() => setConfirmClear((open) => !open)}
                    aria-expanded={confirmClear}
                    aria-controls="clear-confirm"
                    className="btn-hairline ml-auto px-4 py-3 text-sm text-ink-muted"
                  >
                    {t.clear}
                  </button>
                )}
              </div>
              {confirmClear && (
                <div
                  id="clear-confirm"
                  role="group"
                  aria-label={t.clear}
                  className="mt-3 flex flex-wrap items-center gap-3 rounded-card border border-rule bg-paper-2 px-4 py-3"
                >
                  <p className="text-sm text-ink">{t.clearConfirm ?? QUESTIONNAIRE.pl.clearConfirm}</p>
                  <div className="ml-auto flex gap-2">
                    <button type="button" autoFocus onClick={() => setConfirmClear(false)} className="btn-hairline px-4 py-2 text-sm">
                      {t.clearNo ?? QUESTIONNAIRE.pl.clearNo}
                    </button>
                    <button type="button" onClick={clear} className="btn-cobalt px-4 py-2 text-sm">
                      {t.clearYes ?? QUESTIONNAIRE.pl.clearYes}
                    </button>
                  </div>
                </div>
              )}
              <p role="status" className="mt-2 text-sm text-ink-muted">
                {status ? t[status] : loaded && Object.keys(answers).length > 0 ? t.saved : ""}
              </p>

              {step === LAST && (
                <>
                  <section
                    aria-labelledby="rodo"
                    className="mt-8 rounded-card border border-rule bg-paper-2 p-5 text-sm leading-relaxed text-ink-2"
                  >
                    <h2 id="rodo" className="font-medium text-ink">
                      {t.rodoTitle}
                    </h2>
                    {t.rodo.map((paragraph) => (
                      <p key={paragraph} className="mt-2">
                        {paragraph}
                      </p>
                    ))}
                  </section>
                  <p className="mt-4 text-sm text-ink-muted">
                    {t.mailNote}{" "}
                    <a href={`mailto:${EMAIL}`} className="link-quiet">
                      {EMAIL}
                    </a>
                    .
                  </p>
                </>
              )}
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
