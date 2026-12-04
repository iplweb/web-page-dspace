import type { Metadata } from "next"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("prywatnosc", lang) : {}
}

export default function PrywatnoscLayout({ children }: Pick<Props, "children">) {
  return children
}
