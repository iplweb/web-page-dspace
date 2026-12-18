import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

// Polish only, like its parent /google-scholar (whose layout returns 404 for other languages).
export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("scholarRecord", lang) : {}
}

export default function RecordCheckLayout({ children }: Pick<Props, "children">) {
  return children
}
