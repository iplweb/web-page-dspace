import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { absoluteUrl, SITE_URL } from "@/lib/i18n"
import { ids } from "@/lib/structured-data"
import { CONTENT, DOCS_URL, GITHUB_URL } from "./content"

// dspace-iplweb, the main download: free, open source software for Docker.
function software(language: string) {
  const t = CONTENT[language] ?? CONTENT.en
  return {
    "@type": "SoftwareApplication",
    "@id": `${absoluteUrl(language, "/pobierz")}#dspace-iplweb`,
    name: "dspace-iplweb",
    alternateName: t.title,
    description: t.intro,
    url: `${absoluteUrl(language, "/pobierz")}#dspace-iplweb`,
    applicationCategory: "DeveloperApplication",
    applicationSubCategory: "Institutional repository",
    operatingSystem: "Linux, Docker",
    softwareRequirements: "Docker, Docker Compose",
    featureList: t.plus.map((p) => p.label),
    downloadUrl: GITHUB_URL,
    installUrl: `${absoluteUrl(language, "/pobierz")}#instalacja`,
    softwareHelp: { "@type": "CreativeWork", url: DOCS_URL },
    license: "https://opensource.org/license/bsd-3-clause",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "PLN" },
    screenshot: t.gallery.map((shot) => ({ "@type": "ImageObject", url: `${SITE_URL}${shot.src}`, caption: shot.caption })),
    author: { "@id": ids.organization },
    sameAs: [GITHUB_URL],
  }
}

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("pobierz", lang) : {}
}

export default async function PobierzLayout({ params, children }: Props) {
  const { lang } = await params
  if (!isLanguage(lang)) return children
  return (
    <>
      {children}
      <StructuredData page="pobierz" language={lang} extra={[software(lang)]} pageNode={{ mainEntity: { "@id": `${absoluteUrl(lang, "/pobierz")}#dspace-iplweb` } }} />
    </>
  )
}
