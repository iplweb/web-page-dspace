import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { isLanguage, localePath } from "@/lib/i18n"
import { ISSUES_LANGUAGES, pageMetadata } from "@/lib/seo"
import { StructuredData } from "@/components/structured-data"
import { absoluteUrl } from "@/lib/i18n"
import { CONTENT, type Issue } from "./content"

// Each issue as a question with its whole text (code samples left out) as the answer.
const answer = (issue: Issue) =>
  [
    `${issue.versions}. ${issue.status}`,
    ...issue.parts.map((part) =>
      [part.heading + ":", ...(part.paragraphs ?? []), ...(part.items ?? []).map((item) => `• ${item}`), ...(part.after ?? [])].join(
        "\n",
      ),
    ),
  ].join("\n\n")

function faq(language: string) {
  const t = CONTENT[language] ?? CONTENT.en
  const url = absoluteUrl(language, "/problemy")
  return {
    headline: t.h1,
    dateModified: t.issues.map((issue) => issue.updated).sort().at(-1),
    mainEntity: t.issues.map((issue) => ({
      "@type": "Question",
      "@id": `${url}#${issue.id}`,
      name: issue.title,
      url: `${url}#${issue.id}`,
      dateModified: issue.updated,
      acceptedAnswer: { "@type": "Answer", text: answer(issue), url: `${url}#${issue.id}` },
    })),
  }
}

type Props = { params: Promise<{ lang: string }>; children: React.ReactNode }

export async function generateMetadata({ params }: Pick<Props, "params">): Promise<Metadata> {
  const { lang } = await params
  return isLanguage(lang) && ISSUES_LANGUAGES.includes(lang) ? pageMetadata("problemy", lang) : {}
}

export default async function ProblemyLayout({ params, children }: Props) {
  const { lang } = await params
  // Written in four languages only; the others read the English version.
  if (!isLanguage(lang) || !ISSUES_LANGUAGES.includes(lang)) redirect(localePath("en", "/problemy"))
  return (
    <>
      {children}
      <StructuredData page="problemy" language={lang} pageNode={faq(lang)} />
    </>
  )
}
