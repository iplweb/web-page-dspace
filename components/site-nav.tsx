"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { LanguageSwitcher } from "@/components/language-switcher"
import { smoothScrollTo } from "@/lib/scroll-utils"

// Nav items → section id(s). One entry may span several adjacent sections
// (e.g. "Reports & profiles" covers both researcher-profile and reports).
const NAV_ITEMS: { key: string; ids: string[] }[] = [
  { key: "services", ids: ["services"] },
  { key: "connectAi", ids: ["ai-connection"] },
  { key: "reports", ids: ["reports", "researcher-profile"] },
  { key: "dataCompletion", ids: ["data-completion"] },
  { key: "experience", ids: ["experience"] },
]

const ALL_IDS = NAV_ITEMS.flatMap((item) => item.ids)

export function SiteNav() {
  const { language } = useLanguage()
  const nav = (translations[language] ?? translations.en).nav ?? translations.en.nav
  const bookCall =
    (translations[language] ?? translations.en).contact?.bookMeeting ?? translations.en.contact.bookMeeting
  const [activeId, setActiveId] = useState<string>("")
  const [mobileOpen, setMobileOpen] = useState(false)

  // Scroll spy: active section = the last one whose top has scrolled just
  // under the fixed bar. Throttled with requestAnimationFrame.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const offset = 100
      let current = ""
      for (const id of ALL_IDS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) current = id
      }
      setActiveId(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  const scrollToTop = () => {
    setMobileOpen(false)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNavClick = (ids: string[]) => {
    setMobileOpen(false)
    smoothScrollTo(ids[0])
  }

  const isActive = (ids: string[]) => ids.includes(activeId)

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="container mx-auto px-4 h-14 sm:h-16 flex items-center justify-between gap-3">
        <button onClick={scrollToTop} className="flex items-center gap-2 shrink-0" aria-label="iplweb">
          <Image src="/images/design-mode/ipl_only_ipl_logo_ifirma_male.png" alt="iplweb" width={120} height={40} className="h-7 sm:h-8 w-auto" />
        </button>

        <div className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.ids)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                isActive(item.ids)
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              }`}
            >
              {nav[item.key]}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => handleNavClick(["contact"])}
            className="hidden sm:inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            {bookCall}
          </button>
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-border bg-background/80 text-foreground"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-md">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.ids)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.ids)
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                }`}
              >
                {nav[item.key]}
              </button>
            ))}
            <button
              onClick={() => handleNavClick(["contact"])}
              className="mt-1 text-center px-3 py-2.5 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {bookCall}
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
