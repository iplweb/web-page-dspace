import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { scholarTool } from "@/lib/structured-data"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

// Polish only, like its parent /google-scholar (whose layout returns 404 for other languages).
export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("scholarRecord", lang) : {}
}

export default async function RecordCheckLayout({ params, children }: Props) {
  const { lang } = await params
  if (!isLanguage(lang)) return children
  return (
    <>
      {children}
      <StructuredData page="scholarRecord" language={lang} extra={[scholarTool("scholarRecord")]} />
    </>
  )
}
