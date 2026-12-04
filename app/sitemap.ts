import type { MetadataRoute } from "next"
import { absoluteUrl, HREFLANG } from "@/lib/i18n"
import { PAGE_LANGUAGES, PAGE_PATH, type PageId } from "@/lib/seo"

// Every page in every language it exists in, each listing its other versions.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return (Object.keys(PAGE_PATH) as PageId[]).flatMap((page) => {
    const path = PAGE_PATH[page]
    const languages = PAGE_LANGUAGES[page]
    const alternates =
      languages.length > 1
        ? { languages: Object.fromEntries(languages.map((l) => [HREFLANG[l], absoluteUrl(l, path)])) }
        : undefined
    return languages.map((language) => ({
      url: absoluteUrl(language, path),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: page === "home" ? 1 : 0.7,
      alternates,
    }))
  })
}
