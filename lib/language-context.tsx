"use client"

import { createContext, useCallback, useContext, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { LANGUAGE_COOKIE, localePath, splitLocale } from "@/lib/i18n"

// The language comes from the URL (app/[lang]), so the server renders the page
// in the right language and search engines see every version.
type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
  // Kept for components written when the language was detected in the browser.
  isLanguageReady: boolean
  // "/cennik" → the same page's URL in the current language.
  href: (path: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Google treats plain "pt" as Brazilian; the site uses European Portuguese.
export const googleLanguage = (language: string) => (language === "pt" ? "pt-PT" : language)

export function LanguageProvider({ language, children }: { language: string; children: ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  const setLanguage = useCallback(
    (lang: string) => {
      // Remember the choice for a year, so the root URLs don't redirect by browser language.
      document.cookie = `${LANGUAGE_COOKIE}=${lang}; path=/; max-age=31536000; samesite=lax`
      const { path } = splitLocale(pathname)
      router.push(localePath(lang, path) + window.location.hash)
    },
    [pathname, router],
  )

  const href = useCallback((path: string) => localePath(language, path), [language])

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isLanguageReady: true, href }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
