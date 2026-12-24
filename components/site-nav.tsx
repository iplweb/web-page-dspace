"use client"

import type React from "react"
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { ChevronDown, Menu, X } from "lucide-react"
import { useLanguage } from "@/lib/language-context"
import { splitLocale } from "@/lib/i18n"
import { translations } from "@/lib/translations"
import { LanguageSwitcher } from "@/components/language-switcher"
import { smoothScrollTo } from "@/lib/scroll-utils"
import { bookingUrl, isPlainClick, useBookingDialog } from "@/components/booking-link"

// An item either scrolls to home-page section(s) or opens a separate page.
// One item may span several adjacent sections (e.g. "Reports & profiles").
// `languages`: show the item only in these site languages. `name`: a fixed
// label (a project name) instead of a translation; `hash`: an anchor on the page.
// `section`: a translation key; a group's items are shown under section headings.
export type NavItem = { key: string; ids?: string[]; path?: string; hash?: string; name?: string; languages?: string[]; section?: string }
export type NavGroup = { key: string; items: NavItem[] }

// What we sell, the free tools to try, the downloads, then about me.
export const GROUPS: NavGroup[] = [
  {
    // What we do and what it costs, each part under its own heading.
    key: "groupOffer",
    items: [
      { key: "services", ids: ["services"], section: "groupDeployment" },
      // Service pages, Polish only (PAGE_LANGUAGES in lib/seo.ts).
      { key: "support", path: "/wsparcie", languages: ["pl"], section: "groupDeployment" },
      { key: "upgrade", path: "/aktualizacja-dspace", languages: ["pl"], section: "groupDeployment" },
      { key: "researchData", path: "/repozytorium-danych-badawczych", languages: ["pl"], section: "groupDeployment" },
      { key: "timeline", ids: ["timeline"], section: "groupDeployment" },
      { key: "requirements", path: "/wymagania", section: "groupDeployment" },
      // The tenders page is Polish only: it is about Polish public procurement.
      { key: "tenders", path: "/przetargi", languages: ["pl"], section: "groupDeployment" },
      { key: "pricing", path: "/cennik", section: "sectionPricing" },
      { key: "calculator", path: "/cennik", hash: "kalkulator", section: "sectionPricing" },
      { key: "questionnaire", path: "/kwestionariusz", section: "sectionPricing" },
    ],
  },
  {
    // Checks of a repository, the known DSpace issues and the AI tools.
    key: "groupTools",
    items: [
      { key: "scholarCheck", path: "/google-scholar", languages: ["pl"], section: "sectionCheck" },
      { key: "scholarRecordCheck", path: "/google-scholar/rekord", languages: ["pl"], section: "sectionCheck" },
      // Written in four languages (ISSUES_LANGUAGES in lib/seo.ts).
      { key: "knownIssues", path: "/problemy", languages: ["pl", "en", "de", "fr"], section: "sectionDspace" },
      { key: "connectAi", ids: ["ai-connection"], section: "groupAi" },
      { key: "reports", ids: ["reports", "researcher-profile"], section: "groupAi" },
      { key: "dataCompletion", ids: ["data-completion"], section: "groupAi" },
    ],
  },
  {
    // What can be downloaded; each opens its description on /pobierz, /download…
    key: "download",
    items: [
      { key: "toolDspace", path: "/pobierz" },
      { key: "toolMcp", path: "/pobierz", hash: "dspace-mcp" },
      { key: "toolOaiPmh", path: "/pobierz", hash: "oai-pmh-mcp" },
      { key: "toolSkills", path: "/pobierz", hash: "dspace-skills" },
      { key: "toolZ3950", path: "/pobierz", hash: "z3950-mcp" },
      { key: "toolOjs", path: "/pobierz", hash: "ojs-mcp" },
      { key: "toolDbn", path: "/pobierz", hash: "dspace-dbn" },
    ],
  },
  {
    key: "groupAbout",
    items: [
      { key: "caseStudies", ids: ["case-studies"] },
      { key: "bio", ids: ["about"] },
      { key: "contact", ids: ["contact"] },
    ],
  },
]

// Home-page sections in document order, for the scroll spy.
const SECTION_IDS = [
  "services",
  "timeline",
  "ai-connection",
  "reports",
  "researcher-profile",
  "data-completion",
  "case-studies",
  "experience",
  "about",
  "contact",
]

