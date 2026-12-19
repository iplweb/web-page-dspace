// Single source of truth for prices (in PLN) and for the calculator. The amounts of the examples
// are computed from the same prices, so the two parts of the page cannot disagree.
// All texts live in content.ts.

import { fill, type Content } from "./content"
import { absoluteUrl } from "@/lib/i18n"

// Starting point of the calculator: a new repository, or add-ons to a DSpace that already runs.
export const STARTS = ["new", "existing"] as const
export type StartId = (typeof STARTS)[number]

// What the calculator always includes: the installation, or for a running DSpace its review.
export const BASE_PRICE = 25_000
export const REVIEW_PRICE = 1_500
export const basePrice = (start: StartId) => (start === "existing" ? REVIEW_PRICE : BASE_PRICE)

// `start` limits an entry to one starting point; without it the entry is offered for both.
export const MIGRATIONS = [
  { id: "none", min: 0, max: 0 },
  { id: "omeka", min: 7_000, max: 7_000, start: "new" },
  { id: "dspace", min: 5_000, max: 15_000, start: "new" },
  { id: "export", min: 15_000, max: 25_000, start: "new" },
  { id: "hard", min: 25_000, max: 35_000, start: "new" },
  { id: "upgrade", min: 5_000, max: 15_000, start: "existing" },
] as const

// The add-ons marked "existing" are part of the basic installation of a new repository.
// Downloads to Excel need our backend, so they are not offered for a running DSpace.
export const OPTIONS = [
  { id: "mcp", price: 2_000, start: "existing" },
  { id: "dbn", price: 3_000, needsDspace10: true },
  { id: "speed", price: 15_000, start: "existing" },
  { id: "wcag", price: 25_000 },
  { id: "m365", price: 5_000 },
  { id: "orcid", price: 3_000 },
  { id: "doi", price: 7_000 },
  // DOI through Crossref instead of DataCite: the calculator lets only one of them be ticked.
  { id: "crossref", price: 7_000, needsDspace10: true },
  { id: "openaire", price: 5_000 },
  { id: "stats", price: 6_000 },
  { id: "bpp", price: 0 },
] as const

export const CARE = [
  { id: "none", monthly: 0 },
  { id: "basic", monthly: 1_200 },
  { id: "extended", monthly: 2_400 },
] as const

// Support for an installation set up by someone else costs this much more.
export const CARE_EXISTING_MARKUP_PERCENT = 10
/** Monthly price of support in PLN for the starting point. */
export const careMonthly = (id: CareId, start: StartId) => {
  const { monthly } = byId(CARE, id)
  return start === "existing" ? Math.round((monthly * (100 + CARE_EXISTING_MARKUP_PERCENT)) / 100) : monthly
}

export const TRAINING_RATE = 400
export const TRAINING_MAX = 40
export const PREPAID_DISCOUNT_PERCENT = 10

// Same order as `discounts` in content.ts.
export const DISCOUNTS: { percent: number; orMore?: boolean }[] = [
  { percent: 5 },
  { percent: PREPAID_DISCOUNT_PERCENT },
  { percent: 10 },
  { percent: 10 },
  { percent: 15, orMore: true },
]

/** DOI providers: one repository uses one of them. */
export const DOI_PROVIDERS: OptionId[] = ["doi", "crossref"]

/** Whether a migration or an add-on is offered for the given starting point. */
export const offered = (item: object, start: StartId) => !("start" in item) || item.start === start

export type MigrationId = (typeof MIGRATIONS)[number]["id"]
export type OptionId = (typeof OPTIONS)[number]["id"]
export type CareId = (typeof CARE)[number]["id"]

// National Bank of Poland, table 231/A/NBP/2026. Update the rates and the date together.
export const RATE_DATE = "2026-11-27"
export const CURRENCIES = {
  PLN: { rate: 1 },
  EUR: { rate: 4.4673 },
  USD: { rate: 4.0754 },
} as const
export type Currency = keyof typeof CURRENCIES
export const CURRENCY_CODES = Object.keys(CURRENCIES) as Currency[]

// English is also what visitors from outside Europe get; the other languages are European.
export const defaultCurrency = (language: string): Currency =>
  language === "pl" ? "PLN" : language === "en" ? "USD" : "EUR"

/**
 * Price list entry in the chosen currency. Every entry is rounded on its own and the totals add
 * up the rounded entries, so the visible lines always sum exactly to the visible total.
 */
export const convert = (pln: number, currency: Currency) =>
  currency === "PLN" ? pln : Math.round(pln / CURRENCIES[currency].rate / 10) * 10

