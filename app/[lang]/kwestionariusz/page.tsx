"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"
import { QUESTIONNAIRE, type QuestionnaireContent } from "./content"
import { SECTIONS, isAsked, type Answers, type Field } from "./schema"
import { absoluteUrl } from "@/lib/i18n"

const EMAIL = "m+dspace@iplweb.pl"
const STORAGE_KEY = "dspace-questionnaire"

function answerText(field: Field, value: Answers[string] | undefined, t: QuestionnaireContent) {
  if (!value || (Array.isArray(value) && value.length === 0)) return ""
  if (field.kind === "radio") return t.options[value as string] ?? String(value)
  if (field.kind === "checkbox") return (value as string[]).map((id) => t.options[id] ?? id).join(", ")
  return String(value).trim()
}

function summary(answers: Answers, t: QuestionnaireContent, language: string) {
  const lines = [t.heading, new Date().toISOString().slice(0, 10), ""]
  for (const section of SECTIONS) {
    const answered = section.fields
      .filter((field) => isAsked(field, answers))
      .map((field) => [t.fields[field.id], answerText(field, answers[field.id], t)] as const)
      .filter(([, text]) => text)
    if (answered.length === 0) continue
    lines.push(`## ${t.sections[section.id]}`)
    for (const [label, text] of answered) lines.push(text.includes("\n") ? `${label}:\n${text}` : `${label}: ${text}`)
    lines.push("")
  }
  lines.push(absoluteUrl(language, "/kwestionariusz"))
  return lines.join("\n")
}

// A draft holds personal data and may sit on a shared library computer: keep it
// for a limited time only.
const DRAFT_DAYS = 30

function readStored(): Answers {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const stored = JSON.parse(raw) as { savedAt?: number; answers?: Answers }
    if (!stored.savedAt || !stored.answers || Date.now() - stored.savedAt > DRAFT_DAYS * 86_400_000) {
      localStorage.removeItem(STORAGE_KEY)
      return {}
    }
    return stored.answers
  } catch (error) {
    // A broken or foreign value in storage: start with an empty form.
    console.error("Could not read saved questionnaire answers:", error)
    return {}
  }
}

const inputClass =
  "mt-2 w-full rounded-[var(--radius-btn)] border border-ink-muted bg-paper px-3 py-2.5 text-ink transition-colors focus:border-cobalt"

export default function KwestionariuszPage() {
  const { language: siteLanguage } = useLanguage()
  const language = siteLanguage in QUESTIONNAIRE ? siteLanguage : "en"
  const t = QUESTIONNAIRE[language]

  const [answers, setAnswers] = useState<Answers>({})
  const [loaded, setLoaded] = useState(false)
  const [status, setStatus] = useState<"" | "copied" | "copyFailed">("")
  const [confirmClear, setConfirmClear] = useState(false)

  useEffect(() => {
    setAnswers(readStored())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      if (Object.keys(answers).length === 0) localStorage.removeItem(STORAGE_KEY)
      else localStorage.setItem(STORAGE_KEY, JSON.stringify({ savedAt: Date.now(), answers }))
    } catch (error) {
      // Storage full or blocked: the form still works, the draft is just not kept.
      console.error("Could not save questionnaire answers:", error)
    }
  }, [answers, loaded])

  const set = (id: string, value: Answers[string]) => {
    setAnswers((current) => ({ ...current, [id]: value }))
    setStatus("")
    setConfirmClear(false)
  }

  const toggle = (id: string, option: string) => {
    const current = (answers[id] as string[] | undefined) ?? []
    set(id, current.includes(option) ? current.filter((o) => o !== option) : [...current, option])
  }

  const text = summary(answers, t, language)
  const subject = `${t.subject}${answers.name ? `: ${answers.name}` : ""}`

  const send = (event: React.FormEvent) => {
    event.preventDefault()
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
    if (!confirmClear) {
      setConfirmClear(true)
      return
    }
    setAnswers({})
    setConfirmClear(false)
    setStatus("")
  }

  const renderField = (field: Field) => {
    if (!isAsked(field, answers)) return null
    const label = t.fields[field.id]
    if (field.kind === "radio" || field.kind === "checkbox") {
      const selected = answers[field.id]
      return (
        <fieldset key={field.id} className="py-4">
          <legend className="font-medium text-ink">{label}</legend>
          <div className="mt-3 grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {field.options.map((option) => (
              <label key={option} className="flex min-h-11 cursor-pointer items-center gap-3 text-ink-2">
                <input
                  type={field.kind}
                  name={field.id}
                  checked={field.kind === "radio" ? selected === option : ((selected as string[] | undefined) ?? []).includes(option)}
                  onChange={() => (field.kind === "radio" ? set(field.id, option) : toggle(field.id, option))}
                  className="h-4 w-4 shrink-0 accent-cobalt"
                />
                {t.options[option]}
              </label>
            ))}
          </div>
        </fieldset>
      )
    }
    const common = {
      id: `q-${field.id}`,
      name: field.id,
      value: (answers[field.id] as string | undefined) ?? "",
      required: field.required,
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
        {field.kind === "textarea" ? (
          <textarea {...common} rows={5} />
        ) : (
          <input {...common} type={field.kind} autoComplete={field.id === "email" ? "email" : field.id === "person" ? "name" : field.id === "phone" ? "tel" : "off"} />
        )}
      </div>
    )
  }

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto max-w-3xl px-4">
          <header>
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.lead}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.privacy}</p>
          </header>

          <form onSubmit={send} className="mt-10">
            {SECTIONS.map((section, index) => (
              <section key={section.id} className="border-t border-rule pt-8 pb-4">
                <h2 className="flex items-baseline gap-3 text-xl font-semibold text-ink">
                  <span className="label-mono text-cobalt">{String(index + 1).padStart(2, "0")}</span>
                  {t.sections[section.id]}
                </h2>
                <div className="divide-y divide-rule">{section.fields.map(renderField)}</div>
              </section>
            ))}

            <div className="sticky bottom-0 -mx-4 mt-6 border-t border-rule bg-paper px-4 py-4">
              <div className="flex flex-wrap gap-3">
                <button type="submit" className="btn-cobalt px-4 py-3 text-sm">
                  {t.send}
                </button>
                <button type="button" onClick={copy} className="btn-hairline px-4 py-3 text-sm">
                  {t.copy}
                </button>
                <button type="button" onClick={download} className="btn-hairline px-4 py-3 text-sm">
                  {t.download}
                </button>
                <button type="button" onClick={clear} className="px-2 py-3 text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline">
                  {confirmClear ? t.clearAgain : t.clear}
                </button>
              </div>
              <p role="status" className="mt-2 text-sm text-ink-muted">
                {status ? t[status] : loaded && Object.keys(answers).length > 0 ? t.saved : ""}
              </p>
            </div>
            <section aria-labelledby="rodo" className="mt-8 rounded-card border border-rule bg-paper-2 p-5 text-sm leading-relaxed text-ink-2">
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
          </form>
        </div>
      </main>
      <Footer />
    </>
  )
}
