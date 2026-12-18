// Page titles and descriptions for search results, per language, and the
// metadata (canonical, hreflang alternates, Open Graph) built from them.
import type { Metadata } from "next"
import { absoluteUrl, HREFLANG, LANGUAGES, OG_LOCALE, type Language } from "./i18n"

export type PageId = "home" | "cennik" | "wymagania" | "kwestionariusz" | "prywatnosc" | "przetargi" | "pobierz" | "aktualnosci" | "problemy"

export const PAGE_PATH: Record<PageId, string> = {
  home: "/",
  cennik: "/cennik",
  wymagania: "/wymagania",
  kwestionariusz: "/kwestionariusz",
  prywatnosc: "/prywatnosc",
  przetargi: "/przetargi",
  pobierz: "/pobierz",
  aktualnosci: "/aktualnosci",
  problemy: "/problemy",
}

// The tenders page is about Polish public procurement and exists in Polish only.
// News and known issues are written in five languages; the other languages
// redirect to the English version (see their layout.tsx).
export const NEWS_LANGUAGES: readonly Language[] = ["pl", "en", "de", "fr", "es"]
export const PAGE_LANGUAGES: Record<PageId, readonly Language[]> = {
  home: LANGUAGES,
  cennik: LANGUAGES,
  wymagania: LANGUAGES,
  kwestionariusz: LANGUAGES,
  prywatnosc: LANGUAGES,
  przetargi: ["pl"],
  pobierz: LANGUAGES,
  aktualnosci: NEWS_LANGUAGES,
  problemy: NEWS_LANGUAGES,
}

type Meta = { title: string; description: string }

