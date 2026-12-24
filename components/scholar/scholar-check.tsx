"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AlertTriangle, CheckCircle2, Info, Loader2, ShieldAlert, XCircle } from "lucide-react"
import { Footer } from "@/components/footer"
import { BookingLink } from "@/components/booking-link"
import { trackEvent } from "@/components/site-events"
import type { CheckEvent, CheckMode, Status, Step, Verdict } from "@/lib/scholar/types"
import { AUTOSTART_KEY } from "@/lib/scholar/autostart"

const EMAIL = "m+dspace@iplweb.pl"

const ICON: Record<Status, { icon: typeof Info; className: string; label: string }> = {
  ok: { icon: CheckCircle2, className: "text-emerald-700", label: "W porządku" },
  warn: { icon: AlertTriangle, className: "text-amber-600", label: "Do poprawy" },
  fail: { icon: XCircle, className: "text-red-700", label: "Błąd" },
  info: { icon: Info, className: "text-cobalt", label: "Informacja" },
}

// The two tools share the report; each has its own page, texts and form.
const TEXTS: Record<CheckMode, { title: string; lead: string; note: string; label: string; placeholder: string; hint: string; other: { text: string; href: string; link: string }; report: string; page: string }> = {
  repository: {
    title: "Test repozytorium: czy Google Scholar widzi Twoje publikacje?",
    lead: "Wpisz adres repozytorium DSpace. Sprawdzimy po kolei to, z czego korzysta robot Google Scholar: robots.txt, mapę strony, znaczniki citation_* i dostęp do plików PDF na trzech przykładowych rekordach, a także bezpieczeństwo wersji DSpace. Dostaniesz raport z tym, co poprawić.",
    note: "Scholar nie pobiera danych przez OAI-PMH: czyta strony rekordów tak jak zwykły robot wyszukiwarki. Dlatego OAI-PMH w raporcie jest tylko informacją.",
    label: "Adres repozytorium",
    placeholder: "https://repozytorium.uczelnia.pl",
    hint: "Adres strony głównej repozytorium, tej, którą widzą czytelnicy.",
    other: { text: "Chcesz dokładnie przejrzeć jedną publikację?", link: "Test strony rekordu", href: "/google-scholar/rekord" },
    report: "Test repozytorium (Google Scholar)",
    page: "https://dspace.iplweb.pl/google-scholar",
  },
  record: {
    title: "Test strony rekordu: jak Google Scholar widzi tę publikację?",
    lead: "Wklej adres strony jednej publikacji w repozytorium DSpace. Przejrzymy ją w całości: wszystkie znaczniki citation_* i Dublin Core, każdy plik PDF, opis bibliograficzny (DOI, czasopismo, tom, strony, słowa kluczowe, streszczenie), robots.txt i wersję DSpace. Dostaniesz raport z tym, co poprawić w tym rekordzie.",
    note: "Przydaje się, gdy konkretna publikacja nie pojawia się w Google Scholar albo pojawia się z błędnym tytułem czy autorami.",
    label: "Adres strony rekordu",
    placeholder: "https://repozytorium.uczelnia.pl/items/…",
    hint: "Adres z paska przeglądarki, np. …/items/…, …/entities/publication/… albo …/handle/12345/678.",
    other: { text: "Chcesz sprawdzić całe repozytorium?", link: "Test repozytorium", href: "/google-scholar" },
    report: "Test strony rekordu (Google Scholar)",
    page: "https://dspace.iplweb.pl/google-scholar/rekord",
  },
}

const SEVERITY_COLOR: Record<string, string> = { critical: "#991b1b", high: "#dc2626", medium: "#d97706", low: "#a3a3a3" }
const LEVEL_CLASS: Record<Status, string> = { ok: "text-emerald-800", warn: "text-amber-700", fail: "font-medium text-red-700", info: "text-ink-2" }

const DISCLAIMER =
  "Narzędzie wyłącznie informacyjne. Test automatycznie ogląda kilka stron repozytorium i może się mylić: nie widzi wszystkich rekordów, konfiguracji serwera ani tego, co Google Scholar naprawdę zaindeksował, a wersję DSpace i podatności ocenia na podstawie numeru wersji podanego przez serwer. Wynik nie jest audytem bezpieczeństwa ani gwarancją widoczności w Google Scholar; każdą zmianę skonsultuj z administratorem repozytorium."

// An address from the report as a link target: only http(s). The report is
// built from pages of servers anyone can point the test at, so a javascript:
// or data: address must never become a link, whatever the server let through.
function safeHref(href: string | undefined) {
  if (!href) return undefined
  try {
    const { protocol } = new URL(href)
    return protocol === "http:" || protocol === "https:" ? href : undefined
  } catch (error) {
    if (error instanceof TypeError) return undefined
    throw error
  }
}

