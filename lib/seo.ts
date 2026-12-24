// Page titles and descriptions for search results, per language, and the
// metadata (canonical, hreflang alternates, Open Graph) built from them.
import type { Metadata } from "next"
import { absoluteUrl, HREFLANG, LANGUAGES, OG_LOCALE, SITE_NAME, type Language } from "./i18n"

export type PageId = "home" | "cennik" | "wymagania" | "kwestionariusz" | "prywatnosc" | "przetargi" | "pobierz" | "problemy" | "scholar" | "scholarRecord" | "wsparcie" | "aktualizacja" | "daneBadawcze"

export const PAGE_PATH: Record<PageId, string> = {
  home: "/",
  cennik: "/cennik",
  wymagania: "/wymagania",
  kwestionariusz: "/kwestionariusz",
  prywatnosc: "/prywatnosc",
  przetargi: "/przetargi",
  pobierz: "/pobierz",
  problemy: "/problemy",
  scholar: "/google-scholar",
  scholarRecord: "/google-scholar/rekord",
  wsparcie: "/wsparcie",
  aktualizacja: "/aktualizacja-dspace",
  daneBadawcze: "/repozytorium-danych-badawczych",
}

// The tenders page is about Polish public procurement and exists in Polish only.
// Known issues are written in four languages; the other languages redirect
// to the English version (see app/[lang]/problemy/layout.tsx).
export const ISSUES_LANGUAGES: readonly Language[] = ["pl", "en", "de", "fr"]
export const PAGE_LANGUAGES: Record<PageId, readonly Language[]> = {
  home: LANGUAGES,
  cennik: LANGUAGES,
  wymagania: LANGUAGES,
  kwestionariusz: LANGUAGES,
  prywatnosc: LANGUAGES,
  przetargi: ["pl"],
  pobierz: LANGUAGES,
  problemy: ISSUES_LANGUAGES,
  scholar: ["pl"],
  scholarRecord: ["pl"],
  // Service pages worded after Polish tenders (components/topic-page.tsx).
  wsparcie: ["pl"],
  aktualizacja: ["pl"],
  daneBadawcze: ["pl"],
}

type Meta = { title: string; description: string }

