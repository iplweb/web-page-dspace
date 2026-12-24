// Structured data (schema.org JSON-LD) for search engines: who runs the site,
// the site's name, each page with its breadcrumb trail, and page-specific
// nodes (prices, known issues as questions, the free software) passed in by
// the page's layout. One @graph per page, rendered by <StructuredData>.
import { absoluteUrl, SITE_NAME, SITE_URL, type Language } from "./i18n"
import { pageMeta, PAGE_PATH, type PageId } from "./seo"
import { translations } from "./translations"

const ALTERNATE_NAMES = ["IPLweb DSpace", "dspace.iplweb.pl"]

const ORG_ID = `${SITE_URL}/#organization`
const PERSON_ID = `${SITE_URL}/#michal-pasternak`
const websiteId = (language: Language) => `${absoluteUrl(language, "/")}#website`
const LOGO = `${SITE_URL}/images/design-mode/ipl_only_ipl_logo_ifirma_male.png`

type Node = Record<string, unknown>

// What the business offers, in the site's languages (English for the rest).
const SERVICES: Record<Language, string[]> = {
  pl: [
    "Wdrożenie repozytorium DSpace 10",
    "Migracja ze starszych wersji DSpace i innych systemów",
    "Aktualizacja DSpace do nowej wersji",
    "Wygląd repozytorium w barwach uczelni",
    "Dostępność cyfrowa (WCAG 2.1)",
    "Integracje: ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365, BPP",
    "Podłączenie repozytorium do sztucznej inteligencji (MCP)",
    "Wsparcie techniczne i utrzymanie DSpace",
    "Repozytorium danych badawczych (DSpace, DSpace-CRIS)",
    "Szkolenia z DSpace",
  ],
  en: [
    "DSpace 10 repository implementation",
    "Migration from older DSpace versions and other systems",
    "DSpace version upgrades",
    "Repository design in your institution's branding",
    "Digital accessibility (WCAG 2.1)",
    "Integrations: ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365",
    "Connecting the repository to AI (MCP)",
    "DSpace technical support and maintenance",
    "DSpace training",
  ],
  de: [
    "Einführung eines DSpace-10-Repositoriums",
    "Migration aus älteren DSpace-Versionen und anderen Systemen",
    "DSpace-Upgrades",
    "Repositorium im Design der Hochschule",
    "Digitale Barrierefreiheit (WCAG 2.1)",
    "Integrationen: ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365",
    "Anbindung des Repositoriums an KI (MCP)",
    "Technischer Support und Betreuung für DSpace",
    "DSpace-Schulungen",
  ],
  fr: [
    "Mise en place d'un dépôt DSpace 10",
    "Migration depuis d'anciennes versions de DSpace et d'autres systèmes",
    "Mise à niveau de DSpace",
    "Dépôt aux couleurs de l'établissement",
    "Accessibilité numérique (WCAG 2.1)",
    "Intégrations : ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365",
    "Connexion du dépôt à l'IA (MCP)",
    "Support technique et maintenance de DSpace",
    "Formations DSpace",
  ],
  uk: [
    "Впровадження репозитарію DSpace 10",
    "Міграція зі старіших версій DSpace та інших систем",
    "Оновлення DSpace",
    "Вигляд репозитарію у стилі установи",
    "Цифрова доступність (WCAG 2.1)",
    "Інтеграції: ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365",
    "Підключення репозитарію до ШІ (MCP)",
    "Технічна підтримка та супровід DSpace",
    "Навчання DSpace",
  ],
}

// The business: a ProfessionalService (a kind of LocalBusiness), with its
// founder, contact, address and catalogue of services.
function organization(language: Language): Node {
  const home = pageMeta("home", language)
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: "IPLweb",
    legalName: "IPL Michał Pasternak",
    alternateName: ["IPL Michał Pasternak", "iplweb.pl"],
    description: home.description,
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO, width: 120, height: 40 },
    image: LOGO,
    email: "m+dspace@iplweb.pl",
    telephone: "+48 793 668 733",
    vatID: "PL9462282776",
    taxID: "946-228-27-76",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Dominów 115M-2",
      postalCode: "20-388",
      addressLocality: "Dominów",
      addressRegion: "lubelskie",
      addressCountry: "PL",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: "m+dspace@iplweb.pl",
      telephone: "+48 793 668 733",
      availableLanguage: ["pl", "en"],
      url: "https://spotkanie.iplweb.pl",
    },
    founder: { "@id": PERSON_ID },
    areaServed: "Worldwide",
    priceRange: "PLN",
    sameAs: ["https://iplweb.pl", "https://github.com/iplweb"],
    knowsAbout: [
      "DSpace",
      "DSpace 7",
      "DSpace 8",
      "DSpace 9",
      "DSpace 10",
      "DSpace-CRIS",
      "Institutional repositories",
      "Open access",
      "OAI-PMH",
      "Google Scholar indexing",
      "Model Context Protocol",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: home.title,
      itemListElement: SERVICES[language].map((name) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, provider: { "@id": ORG_ID } },
      })),
    },
  }
}

