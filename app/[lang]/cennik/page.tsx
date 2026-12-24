"use client"

import { useEffect, useRef, useState } from "react"
import { Check } from "lucide-react"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"
import { COMPANY, CONTENT, fill } from "./content"
import { ExitPopup } from "./exit-popup"
import { absoluteUrl } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import {
  CARE,
  CURRENCY_CODES,
  DISCOUNTS,
  PRODUCTS,
  EXAMPLES,
  MIGRATIONS,
  MINIMAL,
  OPTIONS,
  PREPAID_DISCOUNT_PERCENT,
  STARTS,
  TRAINING_MAX,
  TRAINING_RATE,
  CARE_EXISTING_MARKUP_PERCENT,
  DOI_PROVIDERS,
  selectionFromQuery,
  basePrice,
  calculate,
  careMonthly,
  convert,
  defaultCurrency,
  estimateHeading,
  estimateLines,
  estimateText,
  formatter,
  migrationRange,
  offered,
  rateNote,
  type Currency,
  type Selection,
  type StartId,
} from "./pricing"

const EMAIL = "m+dspace@iplweb.pl"

function Row({
  type,
  name,
  checked,
  onChange,
  title,
  text,
  price,
}: {
  type: "checkbox" | "radio"
  name: string
  checked: boolean
  onChange: () => void
  title: string
  text: string
  price: string
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 border-b border-rule py-4 transition-colors duration-200 hover:bg-paper-2">
      <input type={type} name={name} checked={checked} onChange={onChange} className="mt-1 h-4 w-4 shrink-0 accent-cobalt" />
      <span className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:gap-6">
        <span className="min-w-0 flex-1">
          <span className="block font-medium text-ink">{title}</span>
          <span className="block text-sm leading-relaxed text-ink-muted">{text}</span>
        </span>
        <span className="shrink-0 font-medium whitespace-nowrap text-ink tabular-nums">{price}</span>
      </span>
    </label>
  )
}

