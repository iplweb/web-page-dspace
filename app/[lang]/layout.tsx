import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"

import "../globals.css"
import { isLanguage, LANGUAGES, SITE_URL } from "@/lib/i18n"
import { LanguageProvider } from "@/lib/language-context"
import { SiteNav } from "@/components/site-nav"
import { Analytics } from "@vercel/analytics/react"

import { geist, inter, jetbrainsMono } from "@/lib/fonts"

const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "DSpace · IPLweb", template: "%s | IPLweb" },
  authors: [{ name: "Michał Pasternak" }],
  creator: "Michał Pasternak",
  publisher: "IPL Michał Pasternak",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-video-preview": -1, "max-image-preview": "large", "max-snippet": -1 },
  },
}

// Every language is built ahead of time; any other first segment is not a language.
export const dynamicParams = false
export const generateStaticParams = () => LANGUAGES.map((lang) => ({ lang }))

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export const metadata = BASE_METADATA

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLanguage(lang)) notFound()
  return (
    <html lang={lang} className={`${inter.variable} ${geist.variable} ${jetbrainsMono.variable} antialiased`}>
      <body>
        <Script
          defer
          data-domain="dspace.iplweb.pl"
          src="https://plausible.io/js/script.hash.outbound-links.js"
          strategy="afterInteractive"
        />
        <LanguageProvider language={lang}>
          <SiteNav />
          {children}
          <Analytics />
        </LanguageProvider>
      </body>
    </html>
  )
}
