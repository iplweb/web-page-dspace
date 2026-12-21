import type { Language } from "@/lib/i18n"
import type { PageId } from "@/lib/seo"
import { graph, type GraphOptions } from "@/lib/structured-data"

// JSON-LD for one page (see lib/structured-data.ts). "<" is escaped so a text
// with "</script>" in it cannot end the element early.
export function StructuredData({ page, language, ...options }: { page: PageId; language: Language } & GraphOptions) {
  const json = JSON.stringify(graph(page, language, options)).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