// Text with the web addresses in it turned into links that open in a new tab.
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s,;"'<>()]+[^\s,;"'<>().:])/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? (
          <a key={i} href={part} target="_blank" rel="noopener noreferrer nofollow" className="link-quiet break-all">
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  )
}

function reportText(mode: CheckMode, url: string, steps: Step[], verdict: Verdict | null) {
  const lines = [`${TEXTS[mode].report}: ${url}`, `Data: ${new Date().toLocaleString("pl-PL")}`, "", `UWAGA: ${DISCLAIMER}`, ""]
  for (const step of steps) {
    lines.push(`[${ICON[step.status].label}] ${step.title}: ${step.summary}`)
    if (step.target) lines.push(`  ${step.target.title ? `„${step.target.title}” ` : ""}${step.target.url}`)
    if (step.stamp) lines.push(`    ${step.stamp}`)
    for (const detail of step.details ?? []) lines.push(`    ${detail}`)
    for (const advice of step.advice ?? []) lines.push(`  → ${advice}`)
    for (const doc of step.docs ?? []) lines.push(`  Dokumentacja – ${doc.label}: ${doc.href}`)
    for (const link of step.links ?? []) lines.push(`  • ${link.label} (${link.note}) ${link.href}`)
    for (const line of step.listing?.lines ?? []) lines.push(`    | ${line.text}${line.note ? `   ← ${line.note}` : ""}`)
    lines.push("")
  }
  if (verdict) lines.push(`Podsumowanie: ${verdict.text}`)
  lines.push("", `Raport: ${TEXTS[mode].page}`)
  return lines.join("\n")
}

