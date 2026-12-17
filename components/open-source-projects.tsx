"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

type Project = { id: string; title?: string; name: string; description: string; links: { label: string; href: string }[]; older?: boolean }

// The open source projects other than dspace-iplweb (which /pobierz presents on
// its own), shown on the home page and on /pobierz. Descriptions missing in a
// language fall back to English.
export function OpenSourceProjects() {
  const { language } = useLanguage()
  const t = translations[language]?.experience ?? translations.en.experience
  const text = (key: string): string => t[key] ?? translations.en.experience[key]
  // The plain-language names, shared with the "Download" menu.
  const nav = translations[language]?.nav ?? translations.en.nav
  const title = (key: string): string => nav[key] ?? translations.en.nav[key]

  const projects: Project[] = [
    {
      id: "dspace-plain-frontend",
      title: text("plainTitle"),
      name: "dspace-plain-frontend",
      description: text("plainDescription"),
      links: [
        { label: "GitHub", href: "https://github.com/iplweb/dspace-plain-frontend" },
        { label: text("plainBenchmarks"), href: "https://github.com/iplweb/dspace-plain-frontend/blob/master/docs/benchmarks.md" },
      ],
    },
    {
      // DBN descriptors for any DSpace 10 (built into dspace-iplweb as SUBJECT_DBN)
      id: "dspace-dbn",
      title: text("dbnTitle"),
      name: "dspace-dbn",
      description: text("dbnDescription"),
      links: [
        { label: "GitHub", href: "https://github.com/iplweb/dspace-dbn" },
        { label: text("dbnGuide"), href: language === "pl" ? "https://github.com/iplweb/dspace-dbn/blob/main/README.pl.md" : "https://github.com/iplweb/dspace-dbn#installation" },
      ],
    },
    {
      // A comparative experiment, not a product: it reads the database directly. Archived.
      id: "dspace-turbo-frontend",
      older: true,
      title: text("turboTitle"),
      name: "dspace-turbo-frontend",
      description: text("turboDescription"),
      links: [{ label: "GitHub", href: "https://github.com/iplweb/dspace-turbo-frontend" }],
    },
    {
      id: "dspace-mcp",
      title: title("toolMcp"),
      name: "iplweb/dspace-mcp",
      description: text("mcpRemoteDescription"),
      links: [{ label: "GitHub", href: "https://github.com/iplweb/dspace-mcp" }],
    },
    {
      id: "dspace-mcp-pypi",
      name: "dspace-mcp",
      older: true,
      description: text("mcpDescription"),
      links: [
        { label: "PyPI", href: "https://pypi.org/project/dspace-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/dspace-mcp" },
      ],
    },
    {
      id: "dspace-mcp-write",
      name: "dspace-mcp-write",
      older: true,
      description: text("mcpWriteDescription"),
      links: [
        { label: "PyPI", href: "https://pypi.org/project/dspace-mcp-write/" },
        { label: "GitHub", href: "https://github.com/mpasternak/dspace-mcp-write" },
      ],
    },
    {
      id: "dspace-installer",
      name: "dspace-installer",
      older: true,
      description: text("description"),
      links: [{ label: "GitHub", href: "https://github.com/mpasternak/dspace-installer/" }],
    },
    {
      id: "dspace-angular",
      older: true,
      name: "dspace-angular",
      description: text("angularDescription"),
      links: [{ label: "GitHub", href: "https://github.com/mpasternak/dspace-angular-wsbnlu/tree/wsbnlu-9.1" }],
    },
    {
      id: "oai-pmh-mcp",
      title: title("toolOaiPmh"),
      name: "oai-pmh-mcp",
      description: text("oaiPmhDescription"),
      links: [
        { label: "PyPI", href: "https://pypi.org/project/oai-pmh-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/oai-pmh-mcp" },
      ],
    },
    {
      id: "dspace-skills",
      title: title("toolSkills"),
      name: "dspace-skills",
      description: text("skillsDescription"),
      links: [{ label: "GitHub", href: "https://github.com/mpasternak/dspace-skills" }],
    },
    {
      id: "z3950-mcp",
      title: title("toolZ3950"),
      name: "z3950-mcp",
      description: text("z3950Description"),
      links: [
        { label: "PyPI", href: "https://pypi.org/project/z3950-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/z3950-mcp" },
      ],
    },
    {
      id: "ojs-mcp",
      title: title("toolOjs"),
      name: "ojs-mcp",
      description: text("ojsDescription"),
      links: [
        { label: "PyPI", href: "https://pypi.org/project/ojs-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/ojs-mcp" },
      ],
    },
  ]

  const current = projects.filter((project) => !project.older)
  const older = projects.filter((project) => project.older)

  const renderProject = (project: Project) => (
    <li
      key={project.name}
      id={project.id}
      className="scroll-mt-24 grid gap-3 border-b border-rule py-7 first:border-t md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-8"
    >
      <div>
        {project.title && <h3 className="font-semibold text-ink">{project.title}</h3>}
        {project.title ? (
          <p className="mt-1 font-mono text-xs text-ink-muted">{project.name}</p>
        ) : (
          <h3 className="font-mono text-sm font-medium text-ink">{project.name}</h3>
        )}
      </div>
      <div>
        <p className="max-w-[70ch] text-sm leading-relaxed text-ink-2">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="label-mono link-quiet whitespace-nowrap"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </li>
  )

  return (
    <>
      <ul>{current.map(renderProject)}</ul>
      {/* Earlier tools stay listed but folded away under the current ones. */}
      <details className="group mt-8">
        <summary className="label-mono cursor-pointer list-none text-ink-muted hover:text-ink [&::-webkit-details-marker]:hidden">
          <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
            ›
          </span>{" "}
          {text("olderProjects")} ({older.length})
        </summary>
        <ul className="mt-4">{older.map(renderProject)}</ul>
      </details>
    </>
  )
}
