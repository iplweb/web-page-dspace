"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { smoothScrollTo } from "@/lib/scroll-utils"
import { isPlainClick } from "@/components/booking-link"

// "On this page": the home page's sections as anchor links, and the pages
// people look for next (prices, calculator, questionnaire). Plain links help
// search engines show "Jump to" links and sitelinks under the result.
const SECTIONS: [id: string, key: string][] = [
  ["services", "services"],
  ["timeline", "timeline"],
  ["ai-connection", "connectAi"],
  ["reports", "reports"],
  ["data-completion", "dataCompletion"],
  ["case-studies", "caseStudies"],
  ["experience", "experience"],
  ["about", "bio"],
  ["contact", "contact"],
]
const PAGES: [path: string, key: string][] = [
  ["/cennik", "pricing"],
  ["/cennik#kalkulator", "calculator"],
  ["/kwestionariusz", "questionnaire"],
  ["/wymagania", "requirements"],
  ["/pobierz", "download"],
]

export function PageContents() {
  const { language, href } = useLanguage()
  const nav = (translations[language] ?? translations.en).nav
  const label = (key: string) => nav[key] ?? translations.en.nav[key]
  const pill = "rounded-full border px-3 py-1.5 text-sm transition-colors duration-200 hover:border-cobalt hover:text-cobalt"
  const link = `${pill} border-rule-2 text-ink-2`

  return (
    <nav aria-labelledby="page-contents" className="pb-12">
      <div className="container mx-auto px-4">
        <p id="page-contents" className="label-mono text-ink-muted">
          {label("onThisPage")}
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SECTIONS.map(([id, key]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(event) => {
                  if (!isPlainClick(event)) return
                  event.preventDefault()
                  smoothScrollTo(id)
                  history.replaceState(null, "", `#${id}`)
                }}
                className={link}
              >
                {label(key)}
              </a>
            </li>
          ))}
          {PAGES.map(([path, key]) => {
            const [page, hash] = path.split("#")
            return (
              <li key={path}>
                <Link href={href(page) + (hash ? `#${hash}` : "")} className={`${pill} border-cobalt/40 font-medium text-cobalt`}>
                  {label(key)} →
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
