"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import { X } from "lucide-react"

const STORAGE_KEY = "cennik-exit-popup"

// Accessing the storage throws a DOMException when the browser blocks site data;
// the pop-up is then limited to once per page view.
function wasShown() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) !== null
  } catch (error) {
    if (error instanceof DOMException) return false
    throw error
  }
}

function rememberShown() {
  try {
    sessionStorage.setItem(STORAGE_KEY, "1")
  } catch (error) {
    if (!(error instanceof DOMException)) throw error
  }
}

/**
 * Pop-up shown once per session when the pointer leaves the window through the top edge,
 * only while `active` (the visitor has an estimate that was not saved yet).
 * Browsers don't allow custom content while a tab is actually being closed.
 */
export function ExitPopup({
  active,
  language,
  title,
  close,
  children,
}: {
  active: boolean
  language: string
  title: string
  close: string
  children: ReactNode
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const shown = useRef(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!active) return
    const onMouseOut = (event: MouseEvent) => {
      // While a button is held the visitor is dragging (e.g. selecting text), not leaving.
      if (event.relatedTarget !== null || event.clientY > 0 || event.buttons !== 0) return
      if (shown.current || wasShown()) return
      // Don't cover the booking overlay.
      if (!dialogRef.current || document.querySelector("dialog[open]")) return
      dialogRef.current.showModal()
      shown.current = true
      rememberShown()
    }
    document.addEventListener("mouseout", onMouseOut)
    return () => document.removeEventListener("mouseout", onMouseOut)
  }, [active])

  if (!mounted) return null

  return createPortal(
    <dialog
      ref={dialogRef}
      lang={language}
      aria-labelledby="exit-popup-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      className="m-auto w-[min(32rem,92vw)] rounded-card border border-rule bg-card p-0 text-ink shadow-2xl backdrop:bg-black/60"
    >
      <div className="relative p-6 sm:p-8">
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={close}
          className="absolute right-3 top-3 rounded-full p-2 text-ink-muted hover:bg-paper-2"
        >
          <X className="h-5 w-5" />
        </button>
        <h2 id="exit-popup-title" className="pr-10 text-2xl font-semibold text-balance">
          {title}
        </h2>
        {children}
      </div>
    </dialog>,
    document.body,
  )
}
