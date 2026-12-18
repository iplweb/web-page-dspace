import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { isLanguage, localePath } from "@/lib/i18n"
import { NEWS_LANGUAGES, pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) && NEWS_LANGUAGES.includes(lang) ? pageMetadata("aktualnosci", lang) : {}
}

export default async function AktualnosciLayout({ params, children }: Props) {
  const { lang } = await params
  // Written in five languages only; the others read the English version.
  if (!isLanguage(lang) || !NEWS_LANGUAGES.includes(lang)) redirect(localePath("en", "/aktualnosci"))
  return children
}
