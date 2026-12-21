// Language routing. Every language has its own URLs, so search engines index
// each one: Polish (the default) lives at the root (/cennik), the others under a
// prefix (/fr/cennik). middleware.ts maps root URLs to app/[lang] with lang=pl.

export const LANGUAGES = ["pl", "en", "de", "fr", "uk"] as const
export type Language = (typeof LANGUAGES)[number]
export const DEFAULT_LANGUAGE: Language = "pl"
export const SITE_URL = "https://dspace.iplweb.pl"

// The site's name in search results (Google reads it from WebSite on the home
// page). The brand alone ("IPLweb") says nothing to someone who searched for
// DSpace, so the name says what the site is about.
export const SITE_NAME: Record<"pl" | "en" | "de" | "fr" | "uk", string> = {
  pl: "Repozytoria DSpace · IPLweb",
  en: "DSpace repositories · IPLweb",
  de: "DSpace-Repositorien · IPLweb",
  fr: "Dépôts DSpace · IPLweb",
  uk: "Репозитарії DSpace · IPLweb",
}

// Set when the visitor picks a language, so the root URLs stop redirecting them.
export const LANGUAGE_COOKIE = "lang"

export const isLanguage = (value: string | undefined): value is Language =>
  (LANGUAGES as readonly string[]).includes(value ?? "")

// Pages whose address is not Polish in the other languages: the Polish path
// (= the app route, app/[lang]/pobierz) → the path in every other language.
// middleware.ts serves the local path from the route and redirects the other.
export const LOCAL_PATHS: Record<string, string> = {
  "/pobierz": "/download",
  "/problemy": "/known-issues",
}
const ROUTE_PATHS: Record<string, string> = Object.fromEntries(
  Object.entries(LOCAL_PATHS).map(([route, local]) => [local, route]),
)

// "/download" → "/pobierz": the app route of a page, whatever language the path is in.
export const routePath = (path: string) => ROUTE_PATHS[path] ?? path

// "/cennik" in a language → the URL path of that page.
export function localePath(language: string, path: string) {
  const route = routePath(path)
  if (language === DEFAULT_LANGUAGE || !isLanguage(language)) return route
  const local = LOCAL_PATHS[route] ?? route
  return local === "/" ? `/${language}` : `/${language}${local}`
}

// A browser URL path → its language and the page's route path, without the prefix.
export function splitLocale(pathname: string): { language: Language; path: string } {
  const [, first, ...rest] = pathname.split("/")
  if (isLanguage(first) && first !== DEFAULT_LANGUAGE) return { language: first, path: routePath(`/${rest.join("/")}`) }
  return { language: DEFAULT_LANGUAGE, path: routePath(pathname || "/") }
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
  uk: "uk_UA",
}

// hreflang codes.
export const HREFLANG = Object.fromEntries(LANGUAGES.map((l) => [l, l])) as Record<Language, string>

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
