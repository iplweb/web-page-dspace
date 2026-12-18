// What the Google Scholar check API (private repo iplweb/dspace-scholar-check,
// running on dev.iplweb.pl) streams back: one CheckEvent per line. Keep in
// step with src/checks.ts there.
export type Status = "ok" | "warn" | "fail" | "info"

export type CheckMode = "repository" | "record"

export type StepLink = { label: string; href: string; note?: string; severity?: string; extra?: { label: string; href: string } }

export type ListingLine = { text: string; note?: string; level?: Status }

export type Step = {
  id: string
  title: string
  status: Status
  summary: string
  details?: string[]
  advice?: string[]
  links?: StepLink[]
  listing?: { title: string; lines: ListingLine[] }
  // When a recommendation was made and how fresh its data is.
  stamp?: string
  // The page this step is about (a sample record): its title and address.
  target?: { title?: string; url: string }
  // Google Scholar and Google Search documentation for this step.
  docs?: { label: string; href: string }[]
}

export type Verdict = { status: Status; text: string; counts: Record<Status, number>; scholarSearch?: string }

export type DspaceInfo = { version?: string; major?: number; ui: string; rest?: string }

export type CheckEvent =
  | { type: "progress"; text: string }
  | { type: "step"; step: Step }
  | { type: "done"; verdict: Verdict; dspace: DspaceInfo | null }
  | { type: "error"; message: string }
