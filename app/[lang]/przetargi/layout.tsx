import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("przetargi", lang) : {}
}

export default async function PrzetargiLayout({ params, children }: Props) {
  const { lang } = await params
  // Polish public procurement: no other language versions.
  if (lang !== "pl") notFound()
  return (
    <>
      {children}
      <StructuredData page="przetargi" language={lang} />
    </>
  )
}