const META: Record<PageId, Partial<Record<Language, Meta>>> = {
  home: {
    pl: {
      title: "Wdrożenia i opieka nad repozytoriami DSpace",
      description:
        "Instalacja DSpace 10, migracja ze starszych wersji i innych systemów, wygląd uczelni, WCAG, integracje i stała opieka nad repozytorium. Michał Pasternak, IPL.",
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
    cs: {
      title: "DSpace: zavedení, migrace a správa repozitáře",
      description:
        "Instalace DSpace 10, migrace ze starších verzí a jiných systémů, vzhled instituce, WCAG, integrace a průběžná správa repozitáře.",
    },
    sk: {
      title: "DSpace: zavedenie, migrácia a správa repozitára",
      description:
        "Inštalácia DSpace 10, migrácia zo starších verzií a iných systémov, vzhľad inštitúcie, WCAG, integrácie a priebežná správa repozitára.",
    },
    uk: {
      title: "DSpace: впровадження, міграція та супровід",
      description:
        "Встановлення DSpace 10, міграція зі старіших версій та інших систем, стиль установи, WCAG, інтеграції та постійний супровід репозитарію.",
    },
    lv: {
      title: "DSpace ieviešana, migrācija un uzturēšana",
      description:
        "DSpace 10 instalēšana, migrācija no vecākām versijām un citām sistēmām, iestādes noformējums, WCAG, integrācijas un pastāvīga repozitorija uzturēšana.",
    },
    es: {
      title: "DSpace: implantación, migración y mantenimiento",
      description:
        "Instalación de DSpace 10, migración desde versiones anteriores y otros sistemas, imagen de la institución, WCAG, integraciones y mantenimiento continuo del repositorio.",
    },
    pt: {
      title: "DSpace: implementação, migração e manutenção",
      description:
        "Instalação do DSpace 10, migração de versões anteriores e de outros sistemas, imagem da instituição, WCAG, integrações e manutenção contínua do repositório.",
    },
  },
  cennik: {
    pl: {
      title: "Cennik wdrożenia DSpace",
      description:
        "Ile kosztuje repozytorium DSpace? Kliknij przykład albo zaznacz usługi i zobacz sumę: instalacja, migracja, integracje, opieka, dodatki do działającego DSpace.",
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
    cs: {
      title: "Ceník DSpace",
      description:
        "Kolik stojí repozitář DSpace? Klikněte na příklad nebo zaškrtněte služby a uvidíte součet: instalace, migrace, integrace, správa, doplňky k běžícímu DSpace.",
    },
    sk: {
      title: "Cenník DSpace",
      description:
        "Koľko stojí repozitár DSpace? Kliknite na príklad alebo zaškrtnite služby a uvidíte súčet: inštalácia, migrácia, integrácie, správa, doplnky k bežiacemu DSpace.",
    },
    uk: {
      title: "Ціни на DSpace",
      description:
        "Скільки коштує репозитарій DSpace? Натисніть на приклад або позначте послуги й побачите суму: встановлення, міграція, інтеграції, супровід, доповнення до робочого DSpace.",
    },
    lv: {
      title: "DSpace cenas",
      description:
        "Cik maksā DSpace repozitorijs? Noklikšķiniet uz piemēra vai atzīmējiet pakalpojumus un redziet summu: instalēšana, migrācija, integrācijas, uzturēšana, papildinājumi strādājošam DSpace.",
    },
    es: {
      title: "Precios de DSpace",
      description:
        "¿Cuánto cuesta un repositorio DSpace? Haga clic en un ejemplo o marque los servicios y vea el total: instalación, migración, integraciones, mantenimiento, complementos para un DSpace en marcha.",
    },
    pt: {
      title: "Preços do DSpace",
      description:
        "Quanto custa um repositório DSpace? Clique num exemplo ou assinale os serviços e veja o total: instalação, migração, integrações, manutenção, complementos para um DSpace a funcionar.",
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
    cs: {
      title: "DSpace: požadavky na server",
      description:
        "Jaký server potřebuje repozitář DSpace 10? Minimum a doporučená varianta: procesor, RAM, disk, zálohy, software a přístupy.",
    },
    sk: {
      title: "DSpace: požiadavky na server",
      description:
        "Aký server potrebuje repozitár DSpace 10? Minimum a odporúčaný variant: procesor, RAM, disk, zálohy, softvér a prístupy.",
    },
    uk: {
      title: "DSpace: вимоги до сервера",
      description:
        "Який сервер потрібен для репозитарію DSpace 10? Мінімум і рекомендований варіант: процесор, RAM, диск, резервні копії, програмне забезпечення й доступи.",
    },
    lv: {
      title: "DSpace servera prasības",
      description:
        "Kāds serveris vajadzīgs DSpace 10 repozitorijam? Minimums un ieteicamais variants: procesors, RAM, disks, rezerves kopijas, programmatūra un piekļuve.",
    },
    es: {
      title: "DSpace: requisitos del servidor",
      description:
        "¿Qué servidor necesita un repositorio DSpace 10? Mínimo y recomendado: procesador, RAM, disco, copias de seguridad, software y accesos.",
    },
    pt: {
      title: "DSpace: requisitos do servidor",
      description:
        "Que servidor precisa um repositório DSpace 10? Mínimo e recomendado: processador, RAM, disco, cópias de segurança, software e acessos.",
    },
  },
  kwestionariusz: {
    pl: {
      title: "Kwestionariusz wdrożeniowy DSpace",
      description:
        "Kilka pytań przed wdrożeniem repozytorium DSpace: obecny system, liczba pozycji, zakres, serwer, termin i finansowanie. Odpowiedzi wysyłasz e-mailem.",
    },
    en: {
      title: "DSpace implementation questionnaire",
      description:
        "A few questions before a DSpace repository project: current system, number of items, scope, server, timing and funding. You send the answers by e-mail.",
    },
    de: {
      title: "DSpace: Fragebogen zur Einführung",
      description:
        "Einige Fragen vor der Einführung eines DSpace-Repositoriums: aktuelles System, Anzahl der Einträge, Umfang, Server, Termin und Finanzierung.",
    },
    fr: {
      title: "DSpace : questionnaire de mise en place",
      description:
        "Quelques questions avant un projet de dépôt DSpace : système actuel, nombre de notices, périmètre, serveur, calendrier et financement.",
    },
    cs: {
      title: "DSpace: dotazník k zavedení",
      description:
        "Několik otázek před zavedením repozitáře DSpace: současný systém, počet záznamů, rozsah, server, termín a financování.",
    },
    sk: {
      title: "DSpace: dotazník k zavedeniu",
      description:
        "Niekoľko otázok pred zavedením repozitára DSpace: súčasný systém, počet záznamov, rozsah, server, termín a financovanie.",
    },
    uk: {
      title: "DSpace: анкета впровадження",
      description:
        "Кілька запитань перед впровадженням репозитарію DSpace: поточна система, кількість записів, обсяг, сервер, строки й фінансування.",
    },
    lv: {
      title: "DSpace ieviešanas anketa",
      description:
        "Daži jautājumi pirms DSpace repozitorija ieviešanas: pašreizējā sistēma, ierakstu skaits, apjoms, serveris, termiņš un finansējums.",
    },
    es: {
      title: "DSpace: cuestionario de implantación",
      description:
        "Unas preguntas antes de implantar un repositorio DSpace: sistema actual, número de ítems, alcance, servidor, plazos y financiación.",
    },
    pt: {
      title: "DSpace: questionário de implementação",
      description:
        "Algumas perguntas antes de implementar um repositório DSpace: sistema atual, número de itens, âmbito, servidor, prazos e financiamento.",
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
    cs: {
      title: "Ke stažení: kompletní DSpace 10 a open-source nástroje",
      description:
        "dspace-iplweb: nejsnazší cesta k hotovému DSpace 10, kompatibilnímu se standardním DSpace, s návrhářem vzhledu a AI. Start ve 3 krocích. Plus servery MCP.",
    },
    sk: {
      title: "Na stiahnutie: kompletný DSpace 10 a open-source nástroje",
      description:
        "dspace-iplweb: najľahšia cesta k hotovému DSpace 10, kompatibilnému so štandardným DSpace, s návrhárom vzhľadu a AI. Štart v 3 krokoch. Plus servery MCP.",
    },
    uk: {
      title: "Завантажити: повний DSpace 10 та інструменти з відкритим кодом",
      description:
        "dspace-iplweb: найпростіший спосіб запустити готовий DSpace 10, сумісний зі стандартним, з конструктором вигляду й ШІ. Запуск у три кроки. Плюс сервери MCP.",
    },
    lv: {
      title: "Lejupielāde: pilnīgs DSpace 10 un atvērtā koda rīki",
      description:
        "dspace-iplweb: vienkāršākais veids, kā palaist gatavu DSpace 10, saderīgu ar standarta DSpace, ar izskata veidotāju un MI komplektā. Trīs soļi. Un MCP serveri.",
    },
    es: {
      title: "Descargar: DSpace 10 completo y herramientas de código abierto",
      description:
        "dspace-iplweb: la forma más sencilla de poner en marcha DSpace 10, compatible con el DSpace estándar, con diseñador de apariencia e IA. Tres pasos para empezar.",
    },
    pt: {
      title: "Transferir: DSpace 10 completo e ferramentas de código aberto",
      description:
        "dspace-iplweb: a forma mais simples de pôr a funcionar o DSpace 10, compatível com o DSpace padrão, com editor de aparência e IA. Três passos para começar.",
    },
  },
  aktualnosci: {
    pl: {
      title: "Aktualności DSpace",
      description:
        "Nowe wersje DSpace, luki bezpieczeństwa, zmiany w konfiguracji i to, co zauważyłem przy wdrożeniach. Krótko, z datą i linkami do źródeł.",
    },
    en: {
      title: "DSpace news",
      description:
        "New DSpace releases, security advisories, configuration changes and what I noticed while running repositories. Short, dated, with links to sources.",
    },
    de: {
      title: "DSpace-Neuigkeiten",
      description:
        "Neue DSpace-Versionen, Sicherheitslücken, Konfigurationsänderungen und Beobachtungen aus dem Betrieb von Repositorien. Kurz, datiert, mit Quellen.",
    },
    fr: {
      title: "Actualités DSpace",
      description:
        "Nouvelles versions de DSpace, failles de sécurité, changements de configuration et constats tirés de l'exploitation des dépôts. Court, daté, avec les sources.",
    },
    es: {
      title: "Novedades de DSpace",
      description:
        "Nuevas versiones de DSpace, vulnerabilidades, cambios de configuración y lo que he observado al mantener repositorios. Breve, con fecha y fuentes.",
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
    es: {
      title: "Problemas conocidos de DSpace y soluciones",
      description:
        "Google Scholar y DSpace 7–10, vulnerabilidades, cambio de dirección del repositorio, limitación de tráfico, falta de memoria al compilar. Síntomas, causas y soluciones.",
    },
  },
  przetargi: {
    pl: {
      title: "DSpace w przetargu i we wniosku grantowym",
      description:
        "Wzór opisu przedmiotu zamówienia na repozytorium DSpace do uzupełnienia, pułapki w kryteriach, szacowanie wartości zamówienia i gotowe fragmenty do wniosków.",
    },
  },
}

const meta = (page: PageId, language: Language): Meta => META[page][language] ?? META[page].en ?? META[page].pl!

export function pageMetadata(page: PageId, language: Language): Metadata {
  const { title, description } = meta(page, language)
  const path = PAGE_PATH[page]
  const languages = PAGE_LANGUAGES[page]
  const url = absoluteUrl(language, path)
  const image = `/og?${new URLSearchParams({ title, subtitle: description.split(/(?<=[.?!])\s/)[0] })}`
  return {
    // The home page title stands alone; others get the site name from the template.
    title: page === "home" ? { absolute: `${title} | IPL` } : title,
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
      siteName: "DSpace · IPL",
      title,
      description,
      url,
      locale: OG_LOCALE[language],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
