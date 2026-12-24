// A landing page about one service (support, upgrade, research data): sections of
// text, lists and tables, questions and answers, and the booking button.
// Polish only: the wording follows Polish public tenders.
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { BookingLink } from "@/components/booking-link"
import { Footer } from "@/components/footer"
import { StructuredData } from "@/components/structured-data"
import { absoluteUrl } from "@/lib/i18n"
import { PAGE_PATH, pageMetadata, type PageId } from "@/lib/seo"
import { ids } from "@/lib/structured-data"

export type TopicSection = {
  id: string
  title: string
  paragraphs?: string[]
  items?: string[]
  // `ordered`: the items are steps.
  ordered?: boolean
  table?: { head: string[]; rows: string[][] }
  after?: string[]
  links?: [label: string, href: string][]
}

export type TopicContent = {
  h1: string
  lead: string
  // Name of the service in the structured data.
  service: string
  sections: TopicSection[]
  faq: [question: string, answer: string][]
  ctaTitle: string
  ctaText: string
}

const sectionClass = "mt-16 border-t border-rule pt-12 scroll-mt-28"
const h2Class = "text-2xl font-semibold text-ink sm:text-3xl"
const textClass = "mt-4 max-w-[75ch] leading-relaxed text-ink-2"
const linkClass = "text-cobalt underline underline-offset-4 hover:text-ink"

function Section({ section }: { section: TopicSection }) {
  const List = section.ordered ? "ol" : "ul"
  return (
    <section id={section.id} className={sectionClass}>
      <h2 className={h2Class}>{section.title}</h2>
      {section.paragraphs?.map((text) => (
        <p key={text} className={textClass}>
          {text}
        </p>
      ))}
      {section.items && (
        <List className={`mt-4 max-w-[75ch] space-y-2 pl-5 marker:text-cobalt ${section.ordered ? "list-decimal" : "list-disc"}`}>
          {section.items.map((item) => (
            <li key={item} className="leading-relaxed text-ink-2">
              {item}
            </li>
          ))}
        </List>
      )}
      {section.table && (
        <div className="mt-6 max-w-4xl overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-rule-2">
                {section.table.head.map((cell) => (
                  <th key={cell} scope="col" className="py-3 pr-6 font-medium text-ink-muted">
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.table.rows.map(([first, ...rest]) => (
                <tr key={first} className="border-b border-rule align-top">
                  <th scope="row" className="py-3 pr-6 font-medium text-ink">
                    {first}
                  </th>
                  {rest.map((cell, index) => (
                    <td key={index} className="py-3 pr-6 leading-relaxed text-ink-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {section.after?.map((text) => (
        <p key={text} className={textClass}>
          {text}
        </p>
      ))}
      {section.links && (
        <ul className="mt-5 space-y-2">
          {section.links.map(([label, href]) => (
            <li key={href}>
              {href.startsWith("/") ? (
                <Link href={href} className={linkClass}>
                  {label}
                </Link>
              ) : (
                <a href={href} className={linkClass} rel="noopener">
                  {label}
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

type Props = { params: Promise<{ lang: string }> }

/** generateMetadata of a Polish-only page. */
export const topicMetadata =
  (page: PageId) =>
  async ({ params }: Props): Promise<Metadata> =>
    (await params).lang === "pl" ? pageMetadata(page, "pl") : {}

/** The page component of a Polish-only topic page. */
export const topicPage = (page: PageId, t: TopicContent) =>
  async function TopicPage({ params }: Props) {
    if ((await params).lang !== "pl") notFound()
    const url = absoluteUrl("pl", PAGE_PATH[page])
    const service = {
      "@type": "Service",
      "@id": `${url}#service`,
      name: t.service,
      description: t.lead,
      url,
      provider: { "@id": ids.organization },
      areaServed: "PL",
    }
    const faq = {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      inLanguage: "pl",
      mainEntity: t.faq.map(([name, text]) => ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text } })),
    }
    return (
      <>
        <main className="min-h-screen bg-background pt-28 pb-20 sm:pt-36">
          <div className="container mx-auto px-4">
            <header className="max-w-2xl">
              <h1 className="font-semibold text-ink text-balance" style={{ fontSize: "var(--text-display-s)", lineHeight: 1.1 }}>
                {t.h1}
              </h1>
              <p className="mt-4 mb-6 text-lg leading-relaxed text-ink-2">{t.lead}</p>
              <BookingLink labels={{ title: "Umów rozmowę", language: "pl" }} className="btn-cobalt px-4 py-3 text-sm">
                Umów rozmowę
              </BookingLink>
            </header>

            {t.sections.map((section) => (
              <Section key={section.id} section={section} />
            ))}

            <section id="pytania" className={sectionClass}>
              <h2 className={h2Class}>Częste pytania</h2>
              {t.faq.map(([question, answer]) => (
                <div key={question} className="mt-8">
                  <h3 className="text-lg font-semibold text-ink">{question}</h3>
                  <p className="mt-2 max-w-[75ch] leading-relaxed text-ink-2">{answer}</p>
                </div>
              ))}
            </section>

            <section className={sectionClass}>
              <h2 className={h2Class}>{t.ctaTitle}</h2>
              <p className={`${textClass} mb-6`}>{t.ctaText}</p>
              <BookingLink labels={{ title: "Umów rozmowę", language: "pl" }} className="btn-cobalt px-4 py-3 text-sm">
                Umów rozmowę
              </BookingLink>
            </section>
          </div>
        </main>
        <Footer />
        <StructuredData page={page} language="pl" extra={[service, faq]} pageNode={{ mainEntity: { "@id": service["@id"] } }} />
      </>
    )
  }
