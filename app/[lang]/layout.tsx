import type React from "react"
import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Script from "next/script"

import "../globals.css"
import { absoluteUrl, isLanguage, LANGUAGES, SITE_URL } from "@/lib/i18n"
import { LanguageProvider } from "@/lib/language-context"
import { SiteNav } from "@/components/site-nav"
import { Analytics } from "@vercel/analytics/react"

// Fonts — Geist (display) + Inter (body) + JetBrains Mono (labels/terminal).
// Geist has no Cyrillic; Ukrainian headings fall back to Inter via the
// --font-display stack in globals.css. Inter and JetBrains Mono carry Cyrillic.
import { Inter, Geist, JetBrains_Mono } from "next/font/google"

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-inter",
  weight: ["400", "500", "600"],
})

const geist = Geist({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist",
  weight: ["500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
})

const BASE_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "DSpace · IPL", template: "%s | IPL" },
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
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              name: "DSpace Services",
              description: "Expert DSpace consulting and development services",
              url: absoluteUrl(lang, "/"),
              logo: "https://dspace.iplweb.pl/dspace-logo.png",
              image: "https://dspace.iplweb.pl/dspace-logo-blue-yellow-digital-repository.jpg",
              founder: {
                "@type": "Person",
                name: "Michal Pasternak",
                jobTitle: "DSpace Consultant & Developer",
                url: "https://dspace.iplweb.pl",
                sameAs: ["https://github.com/mpasternak", "https://iplweb.pl"],
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Dominów 115M-2",
                postalCode: "20-388",
                addressCountry: "PL",
              },
              areaServed: "Worldwide",
              serviceType: [
                "DSpace Consulting",
                "DSpace Development",
                "Repository Migration",
                "Custom Plugin Development",
                "DSpace Training",
              ],
              knowsAbout: ["DSpace", "Digital Repositories", "Institutional Repositories", "Open Source Software"],
            }),
          }}
        />
      </head>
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