const META: Record<PageId, Partial<Record<Language, Meta>>> = {
  wsparcie: {
    pl: {
      title: "Wsparcie techniczne DSpace: utrzymanie i serwis",
      description:
        "Wsparcie techniczne DSpace dla uczelni i bibliotek: aktualizacje bezpieczeństwa, kopie zapasowe, usuwanie awarii. Także dla repozytorium wdrożonego przez inną firmę.",
    },
  },
  aktualizacja: {
    pl: {
      title: "Aktualizacja DSpace 5, 6 i 7 do DSpace 10",
      description:
        "DSpace 7 i starsze nie dostają już poprawek bezpieczeństwa. Jak wygląda aktualizacja do DSpace 10: dane, wygląd, statystyki, stare linki, przebieg i cena.",
    },
  },
  daneBadawcze: {
    pl: {
      title: "Repozytorium danych badawczych: DSpace i DSpace-CRIS",
      description:
        "Wdrożenie repozytorium danych badawczych na uczelni: DOI, licencje, embargo, OpenAIRE. Czym różni się DSpace od DSpace-CRIS i co wybrać.",
    },
  },
  home: {
    pl: {
      title: "Wsparcie DSpace: wdrożenia, migracje, aktualizacje",
      description:
        "Wsparcie techniczne DSpace dla uczelni i bibliotek: wdrożenie repozytorium, aktualizacja do DSpace 10, migracja danych, utrzymanie, integracje, WCAG i szkolenia.",
    },
    en: {
      title: "DSpace implementation, migration and support",
      description:
        "DSpace 10 installation, migration from older versions and other systems, institutional branding, WCAG, integrations and ongoing repository care. Michał Pasternak, IPL.",
    },
    de: {
      title: "DSpace: Einführung, Migration und Betreuung",
      description:
        "Installation von DSpace 10, Migration aus älteren Versionen und anderen Systemen, Hochschuldesign, WCAG, Integrationen und laufende Betreuung des Repositoriums.",
    },
    fr: {
      title: "DSpace : mise en place, migration et maintenance",
      description:
        "Installation de DSpace 10, migration depuis d'anciennes versions et d'autres systèmes, charte de l'établissement, WCAG, intégrations et maintenance continue du dépôt.",
    },
    uk: {
      title: "DSpace: впровадження, міграція та супровід",
      description:
        "Встановлення DSpace 10, міграція зі старіших версій та інших систем, стиль установи, WCAG, інтеграції та постійний супровід репозитарію.",
    },
  },
  cennik: {
    pl: {
      title: "Cennik DSpace: wdrożenie, migracja, wsparcie",
      description:
        "Ile kosztuje repozytorium DSpace? Kliknij przykład albo zaznacz usługi i zobacz sumę: instalacja, migracja, integracje, wsparcie techniczne, dodatki do działającego DSpace.",
    },
    en: {
      title: "DSpace pricing",
      description:
        "What does a DSpace repository cost? Click an example or tick the services and see the total: installation, migration, integrations, support, add-ons for a running DSpace.",
    },
    de: {
      title: "DSpace: Preise",
      description:
        "Was kostet ein DSpace-Repositorium? Beispiel anklicken oder Leistungen wählen und die Summe sehen: Installation, Migration, Integrationen, Betreuung, Erweiterungen für ein laufendes DSpace.",
    },
    fr: {
      title: "Tarifs DSpace",
      description:
        "Combien coûte un dépôt DSpace ? Cliquez sur un exemple ou cochez les services pour voir le total : installation, migration, intégrations, maintenance, modules pour un DSpace en service.",
    },
    uk: {
      title: "Ціни на DSpace",
      description:
        "Скільки коштує репозитарій DSpace? Натисніть на приклад або позначте послуги й побачите суму: встановлення, міграція, інтеграції, супровід, доповнення до робочого DSpace.",
    },
  },
  wymagania: {
    pl: {
      title: "Wymagania serwera dla DSpace",
      description:
        "Jaki serwer pod repozytorium DSpace 10? Minimum i wariant sugerowany: procesor, RAM, dysk, kopie zapasowe, oprogramowanie i dostępy.",
    },
    en: {
      title: "DSpace server requirements",
      description:
        "What server does a DSpace 10 repository need? Minimum and suggested: CPU, RAM, disk, backups, software versions and access.",
    },
    de: {
      title: "DSpace: Serveranforderungen",
      description:
        "Welchen Server braucht ein DSpace-10-Repositorium? Minimum und Empfehlung: CPU, RAM, Speicher, Backups, Software und Zugänge.",
    },
    fr: {
      title: "DSpace : configuration serveur requise",
      description:
        "Quel serveur pour un dépôt DSpace 10 ? Configuration minimale et recommandée : processeur, RAM, disque, sauvegardes, logiciels et accès.",
    },
    uk: {
      title: "DSpace: вимоги до сервера",
      description:
        "Який сервер потрібен для репозитарію DSpace 10? Мінімум і рекомендований варіант: процесор, RAM, диск, резервні копії, програмне забезпечення й доступи.",
    },
  },
  kwestionariusz: {
    pl: {
      title: "Kwestionariusz wdrożeniowy DSpace",
      description:
        "Kilka pytań przed wdrożeniem DSpace w uczelni, muzeum, archiwum lub bibliotece: obecny system, zbiory, zakres, utrzymanie, termin i budżet. Odpowiedzi wysyłasz e-mailem.",
    },
    en: {
      title: "DSpace implementation questionnaire",
      description:
        "A few questions before a DSpace project at a university, museum, archive or library: current system, collections, scope, upkeep, timing and budget. You send the answers by e-mail.",
    },
    de: {
      title: "DSpace: Fragebogen zur Einführung",
      description:
        "Einige Fragen vor der Einführung von DSpace in Hochschule, Museum, Archiv oder Bibliothek: aktuelles System, Bestände, Umfang, Betrieb, Termin und Budget.",
    },
    fr: {
      title: "DSpace : questionnaire de mise en place",
      description:
        "Quelques questions avant un projet DSpace en université, musée, archives ou bibliothèque : système actuel, collections, périmètre, maintenance, calendrier et budget.",
    },
    uk: {
      title: "DSpace: анкета впровадження",
      description:
        "Кілька запитань перед впровадженням DSpace в університеті, музеї, архіві чи бібліотеці: поточна система, фонди, обсяг робіт, обслуговування, строки й бюджет.",
    },
  },
  prywatnosc: {
    pl: {
      title: "Polityka prywatności",
      description: "Jakie dane zbiera strona dspace.iplweb.pl, po co i jak długo je przechowujemy.",
    },
    en: {
      title: "Privacy policy",
      description: "What data dspace.iplweb.pl collects, why, and how long we keep it.",
    },
  },
  pobierz: {
    pl: {
      title: "Pobierz: kompletny DSpace 10 i narzędzia open source",
      description:
        "dspace-iplweb: najprostszy sposób na gotowy DSpace 10, zgodny ze standardowym DSpace, z projektantem wyglądu i AI w zestawie. Uruchomienie w 3 krokach. Do tego serwery MCP dla repozytoriów.",
    },
    en: {
      title: "Download: a complete DSpace 10 and open source tools",
      description:
        "dspace-iplweb: the simplest way to run a ready-made DSpace 10, compatible with standard DSpace, with an appearance designer and AI included. Three steps to start. Plus MCP servers for repositories.",
    },
    de: {
      title: "Download: ein komplettes DSpace 10 und Open-Source-Werkzeuge",
      description:
        "dspace-iplweb: der einfachste Weg zu einem fertigen DSpace 10, kompatibel mit Standard-DSpace, mit Design-Editor und KI. Dazu MCP-Server für Repositorys.",
    },
    fr: {
      title: "Télécharger : un DSpace 10 complet et des outils open source",
      description:
        "dspace-iplweb : le plus simple pour lancer un DSpace 10 prêt à l'emploi, compatible avec DSpace standard, éditeur d'apparence et IA inclus. Et des serveurs MCP.",
    },
    uk: {
      title: "Завантажити: повний DSpace 10 та інструменти з відкритим кодом",
      description:
        "dspace-iplweb: найпростіший спосіб запустити готовий DSpace 10, сумісний зі стандартним, з конструктором вигляду й ШІ. Запуск у три кроки. Плюс сервери MCP.",
    },
  },
  problemy: {
    pl: {
      title: "Znane problemy DSpace i ich obejścia",
      description:
        "Google Scholar a DSpace 7–10, luki bezpieczeństwa, zmiana adresu repozytorium, ogranicznik ruchu, brak pamięci przy budowaniu. Objawy, przyczyny, jak sprawdzić, co zrobić.",
    },
    en: {
      title: "Known DSpace issues and workarounds",
      description:
        "Google Scholar and DSpace 7–10, security advisories, moving a repository to a new hostname, rate limiting, out-of-memory builds. Symptoms, causes, checks and fixes.",
    },
    de: {
      title: "Bekannte DSpace-Probleme und Lösungen",
      description:
        "Google Scholar und DSpace 7–10, Sicherheitslücken, Umzug auf eine neue Adresse, Ratenbegrenzung, Speichermangel beim Build. Symptome, Ursachen, Prüfung, Abhilfe.",
    },
    fr: {
      title: "Problèmes connus de DSpace et solutions",
      description:
        "Google Scholar et DSpace 7–10, failles de sécurité, changement d'adresse du dépôt, limitation du trafic, mémoire insuffisante à la compilation. Symptômes, causes, solutions.",
    },
  },
  przetargi: {
    pl: {
      title: "DSpace w przetargu i we wniosku grantowym",
      description:
        "Wzór opisu przedmiotu zamówienia na repozytorium DSpace do uzupełnienia, pułapki w kryteriach, szacowanie wartości zamówienia i gotowe fragmenty do wniosków.",
    },
  },
  scholar: {
    pl: {
      title: "Test repozytorium DSpace: widoczność w Google Scholar",
      description:
        "Wpisz adres repozytorium DSpace i sprawdź robots.txt, mapę strony, znaczniki citation_*, dostęp do PDF-ów i bezpieczeństwo wersji. Raport z tym, co poprawić, żeby Google Scholar widział publikacje.",
    },
  },
  scholarRecord: {
    pl: {
      title: "Test strony rekordu DSpace w Google Scholar",
      description:
        "Wklej adres jednej publikacji w repozytorium DSpace: sprawdzimy wszystkie znaczniki citation_*, pliki PDF i opis bibliograficzny. Raport z tym, co poprawić, żeby Google Scholar poprawnie ją pokazał.",
    },
  },
}

export const pageMeta = (page: PageId, language: Language): Meta => META[page][language] ?? META[page].en ?? META[page].pl!

export function pageMetadata(page: PageId, language: Language): Metadata {
  const { title, description } = pageMeta(page, language)
  const path = PAGE_PATH[page]
  const languages = PAGE_LANGUAGES[page]
  const url = absoluteUrl(language, path)
  const image = `/og?${new URLSearchParams({ title, subtitle: description.split(/(?<=[.?!])\s/)[0] })}`
  return {
    // The home page title stands alone; others get the site name from the template.
    title: page === "home" ? { absolute: `${title} | IPLweb` } : title,
    description,
    alternates: {
      canonical: url,
      languages:
        languages.length > 1
          ? {
              ...Object.fromEntries(languages.map((l) => [HREFLANG[l], absoluteUrl(l, path)])),
              "x-default": absoluteUrl("pl", path),
            }
          : undefined,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME[language],
      title,
      description,
      url,
      locale: OG_LOCALE[language],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
