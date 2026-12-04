"use client"

import Link from "next/link"
import { Footer } from "@/components/footer"
import { useLanguage } from "@/lib/language-context"

const TEXT: Record<string, { title: string; body: string; home: string }> = {
  pl: { title: "Nie ma takiej strony", body: "Adres może być nieaktualny albo zawierać literówkę.", home: "Strona główna" },
  en: { title: "Page not found", body: "The address may be out of date or contain a typo.", home: "Home page" },
}

export default function NotFound() {
  const { language, href } = useLanguage()
  const t = TEXT[language] ?? TEXT.en
  return (
    <>
      <main className="min-h-[60vh] bg-background pt-36 pb-20">
        <div className="container mx-auto max-w-2xl px-4">
          <h1 className="text-3xl font-semibold text-ink">{t.title}</h1>
          <p className="mt-4 text-ink-2">{t.body}</p>
          <Link href={href("/")} className="btn-cobalt mt-8 inline-flex px-4 py-3 text-sm">
            {t.home}
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
