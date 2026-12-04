// Language routing. Every language has its own URLs, so search engines index
// each one: Polish (the default) lives at the root (/cennik), the others under a
// prefix (/fr/cennik). middleware.ts maps root URLs to app/[lang] with lang=pl.

export const LANGUAGES = ["pl", "en", "de", "fr", "cs", "sk", "uk", "lv", "es", "pt"] as const
export type Language = (typeof LANGUAGES)[number]
export const DEFAULT_LANGUAGE: Language = "pl"
export const SITE_URL = "https://dspace.iplweb.pl"

// Set when the visitor picks a language, so the root URLs stop redirecting them.
export const LANGUAGE_COOKIE = "lang"

export const isLanguage = (value: string | undefined): value is Language =>
  (LANGUAGES as readonly string[]).includes(value ?? "")

// "/cennik" in a language → the URL path of that page.
export function localePath(language: string, path: string) {
  if (language === DEFAULT_LANGUAGE || !isLanguage(language)) return path
  return path === "/" ? `/${language}` : `/${language}${path}`
}

// A browser URL path → its language and the path without the prefix.
export function splitLocale(pathname: string): { language: Language; path: string } {
  const [, first, ...rest] = pathname.split("/")
  if (isLanguage(first) && first !== DEFAULT_LANGUAGE) return { language: first, path: `/${rest.join("/")}` }
  return { language: DEFAULT_LANGUAGE, path: pathname || "/" }
}

export const absoluteUrl = (language: string, path: string) => {
  const local = localePath(language, path)
  return local === "/" ? SITE_URL : `${SITE_URL}${local}`
}

// Open Graph locales.
export const OG_LOCALE: Record<Language, string> = {
  pl: "pl_PL",
  en: "en_GB",
  de: "de_DE",
  fr: "fr_FR",
  cs: "cs_CZ",
  sk: "sk_SK",
  uk: "uk_UA",
  lv: "lv_LV",
  es: "es_ES",
  pt: "pt_PT",
}

// hreflang codes: plain "pt" would read as Brazilian to Google.
export const HREFLANG: Record<Language, string> = { ...Object.fromEntries(LANGUAGES.map((l) => [l, l])), pt: "pt-PT" } as Record<
  Language,
  string
>

// Pick the best supported language from an Accept-Language header.
export function negotiate(header: string | null): Language {
  if (!header) return DEFAULT_LANGUAGE
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=")
      return { code: tag.toLowerCase().split("-")[0], q: q ? Number(q) : 1 }
    })
    .sort((a, b) => b.q - a.q)
  const match = ranked.find(({ code }) => isLanguage(code))?.code
  // A language the site doesn't have: English is closer than Polish for most.
  return isLanguage(match) ? match : "en"
}
