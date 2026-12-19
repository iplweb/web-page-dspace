// Questionnaire structure, shared by all languages. Labels live in content.ts.
// The form is a wizard: one step at a time. The first step picks the
// institution type, which decides what the later steps ask and suggest.

// `when`: the field (or option) is asked only if another field's answer is one of `is`.
export type When = { field: string; is: string[] }

type Base = {
  id: string
  when?: When
  // A page of the site linked under the field, e.g. "/wymagania".
  link?: string
  // Show the "open the pricing calculator" card next to the field.
  calculator?: boolean
}

export type Field =
  | (Base & { kind: "text" | "email" | "tel" | "date" | "textarea"; required?: boolean })
  | (Base & {
      kind: "radio" | "checkbox"
      options: string[]
      // An option shown only for some institution types (or other answers).
      // While that field is unanswered, the option is shown.
      optionWhen?: Record<string, When>
      // Checkbox answers ticked in advance for an institution type.
      defaults?: Record<string, string[]>
      // A note shown under the options when one of them is chosen:
      // option → key in content.ts `notices`.
      notices?: Record<string, string>
      required?: never
    })

export type Step = { id: string; fields: Field[] }

export type Answers = Record<string, string | string[]>

// In a checkbox list these answers exclude all the others.
export const EXCLUSIVE_OPTIONS = ["unknown"]
// Answers that exclude each other: one repository uses one DOI provider (as in the calculator).
export const RIVAL_OPTIONS = [["doi", "crossref"]]

export const INSTITUTION_TYPES = ["tUniversity", "tInstitute", "tMuseum", "tArchive", "tLibrary", "tOther"]

const only = (...types: string[]): When => ({ field: "instType", is: types })
const UNIVERSITY = only("tUniversity")
const ACADEMIC = only("tUniversity", "tInstitute")
const HERITAGE = only("tMuseum", "tArchive", "tLibrary", "tOther")
const forAll = (ticked: string[]) => Object.fromEntries(INSTITUTION_TYPES.map((type) => [type, ticked]))
const HAS_SYSTEM: When = { field: "hasRepo", is: ["dspace", "otherSystem"] }

// Supported DSpace lines, as the "known issues" page states them: fixes come
// for 8.x, 9.x and 10.x only.
const DSPACE_NOTICES = { v9: "supported", v8: "supported", v7: "unsupported", v6: "unsupported", v5: "unsupported" }

