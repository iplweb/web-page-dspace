// Questionnaire answers → the scope of the pricing calculator (/cennik), so "open the calculator"
// at the budget question shows an estimate for what the visitor has already chosen.
//
// Keep in sync with app/[lang]/cennik/pricing.ts: every calculator option, migration and care
// level should have a question here, and every answer that changes the price should reach the
// calculator. The ids below are typed with pricing.ts, so a renamed calculator id fails the build.
// Questionnaire answers the calculator has no price for (yet): POL-on/PBN data.

import { selectionToQuery, type MigrationId, type OptionId, type Selection, MINIMAL } from "../cennik/pricing"
import { localePath } from "@/lib/i18n"
import type { Answers } from "./schema"

// A ticked answer of the questionnaire (field: option) → a calculator add-on.
const OPTION_MAP: { field: string; answer: string; option: OptionId }[] = [
  { field: "visibility", answer: "doi", option: "doi" },
  { field: "visibility", answer: "crossref", option: "crossref" },
  { field: "visibility", answer: "openaire", option: "openaire" },
  { field: "extras", answer: "orcid", option: "orcid" },
  { field: "extras", answer: "bpp", option: "bpp" },
  { field: "extras", answer: "stats", option: "stats" },
  { field: "extras", answer: "ai", option: "mcp" },
  { field: "extras", answer: "dbn", option: "dbn" },
  { field: "extras", answer: "speed", option: "speed" },
  { field: "login", answer: "m365", option: "m365" },
  { field: "wcagAudit", answer: "auditIpl", option: "wcag" },
]

// The questionnaire does not ask for the number of hours: a ticked "training" counts as one day.
export const TRAINING_HOURS = 8

const has = (answers: Answers, field: string, answer: string) => {
  const value = answers[field]
  return Array.isArray(value) ? value.includes(answer) : value === answer
}

export function selectionFromAnswers(answers: Answers): Selection {
  const version = String(answers.dspaceVersion ?? "")
  // DSpace 7–10 is upgraded in place; DSpace 6 and older move to a new installation.
  const running = answers.hasRepo === "dspace" && !["v6", "v5"].includes(version)
  const start = running ? "existing" : "new"
  let migration: MigrationId = "none"
  if (answers.hasRepo === "dspace") migration = running ? (version === "v10" ? "none" : "upgrade") : "dspace"
  if (answers.hasRepo === "otherSystem") migration = /omeka|locloud/i.test(String(answers.currentSystem ?? "")) ? "omeka" : "export"
  const options = [...new Set(OPTION_MAP.filter(({ field, answer }) => has(answers, field, answer)).map(({ option }) => option))]
  const care = ["iplCare", "shared"].includes(String(answers.maintainer ?? "")) ? "basic" : "none"
  return {
    ...MINIMAL,
    start,
    migration,
    options,
    trainingHours: has(answers, "extras", "training") ? TRAINING_HOURS : 0,
    care,
  }
}

export const calculatorHref = (answers: Answers, language: string) =>
  `${localePath(language, "/cennik")}?${selectionToQuery(selectionFromAnswers(answers))}#kalkulator`
