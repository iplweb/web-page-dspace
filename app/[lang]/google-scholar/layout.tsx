import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { isLanguage } from "@/lib/i18n"
import { pageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) ? pageMetadata("scholar", lang) : {}
}

export default async function GoogleScholarLayout({ params, children }: Props) {
  const { lang } = await params
  // The report is written in Polish; other language versions come later.
  if (lang !== "pl") notFound()
  return children
}