export const STEPS: Step[] = [
  {
    id: "institution",
    fields: [{ id: "instType", kind: "radio", options: INSTITUTION_TYPES }],
  },
  {
    id: "current",
    fields: [
      { id: "hasRepo", kind: "radio", options: ["none", "dspace", "otherSystem"] },
      {
        id: "dspaceVersion",
        kind: "radio",
        options: ["v10", "v9", "v8", "v7", "v6", "v5", "unknown"],
        when: { field: "hasRepo", is: ["dspace"] },
        notices: DSPACE_NOTICES,
      },
      { id: "currentSystem", kind: "text", when: { field: "hasRepo", is: ["otherSystem"] } },
      { id: "currentUrl", kind: "text", when: HAS_SYSTEM },
      { id: "legacy", kind: "radio", options: ["replace", "alongside", "notDecided"], when: { field: "hasRepo", is: ["otherSystem"] } },
      { id: "items", kind: "radio", options: ["lt1k", "k1to10", "k10to50", "gt50k", "unknown"] },
      { id: "files", kind: "radio", options: ["lt50", "g50to500", "gt500", "unknown"] },
      { id: "largestFile", kind: "radio", options: ["fLt50", "f50to500", "f500to2g", "fGt2g", "unknown"] },
    ],
  },
  {
    id: "collection",
    fields: [
      {
        id: "types",
        kind: "checkbox",
        options: ["articles", "books", "theses", "doctorates", "data", "teaching", "journals", "heritage", "archival", "photos", "objects", "av", "otherType"],
        optionWhen: {
          theses: UNIVERSITY,
          doctorates: ACADEMIC,
          teaching: UNIVERSITY,
          data: only("tUniversity", "tInstitute", "tOther"),
          archival: HERITAGE,
          photos: HERITAGE,
          objects: only("tMuseum"),
        },
      },
      { id: "licenses", kind: "checkbox", options: ["ccBy", "ccOther", "cc0", "ownTerms", "allRights"] },
      { id: "embargo", kind: "radio", options: ["yes", "no"] },
      { id: "personalData", kind: "radio", options: ["yes", "no"] },
      { id: "depositors", kind: "radio", options: ["authors", "staff", "both"] },
      { id: "approval", kind: "radio", options: ["yes", "no"], when: { field: "depositors", is: ["authors", "both"] } },
      { id: "editors", kind: "radio", options: ["e1to2", "e3to10", "eGt10"] },
    ],
  },
  {
    id: "visibility",
    fields: [
      {
        id: "visibility",
        kind: "checkbox",
        options: ["scholar", "openaire", "doi", "crossref", "fbc", "europeana"],
        defaults: {
          tUniversity: ["scholar", "openaire", "doi"],
          tInstitute: ["scholar", "openaire", "doi"],
          tMuseum: ["fbc", "europeana"],
          tArchive: ["fbc", "europeana"],
          tLibrary: ["fbc", "europeana"],
        },
      },
      {
        id: "extras",
        kind: "checkbox",
        options: ["orcid", "polon", "bpp", "dbn", "stats", "ai", "speed", "training"],
        // dspace-plain goes in front of a DSpace that already runs.
        optionWhen: { orcid: ACADEMIC, polon: UNIVERSITY, bpp: ACADEMIC, speed: { field: "hasRepo", is: ["dspace"] } },
        defaults: { tUniversity: ["orcid", "polon"], tInstitute: ["orcid"] },
      },
      { id: "uiLanguages", kind: "checkbox", options: ["langPl", "langEn", "langUk", "langDe", "langOther"], defaults: forAll(["langPl", "langEn"]) },
      { id: "metaLanguages", kind: "checkbox", options: ["langPl", "langEn", "langUk", "langRu", "langDe", "langOther"], defaults: forAll(["langPl"]) },
      { id: "brandBook", kind: "radio", options: ["yes", "no"] },
      { id: "lookRefs", kind: "textarea" },
      { id: "wcagAudit", kind: "radio", options: ["auditInternal", "auditIpl", "auditExternal", "notApplicable", "unknown"] },
    ],
  },
  {
    id: "upkeep",
    fields: [
      { id: "maintainer", kind: "radio", options: ["iplCare", "itDept", "shared", "notDecided"] },
      { id: "backups", kind: "radio", options: ["itDept", "ipl", "provider", "unknown"], when: { field: "maintainer", is: ["itDept", "shared", "notDecided"] } },
      { id: "updates", kind: "radio", options: ["itDept", "ipl", "unknown"], when: { field: "maintainer", is: ["itDept", "shared", "notDecided"] } },
      { id: "hosting", kind: "radio", options: ["own", "cloud", "iplHosting", "unknown"] },
      { id: "serverSpec", kind: "radio", options: ["specKnown", "unknown"], when: { field: "hosting", is: ["own", "cloud"] }, link: "/wymagania" },
      { id: "serverSpecDetails", kind: "textarea", when: { field: "serverSpec", is: ["specKnown"] } },
      { id: "itTeam", kind: "radio", options: ["yes", "no", "unknown"], when: { field: "hosting", is: ["own", "cloud"] } },
      { id: "login", kind: "checkbox", options: ["local", "m365", "google", "ldap", "federation", "unknown"] },
      { id: "domain", kind: "text" },
    ],
  },
  {
    id: "timing",
    fields: [
      { id: "launchWhen", kind: "radio", options: ["urgent", "asap", "byDate", "months", "flexible"], notices: { urgent: "urgent" } },
      { id: "launchDate", kind: "date", when: { field: "launchWhen", is: ["byDate"] } },
      { id: "launchFirm", kind: "radio", options: ["yes", "no"], when: { field: "launchWhen", is: ["byDate"] } },
      {
        id: "budgetRange",
        kind: "radio",
        options: ["b10", "b10to25", "b25to50", "b50to100", "bGt100", "unknown", "noSay"],
        calculator: true,
      },
      { id: "invoiceYear", kind: "radio", options: ["yearCurrent", "yearNext", "yearAny"] },
      { id: "funding", kind: "radio", options: ["ownBudget", "grant", "unknown", "noSay"] },
      { id: "procurement", kind: "radio", options: ["direct", "rfq", "tender", "unknown"] },
      { id: "contractParty", kind: "text" },
      { id: "ownContract", kind: "radio", options: ["yes", "no", "unknown"], notices: { yes: "attachContract" } },
    ],
  },
  {
    id: "contact",
    fields: [
      { id: "name", kind: "text", required: true },
      { id: "person", kind: "text", required: true },
      { id: "email", kind: "email", required: true },
      { id: "phone", kind: "tel" },
      { id: "role", kind: "radio", options: ["library", "it", "management", "project", "other"] },
      { id: "notes", kind: "textarea" },
    ],
  },
]

const matches = (when: When | undefined, answers: Answers) => !when || when.is.includes(String(answers[when.field] ?? ""))

export const isAsked = (field: Field, answers: Answers) => matches(field.when, answers)

// Options of a radio or checkbox field shown for the current answers.
export function visibleOptions(field: Field, answers: Answers) {
  if (field.kind !== "radio" && field.kind !== "checkbox") return []
  return field.options.filter((option) => {
    const when = field.optionWhen?.[option]
    return !when || !answers[when.field] || matches(when, answers)
  })
}

// The note for the chosen option of a field, if it has one.
export function noticeKey(field: Field, answers: Answers) {
  if (field.kind !== "radio" || !field.notices) return ""
  return field.notices[String(answers[field.id] ?? "")] ?? ""
}

const sameSet = (a: string[], b: string[]) => a.length === b.length && a.every((x) => b.includes(x))

// Answers after picking an institution type. Suggested ticks follow the new
// type, unless the visitor has changed them from the old type's suggestion.
export function withInstitutionType(answers: Answers, type: string): Answers {
  const next: Answers = { ...answers, instType: type }
  const previous = String(answers.instType ?? "")
  for (const step of STEPS)
    for (const field of step.fields) {
      if (field.kind !== "checkbox" || !field.defaults) continue
      const current = answers[field.id] as string[] | undefined
      const untouched = current === undefined || sameSet(current, field.defaults[previous] ?? [])
      if (untouched) next[field.id] = field.defaults[type] ?? []
    }
  return next
}
