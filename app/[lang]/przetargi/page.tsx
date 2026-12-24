"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { TimelineSection } from "@/components/timeline-section"
import { CARE, formatter } from "../cennik/pricing"
import { FRAGMENTS, OPZ, OPZ_FIELD_GROUPS, OPZ_TITLE, PITFALLS, type OpzField } from "./content"

const EMAIL = "m+dspace@iplweb.pl"

const careYearly = (id: string) => formatter("pl", "PLN").money(CARE.find((care) => care.id === id)!.monthly * 12)
const fragments = FRAGMENTS.map((f) => ({
  ...f,
  text: f.text.replace("{basic}", careYearly("basic")).replace("{extended}", careYearly("extended")),
}))

type OpzValues = Record<string, string | boolean>

const OPZ_FIELDS = OPZ_FIELD_GROUPS.flatMap((group) => group.fields)
const FIELD_BY_ID = Object.fromEntries(OPZ_FIELDS.map((field) => [field.id, field]))
const OPZ_INITIAL: OpzValues = Object.fromEntries(
  OPZ_FIELDS.map((field) => [field.id, field.initial ?? (field.kind === "toggle" ? false : "")]),
)
const OPZ_STORAGE_KEY = "dspace-opz"

// "migration" → a yes/no field is on; "server=Zamawiający" → a choice has that value.
function holds(condition: string | undefined, values: OpzValues) {
  if (!condition) return true
  const [id, expected] = condition.split("=")
  return expected === undefined ? values[id] === true : values[id] === expected
}

// Splits a template text into literal parts and field references.
function parts(text: string) {
  return text.split(/(\{\w+\})/).map((part) => {
    const match = part.match(/^\{(\w+)\}$/)
    return match ? { field: FIELD_BY_ID[match[1]] } : { text: part }
  })
}

function fieldValue(field: OpzField, values: OpzValues) {
  const value = String(values[field.id] ?? "").trim()
  return value || `[${field.hint ?? field.label}]`
}

function visibleBlocks(values: OpzValues) {
  return OPZ.filter((block) => holds(block.when, values))
    .map((block, index) => ({
      title: `${index + 1}. ${block.title}`,
      items: block.items.filter((item) => holds(item.when, values)),
    }))
    .filter((block) => block.items.length > 0)
}

function opzText(values: OpzValues) {
  const fill = (text: string) =>
    parts(text)
      .map((part) => ("field" in part && part.field ? fieldValue(part.field, values) : (part.text ?? "")))
      .join("")
  return [
    OPZ_TITLE,
    "",
    ...visibleBlocks(values).flatMap((block) => [block.title, ...block.items.map((item) => `- ${fill(item.text)}`), ""]),
  ].join("\n")
}

function readOpz(): OpzValues {
  try {
    const raw = localStorage.getItem(OPZ_STORAGE_KEY)
    return raw ? { ...OPZ_INITIAL, ...(JSON.parse(raw) as OpzValues) } : OPZ_INITIAL
  } catch (error) {
    // A broken value in storage: start from the defaults.
    console.error("Could not read the saved description:", error)
    return OPZ_INITIAL
  }
}

const fieldClass =
  "mt-1.5 w-full rounded-[var(--radius-btn)] border border-ink-muted bg-paper px-3 py-2 text-sm text-ink transition-colors focus:border-cobalt"

const TOC = [
  ["#opz", "Wzór opisu przedmiotu zamówienia"],
  ["#pulapki", "Na co uważać w kryteriach"],
  ["#wartosc", "Szacowanie wartości zamówienia"],
  ["#wnioski", "Fragmenty do wniosków"],
  ["#timeline", "Harmonogram wdrożenia"],
  ["/kwestionariusz", "Kwestionariusz wdrożeniowy"],
]

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null)
  const copy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(key)
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setCopied(`${key}:failed`)
    }
  }
  const label = (key: string) =>
    copied === key ? "Skopiowano" : copied === `${key}:failed` ? "Nie udało się skopiować" : "Kopiuj"
  return { copy, label }
}

const h2 = "text-2xl font-semibold text-ink sm:text-3xl"
const section = "mt-20 scroll-mt-24 border-t border-rule pt-16"

