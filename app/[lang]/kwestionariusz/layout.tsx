import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("kwestionariusz", lang) : {}
}

export default async function KwestionariuszLayout({ params, children }: Props) {
  const { lang } = await params
  if (!isLanguage(lang)) return children
  return (
    <>
      {children}
      <StructuredData page="kwestionariusz" language={lang} />
    </>
  )
}
