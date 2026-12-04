"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { Reveal } from "./scroll-animation"

export function ExperienceSection() {
  const { language } = useLanguage()
  const t = translations[language]?.experience ?? translations.en.experience

  const projects: { name: string; description: string; links: { label: string; href: string }[]; older?: boolean }[] = [
    {
      name: "iplweb/dspace-mcp",
      description: t.mcpRemoteDescription,
      links: [{ label: "GitHub", href: "https://github.com/iplweb/dspace-mcp" }],
    },
    {
      name: "dspace-mcp",
      older: true,
      description: t.mcpDescription,
      links: [
        { label: "PyPI", href: "https://pypi.org/project/dspace-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/dspace-mcp" },
      ],
    },
    {
      name: "dspace-mcp-write",
      older: true,
      description: t.mcpWriteDescription,
      links: [
        { label: "PyPI", href: "https://pypi.org/project/dspace-mcp-write/" },
        { label: "GitHub", href: "https://github.com/mpasternak/dspace-mcp-write" },
      ],
    },
    {
      name: "dspace-installer",
      older: true,
      description: t.description,
      links: [{ label: "GitHub", href: "https://github.com/mpasternak/dspace-installer/" }],
    },
    {
      name: "dspace-angular",
      description: t.angularDescription,
      links: [{ label: "GitHub", href: "https://github.com/mpasternak/dspace-angular-wsbnlu/tree/wsbnlu-9.1" }],
    },
    {
      name: "oai-pmh-mcp",
      description: t.oaiPmhDescription,
      links: [
        { label: "PyPI", href: "https://pypi.org/project/oai-pmh-mcp/" },
        { label: "GitHub", href: "https://github.com/mpasternak/oai-pmh-mcp" },
      ],
    },
  ]

  const current = projects.filter((project) => !project.older)
  const older = projects.filter((project) => project.older)

  const renderProject = (project: (typeof projects)[number]) => (
    <li
      key={project.name}
      className="grid gap-3 border-b border-rule py-7 first:border-t md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)] md:gap-8"
    >
      <h3 className="font-mono text-sm font-medium text-ink">{project.name}</h3>
      <div>
        <p className="max-w-[70ch] text-sm leading-relaxed text-ink-2">{project.description}</p>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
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
    <section id="experience" className="border-t border-rule py-20 sm:py-28">
      <div className="container mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{t.title}</h2>
        </Reveal>

        <Reveal>
          <ul className="mt-12">{current.map(renderProject)}</ul>
          {/* Earlier tools stay listed but folded away under the current ones. */}
          <details className="group mt-8">
            <summary className="label-mono cursor-pointer list-none text-ink-muted hover:text-ink [&::-webkit-details-marker]:hidden">
              <span className="inline-block transition-transform group-open:rotate-90" aria-hidden="true">
                ›
              </span>{" "}
              {t.olderProjects} ({older.length})
            </summary>
            <ul className="mt-4">{older.map(renderProject)}</ul>
          </details>
        </Reveal>
      </div>
    </section>
  )
}