export default function PrzetargiPage() {
  const { copy, label } = useCopy()
  const [values, setValues] = useState<OpzValues>(OPZ_INITIAL)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setValues(readOpz())
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return
    try {
      localStorage.setItem(OPZ_STORAGE_KEY, JSON.stringify(values))
    } catch (error) {
      // Storage full or blocked: the form still works, the values are just not kept.
      console.error("Could not save the description:", error)
    }
  }, [values, loaded])

  const setValue = (id: string, value: string | boolean) => setValues((current) => ({ ...current, [id]: value }))
  const text = opzText(values)

  const renderField = (field: OpzField) => {
    if (!holds(field.when, values)) return null
    const id = `opz-${field.id}`
    if (field.kind === "toggle") {
      return (
        <label key={field.id} className="flex min-h-11 cursor-pointer items-center gap-3 text-sm text-ink sm:col-span-2">
          <input
            type="checkbox"
            checked={values[field.id] === true}
            onChange={(event) => setValue(field.id, event.target.checked)}
            className="h-4 w-4 accent-[var(--color-cobalt)]"
          />
          {field.label}
        </label>
      )
    }
    return (
      <div key={field.id}>
        <label htmlFor={id} className="text-sm font-medium text-ink">
          {field.label}
        </label>
        {field.kind === "choice" ? (
          <select
            id={id}
            value={String(values[field.id])}
            onChange={(event) => setValue(field.id, event.target.value)}
            className={fieldClass}
          >
            {field.options?.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        ) : (
          <input
            id={id}
            type="text"
            value={String(values[field.id])}
            placeholder={field.hint}
            onChange={(event) => setValue(field.id, event.target.value)}
            className={fieldClass}
          />
        )}
      </div>
    )
  }

  const download = () => {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }))
    const link = document.createElement("a")
    link.href = url
    link.download = "opz-repozytorium.txt"
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <>
      <main lang="pl" className="min-h-screen bg-background pt-28 sm:pt-36">
        <div className="container mx-auto px-4">
          <header className="max-w-2xl">
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              DSpace w przetargu i we wniosku
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              Dla osób, które piszą opis przedmiotu zamówienia albo wniosek o finansowanie repozytorium. Wszystko na tej
              stronie można kopiować i zmieniać bez pytania o zgodę.
            </p>
            <aside className="mt-6 rounded-card border border-rule bg-paper-2 p-5 text-sm leading-relaxed text-ink-2">
              <p className="font-medium text-ink">Kto to pisze</p>
              <p className="mt-2">
                IPL Michał Pasternak wdraża repozytoria DSpace, więc może być wykonawcą w Waszym postępowaniu. Materiały
                na tej stronie są ogólne, publiczne i takie same dla wszystkich. Nie są poradą prawną: opis dopasujcie
                samodzielnie i sprawdźcie z działem zamówień albo prawnikiem.
              </p>
              <p className="mt-2">
                Jeśli przed postępowaniem korzystacie z naszej pomocy (wycena, kwestionariusz, rozmowa o zakresie),
                odnotujcie to w dokumentacji i przekażcie te same informacje wszystkim wykonawcom (art. 85 Pzp).
              </p>
            </aside>
            <nav aria-label="Na tej stronie" className="mt-6">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                {TOC.map(([href, text]) => (
                  <li key={href}>
                    <a href={href} className="link-quiet">
                      {text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <section id="opz" className={section}>
            <h2 className={h2}>Wzór opisu przedmiotu zamówienia</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">
              Wymagania opisane funkcjami, a nie nazwą produktu. Uzupełnijcie pola poniżej: opis zmienia się od razu,
              a kopiujecie i pobieracie już wypełniony tekst. Czego nie uzupełnicie, zostaje w nawiasach kwadratowych.
              Wartości zostają w tej przeglądarce. Przed publikacją sprawdźcie treść z działem zamówień publicznych.
            </p>
            <form
              data-event-used="OPZ: użyty"
              onSubmit={(event) => event.preventDefault()}
              className="mt-8 max-w-4xl space-y-8 rounded-card border border-rule bg-paper-2 p-6 sm:p-8"
            >
              {OPZ_FIELD_GROUPS.map((group) => (
                <fieldset key={group.title}>
                  <legend className="font-medium text-ink">{group.title}</legend>
                  <div className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">{group.fields.map(renderField)}</div>
                </fieldset>
              ))}
              <button
                type="button"
                onClick={() => setValues(OPZ_INITIAL)}
                className="text-sm text-ink-muted underline underline-offset-4 hover:text-ink"
              >
                Przywróć wartości domyślne
              </button>
            </form>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" data-event="OPZ: kopia" onClick={() => copy("opz", text)} className="btn-cobalt px-4 py-3 text-sm">
                {label("opz") === "Kopiuj" ? "Kopiuj cały opis" : label("opz")}
              </button>
              <button type="button" data-event="OPZ: pobranie" onClick={download} className="btn-hairline px-4 py-3 text-sm">
                Pobierz jako plik tekstowy
              </button>
            </div>
            <div className="mt-8 max-w-4xl rounded-card border border-rule bg-card p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-ink">{OPZ_TITLE}</h3>
              {visibleBlocks(values).map((block) => (
                <div key={block.title} className="mt-6">
                  <h4 className="font-medium text-ink">{block.title}</h4>
                  <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-ink-2 marker:text-cobalt">
                    {block.items.map((item) => (
                      <li key={item.text}>
                        {parts(item.text).map((part, index) =>
                          "field" in part && part.field ? (
                            <mark
                              key={index}
                              className={`rounded px-0.5 ${
                                String(values[part.field.id] ?? "").trim()
                                  ? "bg-[color-mix(in_oklch,var(--color-cobalt)_12%,transparent)] text-ink"
                                  : "bg-[color-mix(in_oklch,orange_25%,transparent)] text-ink"
                              }`}
                            >
                              {fieldValue(part.field, values)}
                            </mark>
                          ) : (
                            part.text
                          ),
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section id="pulapki" className={section}>
            <h2 className={h2}>Na co uważać w kryteriach</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">
              Najczęstsze zapisy, przez które przetarg na repozytorium kończy się jedną ofertą albo wysoką ceną.
            </p>
            <dl className="mt-8 grid max-w-5xl gap-x-12 md:grid-cols-2">
              {PITFALLS.map(({ title, text }) => (
                <div key={title} className="border-t border-rule py-5">
                  <dt className="font-medium text-ink">{title}</dt>
                  <dd className="mt-2 text-sm leading-relaxed text-ink-2">{text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section id="wartosc" className={section}>
            <h2 className={h2}>Szacowanie wartości zamówienia</h2>
            <div className="mt-4 max-w-[75ch] space-y-3 leading-relaxed text-ink-2">
              <p>
                Do szacunku przed postępowaniem albo do budżetu wniosku: w{" "}
                <Link href="/cennik#kalkulator" className="link-quiet">
                  kalkulatorze usług
                </Link>{" "}
                zaznaczcie zakres i zapiszcie wynik jako PDF z datą. To szacunek orientacyjny.
              </p>
              <p>
                Jeśli potrzebna jest oferta do rozeznania rynku, napiszcie na{" "}
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent("DSpace: wycena do rozeznania rynku")}`}
                  className="link-quiet"
                >
                  {EMAIL}
                </a>
                . Najszybciej pójdzie z wypełnionym{" "}
                <Link href="/kwestionariusz" className="link-quiet">
                  kwestionariuszem wdrożeniowym
                </Link>
                .
              </p>
            </div>
          </section>

          <section id="wnioski" className={section}>
            <h2 className={h2}>Fragmenty do wniosków</h2>
            <p className="mt-4 max-w-[75ch] leading-relaxed text-ink-2">
              Gotowe akapity do wniosku o finansowanie. Uzupełnijcie nawiasy i dopasujcie do wymagań programu.
            </p>
            <div className="mt-8 grid max-w-5xl gap-6 md:grid-cols-2">
              {fragments.map(({ title, text }) => (
                <article key={title} className="flex flex-col rounded-card border border-rule bg-card p-6">
                  <h3 className="font-semibold text-ink">{title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{text}</p>
                  <button
                    type="button"
                    data-event="Fragment do wniosku: kopia"
                    onClick={() => copy(title, text)}
                    className="btn-hairline mt-5 self-start px-3 py-2 text-sm"
                  >
                    {label(title)}
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>

        <div className="mt-20">
          <TimelineSection language="pl" />
        </div>
      </main>
      <Footer />
    </>
  )
}