export function ScholarCheck({ mode }: { mode: CheckMode }) {
  const t = TEXTS[mode]
  const [url, setUrl] = useState("")
  const [checked, setChecked] = useState("")
  const [steps, setSteps] = useState<Step[]>([])
  const [progress, setProgress] = useState("")
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [error, setError] = useState("")
  const [running, setRunning] = useState(false)
  const [copied, setCopied] = useState(false)
  const abort = useRef<AbortController | null>(null)

  const start = (event: React.FormEvent) => {
    event.preventDefault()
    void run(url)
  }

  // /google-scholar?url=… fills in the address. The test starts at once only
  // when our own home-page form sent the visitor here: a link or frame on
  // another site must not run tests from its visitors' addresses.
  useEffect(() => {
    const given = new URLSearchParams(window.location.search).get("url")?.trim()
    if (!given) return
    setUrl(given)
    window.history.replaceState(null, "", window.location.pathname)
    const fromOurForm = window.sessionStorage.getItem(AUTOSTART_KEY) === given
    window.sessionStorage.removeItem(AUTOSTART_KEY)
    if (fromOurForm) void run(given)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on arrival
  }, [])

  const run = async (url: string) => {
    if (running) return
    abort.current?.abort()
    const controller = new AbortController()
    abort.current = controller
    setSteps([])
    setVerdict(null)
    setError("")
    setCopied(false)
    setChecked(url.trim())
    setProgress("Uruchamiam test…")
    setRunning(true)
    // Which of the two tests, never the tested address.
    trackEvent("Google Scholar: test", { rodzaj: mode })
    try {
      const response = await fetch("/api/scholar-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, mode }),
        signal: controller.signal,
      })
      if (!response.ok || !response.body) {
        const body = (await response.json().catch(() => null)) as { error?: string } | null
        setError(body?.error ?? `Serwer odpowiedział błędem (${response.status}).`)
        return
      }
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ""
      for (;;) {
        const { value, done } = await reader.read()
        if (done) break
        buffer += decoder.decode(value, { stream: true })
        const lines = buffer.split("\n")
        buffer = lines.pop() ?? ""
        for (const line of lines) {
          if (!line.trim()) continue
          const message = JSON.parse(line) as CheckEvent
          if (message.type === "progress") setProgress(message.text)
          else if (message.type === "step") setSteps((current) => [...current, message.step])
          else if (message.type === "done") setVerdict(message.verdict)
          else if (message.type === "error") setError(message.message)
        }
      }
    } catch (failure) {
      if (failure instanceof DOMException && failure.name === "AbortError") return
      console.error("Scholar check failed:", failure)
      setError("Połączenie z naszym serwerem przerwało się. Spróbuj ponownie.")
    } finally {
      setRunning(false)
      setProgress("")
    }
  }

  const copy = async () => {
    await navigator.clipboard.writeText(reportText(mode, checked, steps, verdict))
    setCopied(true)
  }

  return (
    <>
      <main lang="pl" className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
        <div className="container mx-auto max-w-3xl px-4">
          <header>
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.title}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">{t.lead}</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.note}</p>
          </header>

          <aside role="note" className="mt-8 flex gap-3 rounded-card border-2 border-amber-500 bg-amber-50 p-4 text-amber-950">
            <AlertTriangle aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold">Uwaga: to narzędzie ma charakter wyłącznie informacyjny i może się mylić.</p>
              <p className="mt-1 text-sm leading-relaxed">{DISCLAIMER}</p>
            </div>
          </aside>

          <form onSubmit={start} className="mt-10 border-t border-rule pt-8">
            <label htmlFor="repo-url" className="font-medium text-ink">
              {t.label}
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="repo-url"
                type="text"
                inputMode="url"
                autoComplete="url"
                required
                placeholder={t.placeholder}
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                className="w-full rounded-[var(--radius-btn)] border border-ink-muted bg-paper px-3 py-3 text-ink transition-colors focus:border-cobalt"
              />
              <button type="submit" disabled={running} className="btn-cobalt shrink-0 px-5 py-3 text-sm disabled:opacity-60">
                {running ? "Sprawdzam…" : "Sprawdź"}
              </button>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-ink-2">
              {t.hint} {t.other.text}{" "}
              <Link href={t.other.href} className="link-quiet">
                {t.other.link}
              </Link>
              .
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Test wykonuje nasz serwer: wysyła do repozytorium kilkanaście zwykłych zapytań, jak przeglądarka, i trwa do minuty. Każde
              sprawdzenie repozytorium zapisujemy: wpisany adres, Twój adres IP i wynik testu. Z jednego adresu IP można wykonać do 20 testów
              na dobę. Szczegóły w{" "}
              <Link href="/prywatnosc" className="link-quiet">
                polityce prywatności
              </Link>
              .
            </p>
          </form>

          <div aria-live="polite" className="mt-10">
            {(() => {
              const security = steps.find((step) => step.id === "security" && step.status === "fail")
              return (
                security && (
                  <div role="alert" className="mb-6 flex gap-3 rounded-card border-2 border-red-600 bg-red-50 p-4 text-red-900">
                    <ShieldAlert aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-red-700" />
                    <div>
                      <p className="text-lg font-semibold">Zalecamy aktualizację</p>
                      <p className="mt-1">{security.summary.replace(/^Zalecamy aktualizację\. /, "")}</p>
                      {security.advice?.[0] && <p className="mt-1">{security.advice[0]}</p>}
                      {security.stamp && <p className="mt-2 text-sm font-medium">{security.stamp}</p>}
                      <p className="mt-1 text-sm">Lista podatności z linkami jest niżej, w kroku „Bezpieczeństwo wersji”.</p>
                    </div>
                  </div>
                )
              )
            })()}
            {steps.length > 0 && (
              <ol className="divide-y divide-rule border-y border-rule">
                {steps.map((step) => {
                  const { icon: Icon, className, label } = ICON[step.status]
                  return (
                    <li key={step.id} className="py-5">
                      <div className="flex gap-3">
                        <Icon aria-label={label} className={`mt-0.5 h-5 w-5 shrink-0 ${className}`} />
                        <div className="min-w-0">
                          <h2 className="font-semibold text-ink">{step.title}</h2>
                          {step.target && (
                            <p className="mt-0.5 text-sm">
                              {step.target.title && <span className="font-medium text-ink">„{step.target.title}”</span>}{" "}
                              <a href={safeHref(step.target.url)} target="_blank" rel="noopener noreferrer" className="link-quiet break-all text-ink-muted">
                                {step.target.url}
                              </a>
                            </p>
                          )}
                          <p className="mt-1 text-ink-2">{step.summary}</p>
                          {step.stamp && <p className="mt-1 text-sm text-ink-muted">{step.stamp}</p>}
                          {step.advice?.map((advice) => (
                            <p key={advice} className="mt-2 rounded-card border border-rule bg-paper-2 px-3 py-2 text-sm leading-relaxed text-ink-2">
                              <Linkify text={advice} />
                            </p>
                          ))}
                          {step.links && step.links.length > 0 && (
                            <details open={step.status === "fail"} className="mt-3 text-sm">
                              <summary className="cursor-pointer select-none font-medium text-ink">
                                Lista podatności ({step.links.length})
                              </summary>
                              <ul className="mt-2 space-y-2">
                                {step.links.map((link) => (
                                  <li key={link.href} className="border-l-2 pl-3" style={{ borderColor: SEVERITY_COLOR[link.severity ?? "low"] }}>
                                    <a href={safeHref(link.href)} target="_blank" rel="noopener noreferrer" className="link-quiet text-ink">
                                      {link.label}
                                    </a>
                                    <span className="block text-ink-muted">
                                      {link.note}
                                      {link.extra && (
                                        <>
                                          {" · "}
                                          <a href={safeHref(link.extra.href)} target="_blank" rel="noopener noreferrer" className="link-quiet">
                                            {link.extra.label} w cve.org
                                          </a>
                                        </>
                                      )}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            </details>
                          )}
                          {step.listing && (
                            <details open className="mt-3 text-sm">
                              <summary className="cursor-pointer select-none font-medium text-ink">Treść pliku z objaśnieniami</summary>
                              <p className="mt-1 break-all text-ink-muted">
                                <Linkify text={step.listing.title} />
                              </p>
                              <div className="mt-2 max-h-[28rem] overflow-auto rounded-card border border-rule bg-paper-2 p-3">
                                <ol className="text-xs leading-relaxed">
                                  {step.listing.lines.map((line, i) => (
                                    <li key={i} className={line.note ? "py-0.5" : undefined}>
                                      <code className={`block whitespace-pre-wrap break-all font-mono ${line.text.trim().startsWith("#") ? "text-ink-muted" : "text-ink"}`}>
                                        {line.text ? <Linkify text={line.text} /> : " "}
                                      </code>
                                      {line.note && (
                                        <span className={`block pl-4 ${line.level ? LEVEL_CLASS[line.level] : "text-ink-muted"}`}>↳ {line.note}</span>
                                      )}
                                    </li>
                                  ))}
                                </ol>
                              </div>
                            </details>
                          )}
                          {step.docs && step.docs.length > 0 && (
                            <p className="mt-2 text-sm text-ink-muted">
                              <span className="font-medium">Dokumentacja: </span>
                              {step.docs.map((doc, i) => (
                                <span key={doc.href}>
                                  {i > 0 && " · "}
                                  <a href={safeHref(doc.href)} target="_blank" rel="noopener noreferrer" className="link-quiet">
                                    {doc.label}
                                  </a>
                                </span>
                              ))}
                            </p>
                          )}
                          {step.details && step.details.length > 0 && (
                            <details className="mt-2 text-sm text-ink-muted">
                              <summary className="cursor-pointer select-none">Szczegóły</summary>
                              <ul className="mt-1 space-y-0.5 break-words">
                                {step.details.map((detail) => (
                                  <li key={detail}>
                                    <Linkify text={detail} />
                                  </li>
                                ))}
                              </ul>
                            </details>
                          )}
                        </div>
                      </div>
                    </li>
                  )
                })}
              </ol>
            )}

            {running && (
              <p className="mt-5 flex items-center gap-2 text-ink-muted">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                {progress}
              </p>
            )}

            {error && <p className="mt-5 rounded-card border border-red-300 bg-red-50 px-4 py-3 text-red-900">{error}</p>}

            {verdict && !running && (
              <section className="mt-8 rounded-card border border-rule bg-paper-2 p-5">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-ink">
                  {(() => {
                    const { icon: Icon, className } = ICON[verdict.status]
                    return <Icon aria-hidden className={`h-5 w-5 ${className}`} />
                  })()}
                  {verdict.text}
                </h2>
                <p className="mt-2 text-sm text-ink-2">
                  W porządku: {verdict.counts.ok}, do poprawy: {verdict.counts.warn}, błędy: {verdict.counts.fail}.
                </p>
                {verdict.scholarSearch && (
                  <p className="mt-3 text-sm leading-relaxed text-ink-2">
                    Test sprawdza, czy Scholar <em>może</em> zaindeksować repozytorium; tego, co już zaindeksował, nie da się odczytać automatycznie.
                    Zobacz sam:{" "}
                    <a href={safeHref(verdict.scholarSearch)} target="_blank" rel="noopener noreferrer" className="link-quiet">
                      wyszukiwanie „site:” w Google Scholar
                    </a>
                    .
                  </p>
                )}
                <p className="mt-3 rounded-card border border-amber-400 bg-amber-50 px-3 py-2 text-sm font-medium text-amber-950">
                  Wynik ma charakter wyłącznie informacyjny i może zawierać błędy. Nie jest audytem bezpieczeństwa ani gwarancją widoczności w Google Scholar.
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <button type="button" data-event="Google Scholar: kopia raportu" onClick={copy} className="btn-hairline px-4 py-2.5 text-sm">
                    {copied ? "Skopiowano raport" : "Kopiuj raport"}
                  </button>
                  <BookingLink className="btn-cobalt px-4 py-2.5 text-sm">Porozmawiajmy o poprawkach</BookingLink>
                </div>
                <p className="mt-3 text-sm text-ink-muted">
                  Możesz też wysłać raport na{" "}
                  <a href={`mailto:${EMAIL}?subject=${encodeURIComponent(`Google Scholar: ${checked}`)}`} className="link-quiet">
                    {EMAIL}
                  </a>
                  .
                </p>
              </section>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
