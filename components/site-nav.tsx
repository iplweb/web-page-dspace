"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Menu, X } from "lucide-react"
import { googleLanguage, useLanguage } from "@/lib/language-context"
import { translations } from "@/lib/translations"
import { LanguageSwitcher } from "@/components/language-switcher"
import { smoothScrollTo } from "@/lib/scroll-utils"
import { BOOKING_URL, isPlainClick, useBookingDialog } from "@/components/booking-link"

// Nav items → section id(s). One entry may span several adjacent sections
// (e.g. "Reports & profiles" covers both researcher-profile and reports).
const NAV_ITEMS: { key: string; ids: string[] }[] = [
  { key: "services", ids: ["services"] },
  { key: "connectAi", ids: ["ai-connection"] },
  { key: "reports", ids: ["reports", "researcher-profile"] },
  { key: "dataCompletion", ids: ["data-completion"] },
  { key: "experience", ids: ["experience"] },
]

// Separate pages, linked after the section anchors.
const PAGES: { key: string; path: string }[] = [
  { key: "pricing", path: "/cennik" },
  { key: "requirements", path: "/wymagania" },
]

const ALL_IDS = NAV_ITEMS.flatMap((item) => item.ids)

export function SiteNav() {
  const { language } = useLanguage()
  const pathname = usePathname()
  const router = useRouter()
  const isHome = pathname === "/"
  const nav = (translations[language] ?? translations.en).nav ?? translations.en.nav
  const bookCall =
    (translations[language] ?? translations.en).contact?.bookMeeting ?? translations.en.contact.bookMeeting
  // One dialog shared by the desktop and mobile buttons; it lives here (not in
  // the mobile menu) so closing the menu on click doesn't unmount it.
  const [openBooking, bookingDialog] = useBookingDialog({ title: bookCall, language: googleLanguage(language) })
  const [activeId, setActiveId] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Scroll spy + frost-on-scroll, throttled with requestAnimationFrame.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)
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
  }, [pathname])

  const scrollToTop = () => {
    setMobileOpen(false)
    if (!isHome) {
      router.push("/")
      return
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleNavClick = (ids: string[]) => {
    setMobileOpen(false)
    if (!isHome) {
      router.push(`/#${ids[0]}`)
      return
    }
    smoothScrollTo(ids[0])
  }

  const handleBookingClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return
    event.preventDefault()
    setMobileOpen(false)
    openBooking()
  }

  const isActive = (ids: string[]) => ids.includes(activeId)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-rule bg-[color-mix(in_oklch,var(--color-paper)_80%,transparent)] backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between gap-3 px-4">
        <button onClick={scrollToTop} className="flex shrink-0 items-center gap-2" aria-label="iplweb">
          <Image
            src="/images/design-mode/ipl_only_ipl_logo_ifirma_male.png"
            alt="iplweb"
            width={120}
            height={40}
            className="h-7 w-auto sm:h-8"
          />
        </button>

        <div className="hidden items-center gap-1 xl:flex">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.ids)}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium underline-offset-8 transition-colors duration-200 ${
                isActive(item.ids)
                  ? "text-cobalt underline decoration-2"
                  : "text-ink-2 hover:text-ink hover:underline hover:decoration-rule-2"
              }`}
            >
              {nav[item.key]}
            </button>
          ))}
          {PAGES.map((page) => (
            <Link
              key={page.key}
              href={page.path}
              aria-current={pathname === page.path ? "page" : undefined}
              className={`whitespace-nowrap px-3 py-1.5 text-sm font-medium underline-offset-8 transition-colors duration-200 ${
                pathname === page.path
                  ? "text-cobalt underline decoration-2"
                  : "text-ink-2 hover:text-ink hover:underline hover:decoration-rule-2"
              }`}
            >
              {nav[page.key]}
            </Link>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Wrapper controls visibility — .btn-cobalt sets display and would
              otherwise override the `hidden` utility at equal specificity. */}
          <div className="hidden sm:block">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookingClick}
              className="btn-cobalt px-4 py-2 text-sm"
            >
              {bookCall}
            </a>
          </div>
          <LanguageSwitcher />
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-btn)] border border-rule-2 text-ink xl:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-rule bg-paper xl:hidden">
          <div className="container mx-auto flex flex-col gap-1 px-4 py-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNavClick(item.ids)}
                className={`min-h-11 whitespace-nowrap px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                  isActive(item.ids) ? "text-cobalt" : "text-ink-2 hover:text-ink"
                }`}
              >
                {nav[item.key]}
              </button>
            ))}
            {PAGES.map((page) => (
              <Link
                key={page.key}
                href={page.path}
                onClick={() => setMobileOpen(false)}
                aria-current={pathname === page.path ? "page" : undefined}
                className={`min-h-11 whitespace-nowrap px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                  pathname === page.path ? "text-cobalt" : "text-ink-2 hover:text-ink"
                }`}
              >
                {nav[page.key]}
              </Link>
            ))}
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookingClick}
              className="btn-cobalt mt-2 px-4 py-2.5 text-sm"
            >
              {bookCall}
            </a>
          </div>
        </div>
      )}
      {bookingDialog}
    </header>
  )
}
