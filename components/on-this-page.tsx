"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

// "On this page" for a sub-page: links to its own sections (anchors), which
// search engines may show as "Jump to" links under the result.
export function OnThisPage({ items }: { items: [id: string, title: string][] }) {
  const { language } = useLanguage()
  const label = (translations[language] ?? translations.en).nav?.onThisPage ?? translations.en.nav.onThisPage
  return (
    <nav aria-label={label} className="mt-8">
      <p className="label-mono text-ink-muted">{label}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {items.map(([id, title]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              className="rounded-full border border-rule-2 px-3 py-1.5 text-sm text-ink-2 transition-colors duration-200 hover:border-cobalt hover:text-cobalt"
            >
              {title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
