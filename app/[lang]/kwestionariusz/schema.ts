// Questionnaire structure, shared by all languages. Labels live in content.ts.

// `when`: the field is asked only if another field's answer is one of `is`.
export type When = { field: string; is: string[] }

export type Field =
  | { id: string; kind: "text" | "email" | "tel" | "textarea"; required?: boolean; when?: When }
  | { id: string; kind: "radio" | "checkbox"; options: string[]; required?: never; when?: When }

export type Section = { id: string; fields: Field[] }

const YES_NO = ["yes", "no", "unknown"]

export const SECTIONS: Section[] = [
  {
    id: "institution",
    fields: [
      { id: "name", kind: "text", required: true },
      { id: "person", kind: "text", required: true },
      { id: "email", kind: "email", required: true },
      { id: "phone", kind: "tel" },
      { id: "role", kind: "radio", options: ["library", "it", "management", "other"] },
    ],
  },
  {
    id: "current",
    fields: [
      { id: "hasRepo", kind: "radio", options: ["none", "dspace", "otherSystem"] },
      { id: "currentSystem", kind: "text", when: { field: "hasRepo", is: ["dspace", "otherSystem"] } },
      { id: "currentUrl", kind: "text", when: { field: "hasRepo", is: ["dspace", "otherSystem"] } },
      { id: "items", kind: "radio", options: ["lt1k", "k1to10", "k10to50", "gt50k", "unknown"], when: { field: "hasRepo", is: ["dspace", "otherSystem"] } },
      { id: "files", kind: "radio", options: ["lt50", "g50to500", "gt500", "unknown"], when: { field: "hasRepo", is: ["dspace", "otherSystem"] } },
    ],
  },
  {
    id: "scope",
    fields: [
      {
        id: "scope",
        kind: "checkbox",
        options: ["install", "migration", "upgrade", "branding", "wcag", "sso", "orcid", "doi", "openaire", "stats", "bpp", "ai", "training", "care"],
      },
    ],
  },
  {
    id: "content",
    fields: [
      {
        id: "types",
        kind: "checkbox",
        options: ["articles", "books", "theses", "doctorates", "data", "teaching", "journals", "heritage", "otherType"],
      },
    ],
  },
  {
    id: "server",
    fields: [
      { id: "hosting", kind: "radio", options: ["own", "cloud", "unknown"] },
      { id: "itTeam", kind: "radio", options: YES_NO },
      { id: "domain", kind: "text" },
    ],
  },
  {
    id: "workflow",
    fields: [
      { id: "depositors", kind: "radio", options: ["authors", "libraryStaff", "both"] },
      { id: "approval", kind: "radio", options: YES_NO },
      { id: "embargo", kind: "radio", options: YES_NO },
    ],
  },
  {
    id: "timing",
    fields: [
      { id: "launch", kind: "text" },
      { id: "funding", kind: "radio", options: ["ownBudget", "grant", "unknown"] },
      { id: "procurement", kind: "radio", options: ["direct", "rfq", "tender", "unknown"] },
      { id: "budget", kind: "text" },
    ],
  },
  { id: "notes", fields: [{ id: "notes", kind: "textarea" }] },
]

export type Answers = Record<string, string | string[]>

export const isAsked = (field: Field, answers: Answers) =>
  !field.when || field.when.is.includes(String(answers[field.when.field] ?? ""))
