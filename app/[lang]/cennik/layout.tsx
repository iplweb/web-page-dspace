import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { absoluteUrl, type Language } from "@/lib/i18n"
import { ids, priceOffer } from "@/lib/structured-data"
import { CONTENT } from "./content"
import { BASE_PRICE, CARE, MIGRATIONS, OPTIONS, REVIEW_PRICE, TRAINING_RATE } from "./pricing"

// The calculator's price list as an OfferCatalog: what each item costs (net, PLN).
function priceList(language: Language) {
  const t = CONTENT[language] ?? CONTENT.en
  const url = `${absoluteUrl(language, "/cennik")}#kalkulator`
  const offer = (pair: [string, string] | undefined, price: number, from = false, unit?: "MON" | "HUR") =>
    priceOffer(pair?.[0] ?? "", pair?.[1], price, { from, unit, url })
  const offers = [
    offer([t.baseTitle, `${t.starts.new[0]}: ${t.starts.new[1]}`], BASE_PRICE, true),
    offer([t.reviewTitle, t.reviewNote], REVIEW_PRICE),
    ...MIGRATIONS.filter((m) => m.min > 0).map((m) => offer(t.migrations[m.id], m.min, m.max > m.min)),
    ...OPTIONS.filter((o) => o.price > 0).map((o) => offer(t.options[o.id], o.price)),
    ...CARE.filter((c) => c.monthly > 0).map((c) => offer(t.care[c.id], c.monthly, false, "MON")),
    offer([t.trainingTitle, t.trainingText], TRAINING_RATE, false, "HUR"),
  ]
  return {
    "@type": "OfferCatalog",
    "@id": `${absoluteUrl(language, "/cennik")}#offers`,
    name: t.calcTitle,
    url,
    provider: { "@id": ids.organization },
    numberOfItems: offers.length,
    itemListElement: offers,
  }
}

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("cennik", lang) : {}
}

export default async function CennikLayout({ params, children }: Props) {
  const { lang } = await params
  if (!isLanguage(lang)) return children
  return (
    <>
      {children}
      <StructuredData page="cennik" language={lang} extra={[priceList(lang)]} pageNode={{ mainEntity: { "@id": `${absoluteUrl(lang, "/cennik")}#offers` } }} />
    </>
  )
}