export default function CennikPage() {
  const { language: siteLanguage, href } = useLanguage()
  const language = siteLanguage in CONTENT ? siteLanguage : "en"
  const t = CONTENT[language]

  // The choice holds for one language; changing the language brings back its default currency.
  const [pickedCurrency, setPickedCurrency] = useState<{ language: string; currency: Currency } | null>(null)
  const currency = pickedCurrency?.language === language ? pickedCurrency.currency : defaultCurrency(language)
  const { money, range } = formatter(language, currency)

  const [selection, setSelection] = useState<Selection>(MINIMAL)
  const [copyStatus, setCopyStatus] = useState<"" | "copied" | "copyFailed">("")
  // The visitor changed something and has not copied or e-mailed the result yet.
  const [unsaved, setUnsaved] = useState(false)
  const calculatorRef = useRef<HTMLElement>(null)

  // A scope passed in the address, e.g. from the implementation questionnaire.
  useEffect(() => {
    const passed = selectionFromQuery(new URLSearchParams(window.location.search))
    if (!passed) return
    setSelection(passed)
    calculatorRef.current?.scrollIntoView()
  }, [])

  const sum = calculate(selection, currency)
  // Product names as the "Download" menu and /pobierz give them; English when missing.
  const productName = (key: string): string => {
    const site = translations[language as keyof typeof translations] ?? translations.en
    return site.nav[key] ?? site.experience[key] ?? translations.en.nav[key] ?? translations.en.experience[key]
  }
  const text = estimateText(selection, t, language, currency)
  const note = rateNote(t, language, currency)
  const bookButton = (className: string) => (
    <BookingLink labels={{ title: t.book, close: t.close, language: language }} className={className}>
      {t.book}
    </BookingLink>
  )

  const change = (patch: Partial<Selection>) => {
    setSelection((current) => ({ ...current, ...patch }))
    setUnsaved(true)
    setCopyStatus("")
  }

  // Ticking one DOI provider unticks the other.
  const toggle = (id: Selection["options"][number]) =>
    change({
      options: selection.options.includes(id)
        ? selection.options.filter((other) => other !== id)
        : [
            ...selection.options.filter((other) => !(DOI_PROVIDERS.includes(id) && DOI_PROVIDERS.includes(other))),
            id,
          ],
    })

  // Another starting point drops the migration and the add-ons it does not offer.
  const setStart = (start: StartId) =>
    start !== selection.start &&
    change({
      start,
      migration: "none",
      options: selection.options.filter((id) => offered(OPTIONS.find((option) => option.id === id)!, start)),
    })
  const existing = selection.start === "existing"

  const setTraining = (value: number) =>
    change({ trainingHours: Math.min(TRAINING_MAX, Math.max(0, Math.round(value) || 0)) })

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus("copied")
      setUnsaved(false)
    } catch (error) {
      console.error("Clipboard write failed:", error)
      setCopyStatus("copyFailed")
    }
  }

  return (
    <>
      <main lang={language} className="min-h-screen bg-background pt-28 pb-20 sm:pt-36 print:hidden">
        <div className="container mx-auto px-4">
          <header className="max-w-2xl">
            <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
              {t.h1}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-ink-2">
              {t.lead}{" "}
              <a href="#kalkulator" className="link-quiet">
                {t.leadLink}
              </a>
              .
            </p>
            <p className="mt-3 leading-relaxed text-ink-2">
              {t.remote} {t.spoken}
            </p>
            <p className="mt-3 text-sm text-ink-muted">
              {t.legalShort}{" "}
              <a href="#zastrzezenia" className="link-quiet">
                {t.legalTitle}
              </a>
            </p>
            <fieldset className="mt-5 flex flex-wrap items-center gap-2">
              <legend className="sr-only">{t.currency}</legend>
              {CURRENCY_CODES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={code === currency}
                  onClick={() => {
                    setPickedCurrency({ language, currency: code })
                    setCopyStatus("")
                  }}
                  className={`${code === currency ? "btn-cobalt" : "btn-hairline"} min-h-11 px-4 text-sm`}
                >
                  {code}
                </button>
              ))}
            </fieldset>
          </header>

          <section aria-labelledby="przyklady" className="mt-12">
            <h2 id="przyklady" className="text-2xl font-semibold text-ink sm:text-3xl">
              {t.examplesTitle}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Not a calculator selection: the calculator always adds the installation or its review. */}
              <BookingLink
                labels={{ title: t.book, close: t.close, language: language }}
                className="flex flex-col rounded-card border border-rule bg-card p-5 text-left transition-colors duration-200 hover:border-cobalt"
              >
                <span className="font-medium text-ink">{t.consultTitle}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">{t.consultText}</span>
                <span className="mt-4 font-display text-2xl font-semibold text-cobalt tabular-nums">
                  {fill(t.perHour, { x: money(convert(TRAINING_RATE, currency)) })}
                </span>
                <span className="text-sm text-ink-muted">{t.book}</span>
              </BookingLink>
              {EXAMPLES.map((example, index) => (
                <button
                  key={t.examples[index].title}
                  type="button"
                  onClick={() => {
                    change(example)
                    calculatorRef.current?.scrollIntoView()
                  }}
                  className="flex flex-col rounded-card border border-rule bg-card p-5 text-left transition-colors duration-200 hover:border-cobalt"
                >
                  <span className="font-medium text-ink">{t.examples[index].title}</span>
                  <span className="mt-2 text-sm leading-relaxed text-ink-muted">{t.examples[index].body}</span>
                  {/* What the amount stands for: the migration it counts and, for the big sets, the options. */}
                  {example.migration !== "none" && example.migration !== "upgrade" && (
                    <span className="mt-2 text-sm text-ink-2">
                      {t.migrationTitle}: {t.migrations[example.migration][0]} ({t.migrations[example.migration][1]})
                    </span>
                  )}
                  {example.options.length >= 3 && (
                    <span className="mt-2 text-sm text-ink-2">
                      {t.includes}:{" "}
                      {OPTIONS.filter((option) => example.options.includes(option.id))
                        .map((option) => (option.price === 0 ? `${t.options[option.id][0]} (${t.bppNote})` : t.options[option.id][0]))
                        .join(", ")}
                    </span>
                  )}
                  <span className="flex-1" />
                  <span className="mt-4 font-display text-2xl font-semibold text-cobalt tabular-nums">
                    {range(calculate(example, currency).firstYear)}
                  </span>
                  <span className="text-sm text-ink-muted">{t.firstYear}</span>
                </button>
              ))}
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="font-semibold text-ink">{t.freeTitle}</h3>
                <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ink-2">{t.freeText}</p>
                <ul className="mt-2 space-y-1">
                  {PRODUCTS.map((product) => (
                    <li key={product.id}>
                      <a href={`${href("/pobierz")}#${product.id}`} className="link-quiet text-sm">
                        {productName(product.name)}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-ink">{t.largeTitle}</h3>
                <p className="mt-2 mb-4 max-w-[65ch] text-sm leading-relaxed text-ink-2">{t.largeText}</p>
                {bookButton("btn-hairline px-4 py-2 text-sm")}
              </div>
            </div>
          </section>

          <section ref={calculatorRef} id="kalkulator" data-event-used="Kalkulator: użyty" className="mt-20 scroll-mt-24 border-t border-rule pt-16">
            <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.calcTitle}</h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-2">
              {t.calcLead}
            </p>

            <fieldset className="mt-8 min-w-0">
              <legend className="font-display text-xl font-semibold text-ink">{t.startTitle}</legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {STARTS.map((start) => (
                  <button
                    key={start}
                    type="button"
                    aria-pressed={start === selection.start}
                    onClick={() => setStart(start)}
                    className={`${start === selection.start ? "btn-cobalt border border-transparent" : "btn-hairline"} flex-col !items-start !justify-start px-5 py-4 text-left !whitespace-normal`}
                  >
                    <span className="block font-medium">{t.starts[start][0]}</span>
                    <span className="mt-1 block text-sm font-normal">{t.starts[start][1]}</span>
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-14">
              <div className="min-w-0 space-y-12">
                <div>
                  <h3 className="flex flex-wrap items-baseline justify-between gap-x-6 text-xl font-semibold text-ink">
                    {existing ? t.reviewTitle : t.baseTitle}
                    <span className="text-base font-medium tabular-nums">
                      {money(convert(basePrice(selection.start), currency))}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm text-ink-muted">{existing ? t.reviewNote : t.baseNote}</p>
                  <ul className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                    {(existing ? t.reviewPoints : t.basePoints).map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-relaxed text-ink-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cobalt" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                <fieldset className="min-w-0">
                  <legend className="font-display text-xl font-semibold text-ink">
                    {existing ? t.upgradeTitle : t.migrationTitle}
                  </legend>
                  <div className="mt-3 border-t border-rule">
                    {MIGRATIONS.filter((migration) => offered(migration, selection.start)).map((migration) => (
                      <Row
                        key={migration.id}
                        type="radio"
                        name="migration"
                        checked={selection.migration === migration.id}
                        onChange={() => change({ migration: migration.id })}
                        title={(existing && migration.id === "none" ? t.noUpgrade : t.migrations[migration.id])[0]}
                        text={(existing && migration.id === "none" ? t.noUpgrade : t.migrations[migration.id])[1]}
                        price={range(migrationRange(migration.id, currency))}
                      />
                    ))}
                  </div>
                </fieldset>

                <fieldset className="min-w-0">
                  <legend className="font-display text-xl font-semibold text-ink">{t.servicesTitle}</legend>
                  <div className="mt-3 border-t border-rule">
                    {OPTIONS.filter((option) => offered(option, selection.start)).map((option) => (
                      <Row
                        key={option.id}
                        type="checkbox"
                        name={option.id}
                        checked={selection.options.includes(option.id)}
                        onChange={() => toggle(option.id)}
                        title={t.options[option.id][0]}
                        text={t.options[option.id][1]}
                        price={option.price === 0 ? t.free : money(convert(option.price, currency))}
                      />
                    ))}
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-rule py-4">
                      <label htmlFor="training" className="min-w-0 flex-1 basis-56">
                        <span className="block font-medium text-ink">{t.trainingTitle}</span>
                        <span className="block text-sm text-ink-muted">
                          {fill(t.trainingText, { x: money(convert(TRAINING_RATE, currency)) })}
                        </span>
                      </label>
                      <span className="flex items-center gap-2">
                        <button
                          type="button"
                          aria-label={t.fewer}
                          disabled={selection.trainingHours === 0}
                          onClick={() => setTraining(selection.trainingHours - 1)}
                          className="btn-hairline h-11 w-11 disabled:opacity-40"
                        >
                          −
                        </button>
                        <input
                          id="training"
                          type="number"
                          min={0}
                          max={TRAINING_MAX}
                          value={selection.trainingHours}
                          onChange={(event) => setTraining(Number(event.target.value))}
                          className="h-11 w-16 rounded-[var(--radius-btn)] border border-rule-2 bg-transparent text-center text-ink tabular-nums"
                        />
                        <button
                          type="button"
                          aria-label={t.more}
                          disabled={selection.trainingHours === TRAINING_MAX}
                          onClick={() => setTraining(selection.trainingHours + 1)}
                          className="btn-hairline h-11 w-11 disabled:opacity-40"
                        >
                          +
                        </button>
                        <span className="text-sm text-ink-muted">{t.hours}</span>
                      </span>
                    </div>
                  </div>
                </fieldset>

                <fieldset className="min-w-0">
                  <legend className="font-display text-xl font-semibold text-ink">{t.careTitle}</legend>
                  <div className="mt-3 border-t border-rule">
                    {CARE.map((care) => (
                      <Row
                        key={care.id}
                        type="radio"
                        name="care"
                        checked={selection.care === care.id}
                        onChange={() => change({ care: care.id, prepaid: care.id !== "none" && selection.prepaid })}
                        title={t.care[care.id][0]}
                        text={t.care[care.id][1]}
                        price={
                          care.monthly === 0
                            ? money(0)
                            : fill(t.perMonth, { x: money(convert(careMonthly(care.id, selection.start), currency)) })
                        }
                      />
                    ))}
                  </div>
                  <label className="mt-4 flex cursor-pointer items-center gap-3 text-ink-2">
                    <input
                      type="checkbox"
                      checked={selection.prepaid}
                      disabled={selection.care === "none"}
                      onChange={() => change({ prepaid: !selection.prepaid })}
                      className="h-4 w-4 accent-cobalt"
                    />
                    {fill(t.prepaid, { n: PREPAID_DISCOUNT_PERCENT })}
                  </label>
                </fieldset>
              </div>

              <aside aria-label={t.estimate} id="podsumowanie" className="min-w-0 scroll-mt-24">
                <div className="rounded-card border border-rule bg-card p-6 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
                  <h3 className="text-xl font-semibold text-ink">{t.estimate}</h3>
                  <dl className="mt-4 space-y-2 text-sm">
                    {estimateLines(selection, t, language, currency).map((line) => (
                      <div key={line.label} className="flex justify-between gap-4">
                        <dt className="min-w-0 text-ink-2">{line.label}</dt>
                        <dd className="shrink-0 whitespace-nowrap text-ink tabular-nums">{line.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <dl className="mt-4 space-y-2 border-t border-rule pt-4" aria-live="polite">
                    <div className="flex flex-wrap justify-between gap-x-4">
                      <dt className="text-ink-2">{t.oneOff}</dt>
                      <dd className="font-medium text-ink tabular-nums">{range(sum.oneOff)}</dd>
                    </div>
                    {sum.yearly > 0 && (
                      <div className="flex flex-wrap justify-between gap-x-4">
                        <dt className="text-ink-2">{t.careYearly}</dt>
                        <dd className="font-medium text-ink tabular-nums">{money(sum.yearly)}</dd>
                      </div>
                    )}
                    <div className="border-t border-rule pt-3">
                      <dt className="text-ink-2">{t.total}</dt>
                      <dd className="font-display text-3xl font-semibold text-cobalt tabular-nums">{range(sum.firstYear)}</dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-xs leading-relaxed text-ink-muted">{t.legalShort}</p>
                  <div className="mt-6 flex flex-col gap-3">
                    <a
                      href={`mailto:${EMAIL}?subject=${encodeURIComponent(t.subject)}&body=${encodeURIComponent(text)}`}
                      data-event="Kalkulator: e-mail"
                      onClick={() => setUnsaved(false)}
                      className="btn-cobalt px-4 py-3 text-sm"
                    >
                      {t.email}
                    </a>
                    <button type="button" data-event="Kalkulator: kopia" onClick={copy} className="btn-hairline px-4 py-3 text-sm">
                      {t.copy}
                    </button>
                    <button
                      type="button"
                      data-event="Kalkulator: PDF"
                      onClick={() => {
                        setUnsaved(false)
                        window.print()
                      }}
                      className="btn-hairline px-4 py-3 text-sm"
                    >
                      {t.pdf}
                    </button>
                    {bookButton("btn-hairline px-4 py-3 text-sm")}
                    <p role="status" className="text-sm text-ink-muted empty:hidden">
                      {copyStatus && t[copyStatus]}
                    </p>
                  </div>
                </div>
              </aside>
            </div>

            {/* On phones the summary is far below the options, so keep the total in sight. */}
            <a
              href="#podsumowanie"
              className="sticky bottom-0 -mx-4 mt-8 flex items-baseline justify-between gap-4 border-t border-rule bg-paper px-4 py-3 lg:hidden"
            >
              <span className="text-sm text-ink-2">{t.total}</span>
              <span className="font-display text-xl font-semibold text-cobalt tabular-nums">{range(sum.firstYear)}</span>
            </a>
          </section>

          <section className="mt-20 border-t border-rule pt-16">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{t.individualTitle}</h2>
            <p className="mt-4 mb-6 max-w-[75ch] leading-relaxed text-ink-2">{t.individualText}</p>
            {bookButton("btn-cobalt px-4 py-3 text-sm")}
          </section>

          <section className="mt-20 border-t border-rule pt-16">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{t.discountsTitle}</h2>
            <table className="mt-6 w-full border-collapse text-left">
              <thead>
                <tr className="border-y border-rule text-sm text-ink-muted">
                  {t.discountsHead.map((heading, column) => (
                    <th
                      key={heading}
                      scope="col"
                      className={`py-3 font-medium ${column === 2 ? "text-right" : "pr-4"} ${column === 1 ? "hidden sm:table-cell" : ""}`}
                    >
                      {heading}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DISCOUNTS.map(({ percent, orMore }, index) => {
                  const [condition, appliesTo] = t.discounts[index]
                  return (
                    <tr key={condition} className="border-b border-rule align-top">
                      <td className="py-4 pr-4 text-ink">
                        {condition}
                        <span className="mt-1 block text-sm text-ink-muted sm:hidden">
                          {t.discountsHead[1]}: {appliesTo}
                        </span>
                      </td>
                      <td className="hidden py-4 pr-4 text-ink-2 sm:table-cell">{appliesTo}</td>
                      <td className="py-4 text-right font-semibold text-cobalt tabular-nums sm:whitespace-nowrap">
                        {orMore ? fill(t.orMore, { n: percent }) : `${percent}%`}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            <p className="mt-4 max-w-[75ch] text-sm leading-relaxed text-ink-muted">{t.discountsNote}</p>
          </section>

          <section className="mt-20 border-t border-rule pt-16">
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{t.conditionsTitle}</h2>
            <ul className="mt-6 max-w-[75ch] space-y-3">
              {t.conditions.map((template) => fill(template, { n: CARE_EXISTING_MARKUP_PERCENT })).map((condition) => (
                <li key={condition} className="leading-relaxed text-ink-2">
                  {condition}
                </li>
              ))}
            </ul>
          </section>

          <section id="zastrzezenia" className="mt-16 scroll-mt-24 border-t border-rule pt-12">
            <h2 className="text-xl font-semibold text-ink">{t.legalTitle}</h2>
            <div className="mt-4 max-w-[75ch] space-y-3 text-sm leading-relaxed text-ink-muted">
              {t.legal.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {note && <p>{note}</p>}
            </div>
          </section>
        </div>
      </main>
      {/* What "Save as PDF" prints: the estimate alone, dated, with the seller and the disclaimers. */}
      <div lang={language} className="hidden p-8 text-sm text-black print:block">
        {/* A paragraph, not a second h1: only the printout shows it. */}
        <p className="text-2xl font-semibold">
          {estimateHeading(selection)}: {t.estimate}
        </p>
        <p className="mt-1">
          {t.printedOn}: {new Date().toLocaleDateString(language)} · {COMPANY}
        </p>
        <table className="mt-6 w-full border-collapse">
          <tbody>
            {estimateLines(selection, t, language, currency).map((line) => (
              <tr key={line.label} className="border-b border-gray-300 align-top">
                <td className="py-2 pr-4">{line.label}</td>
                <td className="py-2 text-right whitespace-nowrap">{line.value}</td>
              </tr>
            ))}
            <tr className="border-b border-gray-300">
              <td className="py-2 pr-4 font-medium">{t.oneOff}</td>
              <td className="py-2 text-right font-medium whitespace-nowrap">{range(sum.oneOff)}</td>
            </tr>
            {sum.yearly > 0 && (
              <tr className="border-b border-gray-300">
                <td className="py-2 pr-4 font-medium">{t.careYearly}</td>
                <td className="py-2 text-right font-medium whitespace-nowrap">{money(sum.yearly)}</td>
              </tr>
            )}
            <tr>
              <td className="py-3 pr-4 text-base font-semibold">{t.total}</td>
              <td className="py-3 text-right text-base font-semibold whitespace-nowrap">{range(sum.firstYear)}</td>
            </tr>
          </tbody>
        </table>
        <div className="mt-6 space-y-2 text-xs leading-relaxed">
          <p>{t.legalShort}</p>
          <p>{t.legal[3]}</p>
          {note && <p>{note}</p>}
          <p>{absoluteUrl(language, "/cennik")}</p>
        </div>
      </div>
      <div className="print:hidden">
        <Footer />
      </div>
      <ExitPopup active={unsaved} language={language} title={t.exitTitle} close={t.close}>
        <p className="mt-3 leading-relaxed text-ink-2">{t.exitText}</p>
        <p className="mt-5 border-t border-rule pt-4 text-sm text-ink-2">{t.total}</p>
        <p className="font-display text-3xl font-semibold text-cobalt tabular-nums">{range(sum.firstYear)}</p>
        <p className="mt-2 text-xs leading-relaxed text-ink-muted">{t.legalShort}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {/* No recipient: the visitor sends it to themselves or to a colleague. */}
          <a
            href={`mailto:?subject=${encodeURIComponent(`DSpace: ${t.estimate}`)}&body=${encodeURIComponent(text)}`}
            data-event="Kalkulator: e-mail"
            onClick={() => setUnsaved(false)}
            className="btn-cobalt px-4 py-3 text-sm"
          >
            {t.email}
          </a>
          <button type="button" data-event="Kalkulator: kopia" onClick={copy} className="btn-hairline px-4 py-3 text-sm">
            {t.copy}
          </button>
        </div>
        <p role="status" className="mt-3 text-sm text-ink-muted empty:hidden">
          {copyStatus && t[copyStatus]}
        </p>
      </ExitPopup>
    </>
  )
}
