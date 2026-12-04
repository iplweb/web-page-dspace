"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type LanguageContextType = {
  language: string
  setLanguage: (lang: string) => void
  isLanguageReady: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function detectBrowserLanguage(): string {
  if (typeof window === "undefined") return "en"

  const browserLang = navigator.language.toLowerCase()

  // Map browser language codes to our supported languages
  const langMap: Record<string, string> = {
    en: "en",
    pl: "pl",
    de: "de",
    fr: "fr",
    cs: "cs",
    sk: "sk",
    uk: "uk",
    lv: "lv",
    es: "es",
    pt: "pt",
  }

  // Check exact match first
  if (langMap[browserLang]) return langMap[browserLang]

  // Check language prefix (e.g., 'en-US' -> 'en')
  const langPrefix = browserLang.split("-")[0]
  if (langMap[langPrefix]) return langMap[langPrefix]

  return "en" // Default to English
}

// Google treats plain "pt" as Brazilian; the site uses European Portuguese.
export const googleLanguage = (language: string) => (language === "pt" ? "pt-PT" : language)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<string | null>(null)
  const [isLanguageReady, setIsLanguageReady] = useState(false)

  useEffect(() => {
    // Determine language synchronously on mount
    let finalLanguage = "en"

    if (typeof window !== "undefined") {
      const savedLang = localStorage.getItem("language")
      if (savedLang) {
        finalLanguage = savedLang
      } else {
        finalLanguage = detectBrowserLanguage()
      }
    }

    // Set the language immediately and mark as ready
    setLanguageState(finalLanguage)
    setIsLanguageReady(true)
  }, [])

  // Keep <html lang> in step with the chosen language (WCAG 3.1.1); the server
  // renders "en" because the choice lives in the browser.
  useEffect(() => {
    if (language) document.documentElement.lang = language
  }, [language])

  const setLanguage = (lang: string) => {
    setLanguageState(lang)
    localStorage.setItem("language", lang)
  }

  // Don't render children until language is determined
  if (!isLanguageReady || !language) {
    return null
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isLanguageReady }}>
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
