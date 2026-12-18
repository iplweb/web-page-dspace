import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { isLanguage, localePath } from "@/lib/i18n"
import { ISSUES_LANGUAGES, pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) && ISSUES_LANGUAGES.includes(lang) ? pageMetadata("problemy", lang) : {}
}

export default async function ProblemyLayout({ params, children }: Props) {
  const { lang } = await params
  // Written in four languages only; the others read the English version.
  if (!isLanguage(lang) || !ISSUES_LANGUAGES.includes(lang)) redirect(localePath("en", "/problemy"))
  return children
}