export type Selection = {
  start: StartId
  migration: MigrationId
  options: OptionId[]
  trainingHours: number
  care: CareId
  prepaid: boolean
}

export type Range = { min: number; max: number }

export function formatter(language: string, currency: Currency) {
  const format = new Intl.NumberFormat(language, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    maximumFractionDigits: 0,
  })
  const money = (n: number) =>
    language === "pl" && currency === "PLN"
      ? // Grouped by hand: "pl-PL" formatting leaves four-digit numbers without the separator.
        `${String(n).replace(/\B(?=(\d{3})+$)/g, " ")} zł`
      : format.format(n)
  const range = ({ min, max }: Range) => (min === max ? money(min) : `${money(min)} – ${money(max)}`)
  return { money, range }
}

function byId<T extends { id: string }>(items: readonly T[], id: T["id"]): T {
  const item = items.find((candidate) => candidate.id === id)
  if (!item) throw new Error(`Unknown pricing item: ${id}`)
  return item
}

/** Yearly cost of care, from the monthly price already converted to the chosen currency. */
export const careYearly = (monthly: number, prepaid: boolean) =>
  Math.round((monthly * 12 * (100 - (prepaid ? PREPAID_DISCOUNT_PERCENT : 0))) / 100)

export const migrationRange = (id: MigrationId, currency: Currency): Range => {
  const { min, max } = byId(MIGRATIONS, id)
  return { min: convert(min, currency), max: convert(max, currency) }
}

export function calculate(selection: Selection, currency: Currency) {
  const migration = migrationRange(selection.migration, currency)
  const monthly = convert(careMonthly(selection.care, selection.start), currency)
  const options = OPTIONS.filter((option) => selection.options.includes(option.id) && offered(option, selection.start)).map(({ id, price }) => ({
    id,
    price: convert(price, currency),
  }))
  const training = selection.trainingHours * convert(TRAINING_RATE, currency)
  const fixed = convert(basePrice(selection.start), currency) + training + options.reduce((sum, { price }) => sum + price, 0)
  const oneOff: Range = { min: fixed + migration.min, max: fixed + migration.max }
  const yearly = careYearly(monthly, selection.prepaid)
  const firstYear: Range = { min: oneOff.min + yearly, max: oneOff.max + yearly }
  return { migration, options, training, monthly, oneOff, yearly, firstYear }
}

/** Lines of the estimate, shared by the summary panel and by the text to copy or e-mail. */
export function estimateLines(selection: Selection, t: Content, language: string, currency: Currency) {
  const { migration, options, training, monthly, yearly } = calculate(selection, currency)
  const { money, range } = formatter(language, currency)
  const existing = selection.start === "existing"
  const lines = [
    { label: existing ? t.reviewTitle : t.baseTitle, value: money(convert(basePrice(selection.start), currency)) },
  ]
  if (selection.migration !== "none")
    lines.push({
      label: existing ? t.migrations[selection.migration][0] : `${t.migrationTitle}: ${t.migrations[selection.migration][0]}`,
      value: range(migration),
    })
  // A running DSpace that is not upgraded may be older than DSpace 10.
  const needsNote = (id: OptionId) =>
    existing && selection.migration !== "upgrade" && OPTIONS.some((option) => option.id === id && "needsDspace10" in option)
  for (const { id, price } of options)
    lines.push(
      price > 0
        ? { label: needsNote(id) ? `${t.options[id][0]} (${t.needsDspace10})` : t.options[id][0], value: money(price) }
        : { label: `${t.options[id][0]} (${t.bppNote})`, value: t.free },
    )
  if (training > 0)
    lines.push({ label: fill(t.trainingLine, { n: selection.trainingHours }), value: money(training) })
  if (selection.care !== "none")
    lines.push({
      label: `${t.care[selection.care][0]}, ${selection.prepaid ? t.prepaidLine : t.monthlyLine}`,
      value: selection.prepaid ? fill(t.perYear, { x: money(yearly) }) : fill(t.perMonth, { x: money(monthly) }),
    })
  return lines
}

export function rateNote(t: Content, language: string, currency: Currency) {
  if (currency === "PLN") return null
  return fill(t.rateNote, {
    c: currency,
    d: new Date(`${RATE_DATE}T12:00:00Z`).toLocaleDateString(language, { timeZone: "UTC" }),
    r: CURRENCIES[currency].rate.toLocaleString(language, { minimumFractionDigits: 4 }),
  })
}

export const estimateHeading = (selection: Selection) => (selection.start === "existing" ? "DSpace" : "DSpace 10")