export function SiteNav() {
  const { language, href } = useLanguage()
  // Path without the language prefix, e.g. "/cennik" also on /fr/cennik.
  const pathname = splitLocale(usePathname()).path
  const router = useRouter()
  const isHome = pathname === "/"
  const nav = (translations[language] ?? translations.en).nav ?? translations.en.nav
  const label = (key: string) => nav[key] ?? translations.en.nav[key]
  const bookCall =
    (translations[language] ?? translations.en).contact?.bookMeeting ?? translations.en.contact.bookMeeting
  // One dialog shared by the desktop and mobile buttons; it lives here (not in
  // the mobile menu) so closing the menu on click doesn't unmount it.
  const [openBooking, bookingDialog] = useBookingDialog({ title: bookCall, language: language })
  const [activeId, setActiveId] = useState<string>("")
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const desktopRef = useRef<HTMLDivElement>(null)

  // Scroll spy + frost-on-scroll, throttled with requestAnimationFrame.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)
      const offset = 100
      let current = ""
      for (const id of SECTION_IDS) {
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

  // Close the open dropdown on a click outside it or on Escape.
  useEffect(() => {
    if (!openGroup) return
    const onPointerDown = (event: PointerEvent) => {
      if (!desktopRef.current?.contains(event.target as Node)) setOpenGroup(null)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      // Return focus to the group button, so keyboard users don't lose their place.
      desktopRef.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav-${openGroup}"]`)?.focus()
      setOpenGroup(null)
    }
    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [openGroup])

  useEffect(() => setOpenGroup(null), [pathname])

  const closeMenus = () => {
    setMobileOpen(false)
    setOpenGroup(null)
  }

  const scrollToTop = () => {
    closeMenus()
    if (!isHome) {
      router.push(href("/"))
      return
    }
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  const handleSectionClick = (ids: string[]) => {
    closeMenus()
    if (!isHome) {
      router.push(`${href("/")}#${ids[0]}`)
      return
    }
    smoothScrollTo(ids[0])
  }

  const handleBookingClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainClick(event)) return
    event.preventDefault()
    closeMenus()
    openBooking()
  }

  const visible = (items: NavItem[]) => items.filter((item) => !item.languages || item.languages.includes(language))

  const isItemActive = (item: NavItem) =>
    item.path ? pathname === item.path && !item.hash : isHome && (item.ids ?? []).includes(activeId)
  const isGroupActive = (group: NavGroup) => group.items.some(isItemActive)

  // Items of a group, with a small heading wherever the section changes.
  const withSections = (items: NavItem[], render: (item: NavItem) => React.ReactNode) =>
    items.flatMap((item, index) => [
      ...(item.section && item.section !== items[index - 1]?.section
        ? [
            <p
              key={`section-${item.section}`}
              className={`px-4 pb-1 text-xs font-medium tracking-wide text-ink-muted uppercase lg:px-4 ${index ? "mt-2 border-t border-rule pt-3" : "pt-1"}`}
            >
              {label(item.section)}
            </p>,
          ]
        : []),
      render(item),
    ])

  const renderItem = (item: NavItem, className: (active: boolean) => string) => {
    const active = isItemActive(item)
    if (item.path) {
      return (
        <Link
          key={item.key}
          href={href(item.path) + (item.hash ? `#${item.hash}` : "")}
          onClick={closeMenus}
          aria-current={active ? "page" : undefined}
          className={item.name ? `${className(active)} font-mono` : className(active)}
        >
          {item.name ?? label(item.key)}
        </Link>
      )
    }
    // A real link (/#services), so search engines see the sections too; on
    // the home page a plain click scrolls smoothly instead.
    const ids = item.ids ?? []
    return (
      <a
        key={item.key}
        href={`${href("/")}#${ids[0]}`}
        onClick={(event) => {
          if (!isPlainClick(event)) return
          event.preventDefault()
          handleSectionClick(ids)
        }}
        className={className(active)}
      >
        {label(item.key)}
      </a>
    )
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 print:hidden transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled || mobileOpen || openGroup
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

        <div ref={desktopRef} className="hidden items-center gap-1 lg:flex">
          {GROUPS.map((group) => {
            const open = openGroup === group.key
            const active = isGroupActive(group)
            return (
              <div key={group.key} className="relative">
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`nav-${group.key}`}
                  onClick={() => setOpenGroup(open ? null : group.key)}
                  className={`flex items-center gap-1 whitespace-nowrap px-3 py-1.5 text-sm font-medium underline-offset-8 transition-colors duration-200 ${
                    active || open
                      ? "text-cobalt" + (active ? " underline decoration-2" : "")
                      : "text-ink-2 hover:text-ink"
                  }`}
                >
                  {label(group.key)}
                  <ChevronDown
                    aria-hidden
                    className={`h-4 w-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {/* Always rendered, only hidden when closed: the links stay in
                    the HTML, so search engines find every page from any page. */}
                <div
                  id={`nav-${group.key}`}
                  className={`absolute top-full left-0 mt-2 min-w-56 flex-col rounded-card border border-rule bg-paper py-2 shadow-lg ${open ? "flex" : "hidden"}`}
                >
                    {withSections(visible(group.items), (item) =>
                      renderItem(
                        item,
                        (itemActive) =>
                          `whitespace-nowrap px-4 py-2.5 text-left text-sm transition-colors duration-200 hover:bg-paper-2 ${
                            itemActive ? "font-medium text-cobalt" : "text-ink-2 hover:text-ink"
                          }`,
                      ),
                    )}
                </div>
              </div>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {/* Wrapper controls visibility — .btn-cobalt sets display and would
              otherwise override the `hidden` utility at equal specificity. */}
          <div className="hidden sm:block">
            <a
              href={bookingUrl(language)}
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--radius-btn)] border border-rule-2 text-ink lg:hidden"
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-paper lg:hidden">
          <div className="container mx-auto flex flex-col px-4 py-3">
            {GROUPS.map((group) => (
              <div key={group.key} className="border-b border-rule py-2 last:border-b-0">
                <p className="px-3 pt-2 pb-1 text-xs font-medium tracking-wide text-ink-muted uppercase">
                  {label(group.key)}
                </p>
                {withSections(visible(group.items), (item) =>
                  renderItem(
                    item,
                    (itemActive) =>
                      `block min-h-11 w-full whitespace-nowrap px-3 py-2.5 text-left text-sm font-medium transition-colors duration-200 ${
                        itemActive ? "text-cobalt" : "text-ink-2 hover:text-ink"
                      }`,
                  ),
                )}
              </div>
            ))}
            <a
              href={bookingUrl(language)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleBookingClick}
              className="btn-cobalt mt-3 px-4 py-2.5 text-sm"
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
