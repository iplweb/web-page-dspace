"use client"

import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"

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

  return (
    <footer className="border-t border-rule py-8">
      <div className="container mx-auto px-4">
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
