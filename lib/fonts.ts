// Fonts — Geist (display) + Inter (body) + JetBrains Mono (labels/terminal).
// Geist has no Cyrillic; Ukrainian headings fall back to Inter via the
// --font-display stack in globals.css. Inter and JetBrains Mono carry Cyrillic.
import { Inter, Geist, JetBrains_Mono } from "next/font/google"

export const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
})

export const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  weight: ["500", "600", "700"],
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
})