export function estimateText(selection: Selection, t: Content, language: string, currency: Currency) {
  const { oneOff, yearly, firstYear } = calculate(selection, currency)
  const { money, range } = formatter(language, currency)
  const note = rateNote(t, language, currency)
  return [
    `${estimateHeading(selection)}: ${t.estimate}`,
    "",
    ...estimateLines(selection, t, language, currency).map(({ label, value }) => `- ${label}: ${value}`),
    "",
    `${t.oneOff}: ${range(oneOff)}`,
    ...(yearly > 0 ? [`${t.careYearly}: ${money(yearly)}`] : []),
    `${t.total}: ${range(firstYear)}`,
    "",
    t.legalShort,
    // Net amounts, taxes and changes of prices.
    t.legal[3],
    ...(note ? [note] : []),
    absoluteUrl(language, "/cennik"),
  ].join("\n")
}

// The calculator's state in a URL query, so another page (the implementation questionnaire)
// can open it with a scope already filled in: /cennik?start=new&migration=export&options=orcid,doi
// &training=8&care=basic#kalkulator. Unknown values are dropped, so a stale or edited link
// cannot break the page.
export function selectionToQuery(selection: Selection) {
  const query = new URLSearchParams({ start: selection.start, migration: selection.migration })
  if (selection.options.length > 0) query.set("options", selection.options.join(","))
  if (selection.trainingHours > 0) query.set("training", String(selection.trainingHours))
  if (selection.care !== "none") query.set("care", selection.care)
  if (selection.prepaid) query.set("prepaid", "1")
  return query.toString()
}

export function selectionFromQuery(query: URLSearchParams): Selection | null {
  const start = STARTS.find((id) => id === query.get("start"))
  if (!start) return null
  const migration = MIGRATIONS.find((item) => item.id === query.get("migration") && offered(item, start))?.id ?? "none"
  const wanted = (query.get("options") ?? "").split(",")
  const options = OPTIONS.filter((option) => wanted.includes(option.id) && offered(option, start)).map(({ id }) => id)
  // One DOI provider only: DataCite wins when both come.
  const doi = options.includes("doi") ? options.filter((id) => id !== "crossref") : options
  const hours = Number.parseInt(query.get("training") ?? "0", 10)
  const trainingHours = Number.isFinite(hours) ? Math.min(Math.max(hours, 0), TRAINING_MAX) : 0
  const care = CARE.find((item) => item.id === query.get("care"))?.id ?? "none"
  return { start, migration, options: doi, trainingHours, care, prepaid: query.get("prepaid") === "1" }
}

// Initial state of the calculator: the basic installation only.
export const MINIMAL: Selection = { start: "new", migration: "none", options: [], trainingHours: 0, care: "none", prepaid: false }
const WITH_CARE: Selection = { ...MINIMAL, care: "basic" }
// LoCloud Collections no longer runs, so the examples count a system with a data export.
const WITH_MIGRATION: Selection = { ...WITH_CARE, migration: "export" }
// Example scope: a university moving its repository, with all the integrations.
const EXAMPLE: Selection = { ...WITH_MIGRATION, options: ["m365", "orcid", "doi", "openaire", "bpp"] }
const FULL: Selection = {
  ...EXAMPLE,
  options: OPTIONS.filter((option) => offered(option, "new") && option.id !== "crossref").map(({ id }) => id),
  care: "extended",
}
// Add-ons to a running DSpace: AI assistant and National Library descriptors.
const ADD_ONS: Selection = { ...MINIMAL, start: "existing", options: ["mcp", "dbn"] }

// The dspace-plain interface in front of a running DSpace.
const FASTER: Selection = { ...MINIMAL, start: "existing", options: ["speed"] }

// A running DSpace 7, 8 or 9 upgraded to DSpace 10.
const UPGRADE: Selection = { ...MINIMAL, start: "existing", migration: "upgrade" }

/** Examples above the calculator, in the order of `examples` in content.ts. */
export const EXAMPLES: Selection[] = [UPGRADE, ADD_ONS, FASTER, MINIMAL, WITH_CARE, WITH_MIGRATION, EXAMPLE, FULL]

// Our free DSpace tools, in the order of the /pobierz page: the anchor of each one there and the
// key of its name in translations (nav, else experience).
export const PRODUCTS = [
  { id: "dspace-iplweb", name: "toolDspace" },
  { id: "dspace-plain-frontend", name: "plainTitle" },
  { id: "dspace-dbn", name: "toolDbn" },
  { id: "dspace-mcp", name: "toolMcp" },
  { id: "dspace-skills", name: "toolSkills" },
]
