"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { LANGUAGE_COOKIE, LANGUAGES, localePath } from "@/lib/i18n"
import { GROUPS } from "@/components/site-nav"

// Language names in their own language, for links to the other versions.
const LANGUAGE_NAMES: Record<string, string> = { pl: "Polski", en: "English", de: "Deutsch", fr: "Français", uk: "Українська" }

const FOOTER_LINKS = [
  { label: "iplweb.pl", href: "https://iplweb.pl" },
  { label: "dspace-iplweb", href: "https://github.com/iplweb/dspace-iplweb" },
  { label: "dspace-installer", href: "https://github.com/mpasternak/dspace-installer" },
  { label: "dspace-angular", href: "https://github.com/mpasternak/dspace-angular-wsbnlu/tree/wsbnlu-9.1" },
  { label: "dspace-mcp", href: "https://pypi.org/project/dspace-mcp/" },
]

export function Footer() {
  const { language, href } = useLanguage()
  const t = translations[language] ?? translations.en
  const nav = t.nav ?? translations.en.nav
  const label = (key: string) => nav[key] ?? translations.en.nav[key]

  return (
    <footer className="border-t border-rule py-8 print:hidden">
      <div className="container mx-auto px-4">
        {/* Site map: every page and section of the menu as plain links, on every
            page, so visitors and search engines see the whole site. */}
        <nav aria-label={label("siteMap")} className="mb-8 grid gap-8 border-b border-rule pb-8 sm:grid-cols-2 lg:grid-cols-4">
          {GROUPS.map((group) => (
            <div key={group.key}>
              <p className="text-sm font-semibold text-ink">{label(group.key)}</p>
              <ul className="mt-3 space-y-2 text-sm">
                {group.items
                  .filter((item) => !item.languages || item.languages.includes(language))
                  .map((item) => (
                    <li key={item.key}>
                      <Link
                        href={item.path ? href(item.path) + (item.hash ? `#${item.hash}` : "") : `${href("/")}#${item.ids?.[0]}`}
                        className="text-ink-muted transition-colors duration-200 hover:text-ink"
                      >
                        {item.name ?? label(item.key)}
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </nav>
        <p className="mb-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-ink-muted">
          {LANGUAGES.map((l) => (
            <a
              key={l}
              href={localePath(l, "/")}
              hrefLang={l}
              lang={l}
              // Remember the choice, as the language switcher does, so the
              // root URL does not send the visitor back by browser language.
              onClick={() => {
                document.cookie = `${LANGUAGE_COOKIE}=${l}; path=/; max-age=31536000; samesite=lax`
              }}
              aria-current={l === language ? "true" : undefined}
              className={l === language ? "font-medium text-ink" : "transition-colors duration-200 hover:text-ink"}
            >
              {LANGUAGE_NAMES[l]}
            </a>
          ))}
        </p>
        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-muted">
          <span>
            © {new Date().getFullYear()} IPL Michał Pasternak, 20-388 Dominów 115M-2 · NIP 946-228-27-76 ·{" "}
            <a href="mailto:m+dspace@iplweb.pl" className="transition-colors duration-200 hover:text-ink">
              m+dspace@iplweb.pl
            </a>{" "}
            ·{" "}
            <a href={href("/prywatnosc")} className="transition-colors duration-200 hover:text-ink">
              {t.footer.privacy}
            </a>{" "}
            · {t.footer.rights}
          </span>
          {FOOTER_LINKS.map((link) => (
            <span key={link.href} className="flex items-center gap-x-3">
              <span aria-hidden="true">·</span>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap transition-colors duration-200 hover:text-ink"
              >
                {link.label}
              </a>
            </span>
          ))}
        </p>
        <p className="mt-3 text-xs text-ink-muted">{t.footer.trademark}</p>
      </div>
    </footer>
  )
}
