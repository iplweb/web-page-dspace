import { NextResponse, type NextRequest } from "next/server"
import { DEFAULT_LANGUAGE, isLanguage, LANGUAGE_COOKIE, LOCAL_PATHS, localePath, negotiate, routePath } from "@/lib/i18n"

// Polish pages live at the root (/cennik) and are served from app/[lang] with
// lang=pl; other languages have a prefix (/fr/cennik) that maps to it directly.
//
// A person arriving at a root URL with a browser in another language goes to
// that language's version, unless they picked a language before (cookie).
// Crawlers are never redirected, so they index the Polish root pages as they
// are and find the other versions through hreflang links.
// Keep in step with PAGE_LANGUAGES in lib/seo.ts.
const POLISH_ONLY = ["/przetargi", "/google-scholar", "/wsparcie", "/aktualizacja-dspace", "/repozytorium-danych-badawczych"]
// Removed pages → the anchor on the projects list they redirect to.
// /turbo described dspace-turbo-frontend, which is now only listed there.
const RETIRED: [string, string][] = [["/turbo", "dspace-turbo-frontend"]]
// Languages the site no longer has (removed in December 2026). Their old URLs
// are indexed, so they move permanently (301) to the same page in English:
// /es/download → /en/download, /cs/cennik → /en/cennik, /pt → /en.
const DROPPED_LANGUAGES = ["cs", "sk", "lv", "es", "pt"]
const BOT =/bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl
  const first = pathname.split("/")[1]

  if (DROPPED_LANGUAGES.includes(first)) {
    const url = request.nextUrl.clone()
    url.pathname = localePath("en", pathname.slice(first.length + 1) || "/")
    return NextResponse.redirect(url, 301)
  }

  // Old links: /?lang=fr from the earlier sitemap and shared URLs.
  const legacy = searchParams.get("lang")
  if (legacy !== null) {
    const url = request.nextUrl.clone()
    url.searchParams.delete("lang")
    url.pathname = isLanguage(legacy) ? localePath(legacy, pathname) : pathname
    return NextResponse.redirect(url, 308)
  }

  // Pages taken down: their old links lead to the same language's entry on the
  // open-source projects list (/pobierz, /en/download…), in one hop.
  const prefixed = isLanguage(first)
  const page = prefixed ? pathname.slice(first.length + 1) || "/" : pathname
  const retired = RETIRED.find(([path]) => page === path || page.startsWith(`${path}/`))
  if (retired) {
    const url = request.nextUrl.clone()
    url.pathname = localePath(prefixed ? first : DEFAULT_LANGUAGE, "/pobierz")
    url.search = ""
    url.hash = retired[1]
    return NextResponse.redirect(url, 308)
  }

  // /pl/... duplicates the root: one address per page.
  if (first === DEFAULT_LANGUAGE) {
    const url = request.nextUrl.clone()
    url.pathname = pathname.slice(DEFAULT_LANGUAGE.length + 1) || "/"
    return NextResponse.redirect(url, 308)
  }

  if (isLanguage(first)) {
    // Pages with their own address outside Polish (LOCAL_PATHS): /en/pobierz goes
    // to /en/download, which is served from the route (app/[lang]/pobierz).
    const rest = pathname.slice(first.length + 1) || "/"
    if (LOCAL_PATHS[rest]) {
      const url = request.nextUrl.clone()
      url.pathname = localePath(first, rest)
      return NextResponse.redirect(url, 308)
    }
    if (routePath(rest) !== rest) {
      const url = request.nextUrl.clone()
      url.pathname = `/${first}${routePath(rest)}`
      return NextResponse.rewrite(url)
    }
    return NextResponse.next()
  }

  // Pages that exist only in Polish (Polish public procurement) are not redirected.
  const polishOnly = POLISH_ONLY.some((path) => pathname === path || pathname.startsWith(`${path}/`))

  const chosen = request.cookies.get(LANGUAGE_COOKIE)?.value
  const agent = request.headers.get("user-agent") ?? ""
  const preferred = polishOnly
    ? DEFAULT_LANGUAGE
    : isLanguage(chosen)
    ? chosen
    : BOT.test(agent)
      ? DEFAULT_LANGUAGE
      : negotiate(request.headers.get("accept-language"))
  if (preferred !== DEFAULT_LANGUAGE) {
    const url = request.nextUrl.clone()
    url.pathname = localePath(preferred, pathname)
    // Temporary: depends on the visitor, so caches must not keep it.
    const response = NextResponse.redirect(url, 307)
    response.headers.set("Vary", "Accept-Language, Cookie")
    return response
  }

  // /download in Polish is /pobierz.
  if (routePath(pathname) !== pathname) {
    const url = request.nextUrl.clone()
    url.pathname = routePath(pathname)
    return NextResponse.redirect(url, 308)
  }

  const url = request.nextUrl.clone()
  url.pathname = `/${DEFAULT_LANGUAGE}${pathname === "/" ? "" : pathname}`
  const response = NextResponse.rewrite(url)
  response.headers.set("Vary", "Accept-Language, Cookie")
  return response
}

export const config = {
  // Pages only: not Next internals, Vercel scripts, the preview image route, or files with an extension.
  matcher: ["/((?!_next/|_vercel/|api/|og$|.*\\.[^/]+$).*)"],
}