const person: Node = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Michał Pasternak",
  jobTitle: "DSpace developer and consultant",
  worksFor: { "@id": ORG_ID },
  url: SITE_URL,
  sameAs: ["https://github.com/mpasternak", "https://iplweb.pl"],
}

function website(language: Language): Node {
  return {
    "@type": "WebSite",
    "@id": websiteId(language),
    name: SITE_NAME[language],
    alternateName: ALTERNATE_NAMES,
    url: absoluteUrl(language, "/"),
    inLanguage: language,
    publisher: { "@id": ORG_ID },
  }
}

// A page's name in a breadcrumb trail: the short menu label, not the long title.
const CRUMB: Partial<Record<PageId, (t: any) => string>> = {
  cennik: (t) => t.nav.pricing,
  wymagania: (t) => t.nav.requirements,
  kwestionariusz: (t) => t.nav.questionnaire,
  prywatnosc: (t) => t.footer.privacy,
  przetargi: (t) => t.nav.tenders,
  pobierz: (t) => t.nav.download,
  problemy: (t) => t.nav.knownIssues,
  scholar: (t) => t.nav.scholarCheck,
  scholarRecord: (t) => t.nav.scholarRecordCheck,
  wsparcie: (t) => t.nav.support,
  aktualizacja: (t) => t.nav.upgrade,
  daneBadawcze: (t) => t.nav.researchData,
}

// Pages below another page (not the home page) in the trail.
const PARENT: Partial<Record<PageId, PageId>> = { scholarRecord: "scholar" }

export const crumbLabel = (page: PageId, language: Language) => {
  const t = translations[language] ?? translations.en
  return CRUMB[page]?.(t) ?? pageMeta(page, language).title
}

function breadcrumb(page: PageId, language: Language): Node {
  const trail: PageId[] = []
  for (let p: PageId | undefined = page; p && p !== "home"; p = PARENT[p]) trail.unshift(p)
  const homeName = SITE_NAME[language]
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(language, PAGE_PATH[page])}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: homeName, item: absoluteUrl(language, "/") },
      ...trail.map((p, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: crumbLabel(p, language),
        item: absoluteUrl(language, PAGE_PATH[p]),
      })),
    ],
  }
}

function webPage(page: PageId, language: Language, type: string): Node {
  const { title, description } = pageMeta(page, language)
  const url = absoluteUrl(language, PAGE_PATH[page])
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: language,
    isPartOf: { "@id": websiteId(language) },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    ...(page === "home" ? {} : { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: `${SITE_URL}/og?${new URLSearchParams({ title, subtitle: description.split(/(?<=[.?!])\s/)[0] })}`,
      width: 1200,
      height: 630,
    },
  }
}

// What kind of page it is, for WebPage's @type.
const PAGE_TYPE: Partial<Record<PageId, string>> = {
  problemy: "FAQPage",
  kwestionariusz: "WebPage",
  prywatnosc: "WebPage",
}

export type GraphOptions = {
  // Nodes only this page has (prices, software, …).
  extra?: Node[]
  // Fields merged into the page's own WebPage node (e.g. FAQPage mainEntity).
  pageNode?: Node
}

export function graph(page: PageId, language: Language, options: GraphOptions = {}) {
  const nodes: Node[] = [
    organization(language),
    person,
    website(language),
    { ...webPage(page, language, PAGE_TYPE[page] ?? "WebPage"), ...options.pageNode },
    ...(page === "home" ? [] : [breadcrumb(page, language)]),
    ...(options.extra ?? []),
  ]
  return { "@context": "https://schema.org", "@graph": nodes }
}

export const ids = { organization: ORG_ID, person: PERSON_ID, website: websiteId }

// A free, in-browser tool on this site (the Google Scholar checks).
export function scholarTool(page: "scholar" | "scholarRecord"): Node {
  const { title, description } = pageMeta(page, "pl")
  return {
    "@type": "WebApplication",
    "@id": `${absoluteUrl("pl", PAGE_PATH[page])}#tool`,
    name: title,
    description,
    url: absoluteUrl("pl", PAGE_PATH[page]),
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires JavaScript",
    inLanguage: "pl",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: 0, priceCurrency: "PLN" },
    provider: { "@id": ORG_ID },
  }
}

// An offer with a price in PLN (net): fixed, or "from" (minPrice) when it depends
// on scope; `unit`: per month (MON) or per hour (HUR).
export function priceOffer(name: string, description: string | undefined, price: number, options: { from?: boolean; unit?: "MON" | "HUR"; url: string }): Node {
  return {
    "@type": "Offer",
    url: options.url,
    priceCurrency: "PLN",
    ...(options.from ? {} : { price }),
    priceSpecification: {
      "@type": options.unit ? "UnitPriceSpecification" : "PriceSpecification",
      priceCurrency: "PLN",
      ...(options.from ? { minPrice: price } : { price }),
      valueAddedTaxIncluded: false,
      ...(options.unit ? { unitCode: options.unit, referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: options.unit } } : {}),
    },
    itemOffered: { "@type": "Service", name, ...(description ? { description } : {}), provider: { "@id": ORG_ID } },
    seller: { "@id": ORG_ID },
  }
}
