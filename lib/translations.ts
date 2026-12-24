export const translations: Record<string, any> = {
  en: {
    hero: {
      title: "DSpace implementation, migration and support",
      subtitle:
        "Expert consulting and development for your DSpace digital repository. From ancient version upgrades to custom plugins and optimization.",
      cta: "Get in Touch",
      scheduleMeeting: "Schedule Meeting",
      connectAi: "Connect to AI",
      learnMore: "Learn More",
    },
    nav: {
      calculator: "Price calculator",
      siteMap: "Site map",
      onThisPage: "On this page",
      pricing: "Pricing",
      requirements: "Requirements",
      groupOffer: "Offer",
      groupDeployment: "Deployment",
      sectionPricing: "Pricing",
      groupAi: "Artificial intelligence",
      groupTools: "Tools",
      sectionDspace: "DSpace",
      sectionCheck: "Google Scholar checks",
      groupAbout: "About me",
      knownIssues: "Known DSpace issues",
      bio: "Who I am",
      timeline: "Timeline",
      questionnaire: "Questionnaire",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Services",
      connectAi: "Connect to AI",
      dataCompletion: "Data completion",
      reports: "Reports & profiles",
      caseStudies: "Case studies",
      experience: "Open source",
      download: "Download",
      toolDspace: "DSpace 10, ready to run, with AI",
      toolMcp: "AI in your DSpace repository",
      toolOaiPmh: "AI for any OAI-PMH repository",
      toolSkills: "AI reads any DSpace (Claude Code)",
      toolZ3950: "AI in library catalogues (Z39.50)",
      toolOjs: "AI in your OJS journal",
      toolDbn: "Polish National Library descriptors for DSpace",
      about: "About",
      contact: "Contact",
    },
    services: {
      title: "Services",
      subtitle: "Comprehensive DSpace solutions tailored to your needs",
      support: {
        title: "DSpace technical support",
        description:
          "Security updates, encrypted backups, disaster recovery and help when something stops working. Also for a DSpace installed by someone else. Response within 5 working days, or 1 working day in the extended plan.",
      },
      upgrade: {
        title: "Version Upgrades",
        description:
          "Upgrade your DSpace installation from versions as old as 3.x to the latest release with minimal downtime.",
      },
      translation: {
        title: "Translations",
        description: "Localize your DSpace interface to any language, ensuring accessibility for your users worldwide.",
      },
      customization: {
        title: "UI Customization",
        description:
          "Transform the look and feel of your DSpace pages to match your institutional branding and requirements.",
      },
      plugins: {
        title: "Plugin Installation",
        description: "Install and configure additional plugins like citation tools, statistics, and custom workflows.",
      },
      optimization: {
        title: "Server Optimization",
        description: "Optimize your server infrastructure for better performance, reliability, and scalability.",
      },
      ai: {
        title: "AI Connection",
        description:
          "I let AI assistants talk to your repository — I set up a connection between a language model and the DSpace API through an MCP server.",
      },
    },
    dataCompletion: {
      title: "Filling Missing Data with AI",
      intro:
        "AI can do more than search your repository — it can enrich it with data that is missing. Working from full texts and existing metadata, I can help with:",
      items: [
        { title: "Summaries from full texts", description: "Language models draft abstracts based on the full text of deposited publications." },
        { title: "Verifying summaries and completeness", description: "An LLM checks the accuracy of summaries and the completeness of record data." },
        { title: "Translating collection names into other languages", description: "AI translates the names and descriptions of collections into your chosen languages, filling in the repository's multilingual metadata." },
      ],
    },
    reports: {
      title: "Cross-cutting reports",
      intro:
        "AI can query your entire repository and turn it into cross-cutting overviews — from collection statistics to trends over time and data-quality summaries.",
      items: [
        { title: "The whole repository at once", description: "Overviews and analyses spanning every collection and document type." },
        { title: "Trends over time", description: "Growth of holdings, deposit rate and shifts in collection structure." },
        { title: "Quality and completeness", description: "Summaries of metadata gaps and record consistency." },
      ],
      ctaLabel: "See a sample report",
    },
    aiConnection: {
      title: "Connecting Your Repository to AI",
      intro:
        "Your DSpace repository holds a wealth of knowledge, and modern language models can talk to it. Using an MCP server I connect AI — Claude, ChatGPT and others — directly to the DSpace API, securely and read-only. Your repository becomes a conversation partner that can search, summarise and analyse its own contents. Here's what that gives you in practice:",
      items: [
        {
          title: "Search in plain language",
          description: "Ask 'find works about…' and the assistant searches your entire repository.",
        },
        {
          title: "Talk to the content of PDFs",
          description: "The assistant reads and summarises the full text of deposited publications.",
        },
        {
          title: "Statistics on demand",
          description: "'How many items were added this year?', 'which collections are growing fastest?'",
        },
        {
          title: "Runs on your own infrastructure",
          description: "The MCP server runs on-premise; your data never leaves your environment.",
        },
        {
          title: "Citation and bibliography export",
          description: "Generate publication lists in the format you need.",
        },
      ],
      reportTitle: "See it in action: an automated report",
      reportText: "From a single prompt, the assistant queried a DSpace repository and produced this multi-page analytical report. The data has been anonymised.",
      promptLabel: "Example prompt",
      promptText: "Using the DSpace MCP server, prepare an interesting report about this repository as a PDF.",
      reportHtml: "Interactive report (HTML)",
    },
    researcherProfile: {
      title: "Researcher profile from the repository",
      intro:
        "The same connection also works at the level of a single person. From one prompt, the assistant found the most prolific author in the repository and compiled a bibliometric profile — a publication timeline, a thematic footprint and an honest note on data quality. The example below uses public data from the DSpace Demo server.",
      promptLabel: "Example prompt",
      promptText:
        "Using the DSpace MCP server, find an author with many works and prepare a \"researcher profile\" report.",
      demoNote: "Two pages of the generated dossier — click to open the full PDF.",
      page1Alt: "Researcher profile, page 1 — heading, key figures and context",
      page2Alt: "Researcher profile, page 2 — records-per-year chart and cumulative curve",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Interactive version (HTML)",
    },
    contact: {
      title: "Get in Touch",
      subtitle: "Ready to improve your DSpace repository? Let's talk about your project.",
      email: "Email",
      phone: "Phone",
      languages: "Languages",
      languagesList: "English, Polish, basic German",
      remote: "Remote work",
      remoteText: "I work remotely and meet online. On-site visits by arrangement.",
      bookMeeting: "Book a Meeting",
      bookMeetingDescription: "Schedule a free consultation to discuss your DSpace needs and how I can help.",
      scheduleConsultation: "Schedule Consultation",
    },
    footer: {
      rights: "All rights reserved.",
      trademark: "DSpace is a trademark of LYRASIS. This site is independent and not affiliated with LYRASIS.",
      privacy: "Privacy",
    },
    experience: {
      title: "Open-source tools",
      description:
        "To make it easier for my clients and future collaborators to install DSpace, I created an Ansible scripts repository that installs DSpace 9.1 on Linux servers.",
      angularDescription:
        "dspace-angular 9.1 with improved translation scripts, simple citation export interface, and WCAG plugin.",
      mcpDescription:
        "dspace-mcp — an MCP server that lets AI assistants query any DSpace 7+ repository in plain language: search items, browse collections, count statistics and read the text of PDFs. Read-only by construction: it holds no credentials and issues nothing but GET requests.",
      olderProjects: "Older projects",
      plainTitle: "Plain JavaScript frontend for DSpace",
      plainDescription:
        "dspace-plain-frontend — the default web interface of dspace-iplweb since version 0.3.0. A replacement for the Angular application, written in plain JavaScript: pages are rendered on the server, it talks to DSpace only through the REST API, and it is extended with plugins and themes.",
      turboTitle: "Turbo: a speed experiment",
      plainBenchmarks: "Benchmarks",
      dbnTitle: "Descriptors of the National Library of Poland for DSpace",
      dbnDescription:
        "An add-on for any DSpace 10: the submission form suggests the descriptors of the National Library of Poland (DBN), the subject headings of Polish library catalogues, best match first, from the whole vocabulary (about 103,000 headings, CC0 data). No change to the database or the interfaces. With an installation guide in Polish.",
      dbnGuide: "Installation guide (Polish)",
      turboDescription:
        "dspace-turbo-frontend — a comparative experiment, not a product. A read-only frontend that reads the DSpace database directly, built to measure how fast the public pages of a repository can be. Archived.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — a remote MCP server that runs next to a DSpace 7+ repository (Docker). Staff and depositors connect their AI assistant once with their usual DSpace login (OAuth 2.1) and then search, edit metadata and deposit files with their own DSpace permissions — nothing more. Every change is previewed first and logged; nothing can be deleted.",
      mcpWriteDescription:
        "dspace-mcp-write — the write-capable counterpart of dspace-mcp: an authenticated MCP server that lets an AI assistant deposit new items, upload files, edit metadata and create collections in a DSpace 7+ repository. Deposits are draft-first — nothing becomes public without an explicit submission step — and writing can be confined to selected collections.",
      oaiPmhDescription:
        "oai-pmh-mcp — a universal MCP server for the OAI-PMH protocol: an AI assistant can query any public repository that speaks OAI-PMH — DSpace, EPrints, dLibra and others — with no per-host configuration. Read-only, with bulk harvesting, automatic pagination and hardened XML parsing.",
      downloadTeaser:
        "The simplest way to run a complete, ready-made DSpace 10: compatible with standard DSpace, with an appearance designer and convenient features, and it comes with AI included. Three steps to start.",
      downloadMore:
        "More and how to start",
      skillsDescription:
        "dspace-skills — skills for Claude Code that teach an AI assistant to read any DSpace 7+ repository through its public REST API: search, items, files, statistics. Nothing to install on the server; read-only and anonymous. Installed as a Claude Code plugin.",
      z3950Description:
        "z3950-mcp — an MCP server that lets an AI assistant search library catalogues over Z39.50 and get structured MARC 21 records back: standard bibliographic data instead of scraped web pages.",
      ojsDescription:
        "ojs-mcp — an MCP server for the Open Journal Systems REST API (OJS 3.5/3.6): the assistant sees a journal's submissions, reviews, issues and editorial statistics, and, with writing explicitly switched on, makes editorial decisions, publishes and edits metadata.",
    },
    about: {
      title: "About Me",
      subtitle: "Experienced IT professional specializing in digital repositories and DSpace",
      description:
        "With decades of experience in information technology and a deep specialization in institutional repositories, I help organizations build, maintain, and optimize their digital preservation systems.",
      itExperience: "IT Experience",
      itYears: "35+ years of professional IT experience",
      repositoryExperience: "Institutional Repositories",
      repositoryYears: "20+ years working with institutional repositories",
      dspaceExperience: "DSpace Expertise",
      dspaceYears: "5+ years of specialized DSpace development",
    },
    preparation: {
      title: "Before You Contact Me",
      subtitle:
        "Please consider these questions to help us have a more productive conversation about your DSpace needs",
      questions: [
        "What DSpace version are you currently running?",
        "What operating system are you using? (Windows - which version? Linux - which distribution and version?)",
        "What database version are you running? (Oracle or PostgreSQL - which version?)",
        "Do you need any integrations? (ORCID login, DOI registration, LDAP, Shibboleth, OAuth, etc.)",
        "What is your timeline for the installation or upgrade?",
        "Do you have a test/staging environment available for testing before production deployment? Would you like to have one?",
      ],
      note: "These questions are completely optional - I'm ready to assist you regardless! No previous IT knowledge is required. Having answers to these questions ready will help me provide you with more accurate estimates and recommendations for your DSpace project.",
    },
  },
  pl: {
    hero: {
      title: "Wsparcie techniczne, wdrożenia i migracje DSpace",
      subtitle:
        "Uruchamiam repozytoria DSpace dla uczelni i bibliotek, aktualizuję stare wersje do DSpace 10 i utrzymuję działające instalacje, także postawione przez kogoś innego.",
      cta: "Skontaktuj się",
      scheduleMeeting: "Umów spotkanie",
      connectAi: "Podłącz do AI",
      learnMore: "Dowiedz się więcej",
    },
    nav: {
      calculator: "Kalkulator ceny",
      siteMap: "Mapa strony",
      onThisPage: "Na tej stronie",
      pricing: "Cennik",
      requirements: "Wymagania",
      groupOffer: "Oferta",
      groupDeployment: "Wdrożenie",
      sectionPricing: "Wycena",
      groupAi: "Sztuczna inteligencja",
      groupTools: "Narzędzia",
      sectionDspace: "DSpace",
      sectionCheck: "Testy Google Scholar",
      groupAbout: "O mnie",
      knownIssues: "Znane problemy DSpace",
      bio: "Kim jestem",
      timeline: "Harmonogram",
      questionnaire: "Kwestionariusz",
      support: "Wsparcie techniczne",
      upgrade: "Aktualizacja DSpace",
      researchData: "Repozytorium danych",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Usługi",
      connectAi: "Podłącz do AI",
      dataCompletion: "Uzupełnianie danych",
      reports: "Raporty i sylwetki",
      caseStudies: "Realizacje",
      experience: "Open source",
      download: "Pobierz",
      toolDspace: "DSpace 10, gotowy do uruchomienia, z AI",
      toolMcp: "AI w Twoim repozytorium DSpace",
      toolOaiPmh: "AI w dowolnym repozytorium OAI-PMH",
      toolSkills: "AI czyta dowolny DSpace (Claude Code)",
      toolZ3950: "AI w katalogach bibliotek (Z39.50)",
      toolOjs: "AI w czasopiśmie OJS",
      toolDbn: "Deskryptory BN dla DSpace",
      about: "O mnie",
      contact: "Kontakt",
    },
    services: {
      title: "Usługi",
      subtitle: "Wsparcie, wdrożenie i rozwój repozytorium DSpace, w całości albo w wybranym zakresie",
      support: {
        title: "Wsparcie techniczne DSpace",
        description:
          "Serwis i utrzymanie repozytorium: aktualizacje bezpieczeństwa, szyfrowane kopie zapasowe, odtworzenie po awarii i pomoc, gdy coś przestanie działać. Także dla DSpace postawionego przez kogoś innego. Reakcja do 5 dni roboczych, a w opiece rozszerzonej do 1 dnia roboczego.",
      },
      upgrade: {
        title: "Aktualizacja i migracja",
        description:
          "Aktualizacja DSpace z wersji tak starych jak 3.x do DSpace 10 z minimalnym przestojem oraz migracja danych do DSpace z innych systemów.",
      },
      translation: {
        title: "Tłumaczenia",
        description:
          "Zlokalizuj interfejs DSpace na dowolny język, zapewniając dostępność dla użytkowników na całym świecie.",
      },
      customization: {
        title: "Dostosowanie UI",
        description: "Zmień wygląd i styl stron DSpace, aby pasowały do brandingu i wymagań Twojej instytucji.",
      },
      plugins: {
        title: "Rozbudowa i integracje",
        description:
          "Rozbudowa DSpace o nowe funkcje: eksport cytowań, statystyki, własne ścieżki akceptacji. Integracja z ORCID, DOI (DataCite, Crossref), OpenAIRE, Microsoft 365 i BPP.",
      },
      optimization: {
        title: "Optymalizacja Serwera",
        description: "Zoptymalizuj infrastrukturę serwera dla lepszej wydajności, niezawodności i skalowalności.",
      },
      ai: {
        title: "Połączenie ze Sztuczną Inteligencją",
        description:
          "Umożliwiam asystentom AI rozmowę z Twoim repozytorium — konfiguruję połączenie modelu językowego z API DSpace przez serwer MCP.",
      },
    },
    dataCompletion: {
      title: "Uzupełnianie brakujących danych przez AI",
      intro:
        "Sztuczna inteligencja potrafi nie tylko przeszukiwać repozytorium, ale też wzbogacać je o brakujące dane. Na bazie pełnych tekstów i istniejących metadanych pomagam w:",
      items: [
        { title: "Streszczenia z pełnych tekstów", description: "Modele językowe sporządzają streszczenia na podstawie pełnych tekstów zdeponowanych publikacji." },
        { title: "Weryfikacja streszczeń i kompletności", description: "LLM weryfikuje poprawność streszczeń oraz kompletność danych w rekordach." },
        { title: "Tłumaczenia nazw kolekcji na inne języki", description: "AI tłumaczy nazwy i opisy kolekcji na wybrane języki, uzupełniając wielojęzyczne metadane repozytorium." },
      ],
    },
    reports: {
      title: "Raporty przekrojowe",
      intro:
        "AI potrafi odpytać całe repozytorium i złożyć z niego przekrojowe zestawienia — od statystyk kolekcji po trendy w czasie i podsumowania jakości danych.",
      items: [
        { title: "Całe repozytorium naraz", description: "Zestawienia i analizy obejmujące wszystkie kolekcje i typy dokumentów." },
        { title: "Trendy w czasie", description: "Wzrost zasobu, tempo depozytów i zmiany w strukturze kolekcji." },
        { title: "Jakość i kompletność", description: "Podsumowania braków w metadanych i spójności rekordów." },
      ],
      ctaLabel: "Zobacz przykładowy raport",
    },
    aiConnection: {
      title: "Podłączenie repozytorium do sztucznej inteligencji",
      intro:
        "Twoje repozytorium DSpace kryje ogromną wiedzę, a nowoczesne modele językowe potrafią z nią rozmawiać. Dzięki serwerowi MCP podłączam sztuczną inteligencję — Claude, ChatGPT i inne — bezpośrednio do API DSpace, bezpiecznie i tylko do odczytu. Twoje repozytorium zamienia się w rozmówcę, który wyszuka, streści i przeanalizuje swoją zawartość. Oto co to daje w praktyce:",
      items: [
        {
          title: "Wyszukiwanie zwykłym językiem",
          description: "Pytasz «znajdź prace o…», a asystent przeszukuje całe repozytorium.",
        },
        {
          title: "Rozmowa z treścią plików PDF",
          description: "Asystent czyta i streszcza pełny tekst zdeponowanych publikacji.",
        },
        {
          title: "Statystyki na żądanie",
          description: "«Ile pozycji dodano w tym roku?», «które kolekcje rosną najszybciej?».",
        },
        {
          title: "Praca na Twojej infrastrukturze",
          description: "Serwer MCP działa on-premise — Twoje dane nie opuszczają Twojego środowiska.",
        },
        {
          title: "Eksport cytowań i bibliografii",
          description: "Generowanie list publikacji w wybranym formacie.",
        },
      ],
      reportTitle: "Zobacz to w praktyce: automatyczny raport",
      reportText: "Z jednego polecenia asystent odpytał repozytorium DSpace i przygotował ten wielostronicowy raport analityczny. Dane zostały zanonimizowane.",
      promptLabel: "Przykładowy prompt",
      promptText: "Korzystając z serwera MCP do DSpace, przygotuj interesujący raport o tym repozytorium w formie pliku PDF.",
      reportHtml: "Raport interaktywny (HTML)",
    },
    researcherProfile: {
      title: "Sylwetka badacza na podstawie repozytorium",
      intro:
        "To samo połączenie działa również na poziomie pojedynczej osoby. Z jednego polecenia asystent znalazł najbardziej produktywnego autora w repozytorium i zbudował sylwetkę bibliometryczną — oś czasu publikacji, ślad tematyczny oraz uczciwą notę o jakości danych. Poniższy przykład korzysta z publicznych danych serwera DSpace Demo.",
      promptLabel: "Przykładowy prompt",
      promptText:
        "Korzystając z serwera MCP do DSpace, znajdź autora z wieloma pracami i przygotuj raport „sylwetka badacza”.",
      demoNote: "Dwie strony wygenerowanego dossier — kliknij, aby otworzyć pełny PDF.",
      page1Alt: "Sylwetka badacza, strona 1 — nagłówek, kluczowe liczby i kontekst",
      page2Alt: "Sylwetka badacza, strona 2 — wykres rekordów na rok i krzywa skumulowana",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Wersja interaktywna (HTML)",
    },
    contact: {
      title: "Skontaktuj się",
      subtitle: "Gotowy na ulepszenie swojego repozytorium DSpace? Porozmawiajmy o Twoim projekcie.",
      email: "Email",
      phone: "Telefon",
      languages: "Języki",
      languagesList: "Angielski, polski",
      remote: "Praca zdalna",
      remoteText: "Pracuję zdalnie i prowadzę spotkania online. Wizyty na miejscu są możliwe po uzgodnieniu.",
      bookMeeting: "Umów spotkanie",
      bookMeetingDescription: "Zaplanuj bezpłatną konsultację, aby omówić swoje potrzeby DSpace i jak mogę pomóc.",
      scheduleConsultation: "Zaplanuj konsultację",
    },
    footer: {
      rights: "Wszelkie prawa zastrzeżone.",
      trademark: "DSpace jest znakiem towarowym LYRASIS. Ta strona jest niezależna i niepowiązana z LYRASIS.",
      privacy: "Prywatność",
    },
    experience: {
      title: "Narzędzia open source",
      description:
        "Aby ułatwić moim Klientom i przyszłym współpracownikom instalację DSpace, stworzyłem repozytorium skryptów Ansible instalujące DSpace 9.1 na serwerach Linux.",
      angularDescription:
        "dspace-angular 9.1 z ulepszonymi skryptami tłumaczącymi, interfejsem do prostego eksportu cytowań i pluginem WCAG.",
      mcpDescription:
        "dspace-mcp — serwer MCP pozwalający asystentom AI odpytywać dowolne repozytorium DSpace 7+ zwykłym językiem: wyszukiwanie pozycji, przeglądanie kolekcji, statystyki i odczyt treści plików PDF. Tylko do odczytu z samej konstrukcji: nie przechowuje żadnych poświadczeń i wysyła wyłącznie żądania GET.",
      olderProjects: "Starsze projekty",
      plainTitle: "Front-end DSpace w czystym JavaScripcie",
      plainDescription:
        "dspace-plain-frontend — domyślny interfejs dspace-iplweb od wersji 0.3.0. Zastępuje aplikację Angular front-endem napisanym w czystym JavaScripcie: strony są renderowane na serwerze, z DSpace rozmawia wyłącznie przez REST API, a rozszerza się go wtyczkami i motywami.",
      turboTitle: "Turbo: eksperyment z szybkością",
      plainBenchmarks: "Pomiary szybkości",
      dbnTitle: "Deskryptory Biblioteki Narodowej dla DSpace",
      dbnDescription:
        "Dodatek do dowolnego DSpace 10: formularz wprowadzania pozycji podpowiada Deskryptory Biblioteki Narodowej (DBN), czyli hasła przedmiotowe polskich katalogów bibliotecznych, od najlepiej pasujących, z całego słownika (ok. 103 tys. haseł, dane na licencji CC0). Bez zmian w bazie danych i interfejsach. Z instrukcją instalacji.",
      dbnGuide: "Instrukcja instalacji",
      turboDescription:
        "dspace-turbo-frontend — eksperyment porównawczy, nie produkt. Front-end tylko do odczytu, który czyta bazę danych DSpace bezpośrednio; powstał, żeby zmierzyć, jak szybkie mogą być publiczne strony repozytorium. Zarchiwizowany.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — zdalny serwer MCP uruchamiany obok repozytorium DSpace 7+ (Docker). Bibliotekarze i deponujący raz łączą asystenta AI zwykłym logowaniem do DSpace (OAuth 2.1), a potem wyszukują, poprawiają metadane i deponują pliki z własnymi uprawnieniami w DSpace — i niczym więcej. Każda zmiana jest najpierw pokazywana do akceptacji i zapisywana w dzienniku; usuwać nie można niczego.",
      mcpWriteDescription:
        "dspace-mcp-write — piszący odpowiednik dspace-mcp: uwierzytelniony serwer MCP, dzięki któremu asystent AI deponuje nowe pozycje, wgrywa pliki, edytuje metadane i zakłada kolekcje w repozytorium DSpace 7+. Deponowanie zaczyna się od wersji roboczej — nic nie trafia do publicznego obiegu bez jawnego kroku zgłoszenia — a zapis można ograniczyć do wybranych kolekcji.",
      oaiPmhDescription:
        "oai-pmh-mcp — uniwersalny serwer MCP dla protokołu OAI-PMH: asystent AI może odpytywać dowolne publiczne repozytorium obsługujące OAI-PMH — DSpace, EPrints, dLibra i inne — bez konfiguracji per host. Tylko do odczytu, z masowym pobieraniem danych (harvesting), automatycznym stronicowaniem i utwardzonym parsowaniem XML.",
      downloadTeaser:
        "Najprostszy sposób, żeby uruchomić gotowy, kompletny DSpace 10: zgodny ze standardowym DSpace, z projektantem wyglądu, wygodnymi funkcjami i AI w zestawie. Start w trzech krokach.",
      downloadMore:
        "Więcej i instrukcja uruchomienia",
      skillsDescription:
        "dspace-skills — umiejętności (skills) dla Claude Code, dzięki którym asystent AI czyta dowolne repozytorium DSpace 7+ przez jego publiczne REST API: wyszukiwanie, pozycje, pliki, statystyki. Bez instalowania czegokolwiek na serwerze; tylko odczyt, bez logowania. Instalowane jako wtyczka Claude Code.",
      z3950Description:
        "z3950-mcp — serwer MCP, przez który asystent AI przeszukuje katalogi bibliotek protokołem Z39.50 i dostaje uporządkowane rekordy MARC 21: standardowe dane bibliograficzne zamiast treści zeskrobanych ze stron.",
      ojsDescription:
        "ojs-mcp — serwer MCP dla REST API Open Journal Systems (OJS 3.5/3.6): asystent widzi zgłoszenia, recenzje, numery i statystyki redakcyjne czasopisma, a po jawnym włączeniu zapisu podejmuje decyzje redakcyjne, publikuje i poprawia metadane.",
    },
    about: {
      title: "O mnie",
      subtitle: "Doświadczony specjalista IT specjalizujący się w repozytoriach cyfrowych i DSpace",
      description:
        "Z wieloletnim doświadczeniem w technologiach informatycznych i głęboką specjalizacją w repozytoriach instytucjonalnych, pomagam organizacjom budować, utrzymywać i optymalizować ich systemy cyfrowej archiwizacji.",
      itExperience: "Doświadczenie IT",
      itYears: "35+ lat profesjonalnego doświadczenia IT",
      repositoryExperience: "Repozytoria instytucjonalne",
      repositoryYears: "20+ lat pracy z repozytoriami instytucjonalnymi",
      dspaceExperience: "Doświadczenie z DSpace",
      dspaceYears: "5+ lat specjalizowanego rozwoju DSpace",
    },
    preparation: {
      title: "Zanim się skontaktujesz",
      subtitle:
        "Proszę rozważyć te pytania, aby pomóc nam przeprowadzić bardziej produktywną rozmowę o Twoich potrzebach DSpace",
      questions: [
        "Jaką wersję DSpace obecnie używasz?",
        "Jakiego systemu operacyjnego używasz? (Windows - która wersja? Linux - która dystrybucja i wersja?)",
        "Jaką wersję bazy danych używasz? (Oracle lub PostgreSQL - która wersja?)",
        "Czy potrzebujesz jakichś integracji? (logowanie ORCID, rejestracja DOI, LDAP, Shibboleth, OAuth, itp.)",
        "Jaki jest Twój harmonogram instalacji lub aktualizacji?",
        "Czy masz dostępne środowisko testowe/stagingowe do testowania przed wdrożeniem produkcyjnym? Czy chciałbyś je mieć?",
      ],
      note: "Te pytania są całkowicie opcjonalne - jestem gotowy Ci pomóc niezależnie od tego! Nie jest wymagana wcześniejsza wiedza IT. Posiadanie odpowiedzi na te pytania pomoże mi dostarczyć bardziej dokładne szacunki i rekomendacje dla Twojego projektu DSpace.",
    },
  },
  de: {
    hero: {
      title: "DSpace: Einführung, Migration und Betreuung",
      subtitle:
        "Expertenberatung und -entwicklung für Ihr digitales DSpace-Repository. Von alten Versions-Upgrades bis zu benutzerdefinierten Plugins und Optimierung.",
      cta: "Kontakt aufnehmen",
      scheduleMeeting: "Termin vereinbaren",
      connectAi: "Mit KI verbinden",
      learnMore: "Mehr erfahren",
    },
    nav: {
      calculator: "Preisrechner",
      siteMap: "Seitenübersicht",
      onThisPage: "Auf dieser Seite",
      pricing: "Preise",
      requirements: "Anforderungen",
      groupOffer: "Angebot",
      groupDeployment: "Einführung",
      sectionPricing: "Preise",
      groupAi: "Künstliche Intelligenz",
      groupTools: "Werkzeuge",
      sectionDspace: "DSpace",
      groupAbout: "Über mich",
      knownIssues: "Bekannte DSpace-Probleme",
      bio: "Wer ich bin",
      timeline: "Ablauf",
      questionnaire: "Fragebogen",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Leistungen",
      connectAi: "Mit KI verbinden",
      dataCompletion: "Datenergänzung",
      reports: "Berichte & Profile",
      caseStudies: "Projektbeispiele",
      experience: "Open Source",
      download: "Download",
      toolDspace: "DSpace 10, startbereit, mit KI",
      toolMcp: "KI in Ihrem DSpace-Repository",
      toolOaiPmh: "KI für jedes OAI-PMH-Repository",
      toolSkills: "KI liest jedes DSpace (Claude Code)",
      toolZ3950: "KI in Bibliothekskatalogen (Z39.50)",
      toolOjs: "KI in Ihrer OJS-Zeitschrift",
      toolDbn: "Deskriptoren der Polnischen Nationalbibliothek für DSpace",
      about: "Über mich",
      contact: "Kontakt",
    },
    services: {
      title: "Dienstleistungen",
      subtitle: "Umfassende DSpace-Lösungen, die auf Ihre Bedürfnisse zugeschnitten sind",
      support: {
        title: "Technischer Support für DSpace",
        description:
          "Sicherheitsupdates, verschlüsselte Backups, Wiederherstellung nach Ausfällen und Hilfe, wenn etwas nicht mehr funktioniert. Auch für ein DSpace, das jemand anderes eingerichtet hat. Reaktion innerhalb von 5 Werktagen, bei erweiterter Betreuung innerhalb eines Werktags.",
      },
      upgrade: {
        title: "Versions-Upgrades",
        description:
          "Aktualisieren Sie Ihre DSpace-Installation von Versionen ab 3.x auf die neueste Version mit minimaler Ausfallzeit.",
      },
      translation: {
        title: "Übersetzungen",
        description:
          "Lokalisieren Sie Ihre DSpace-Oberfläche in jede Sprache und gewährleisten Sie weltweite Zugänglichkeit für Ihre Benutzer.",
      },
      customization: {
        title: "UI-Anpassung",
        description:
          "Verwandeln Sie das Aussehen Ihrer DSpace-Seiten, um Ihrem institutionellen Branding und Anforderungen zu entsprechen.",
      },
      plugins: {
        title: "Plugin-Installation",
        description:
          "Installieren und konfigurieren Sie zusätzliche Plugins wie Zitiertools, Statistiken und benutzerdefinierte Workflows.",
      },
      optimization: {
        title: "Server-Optimierung",
        description:
          "Optimieren Sie Ihre Server-Infrastruktur für bessere Leistung, Zuverlässigkeit und Skalierbarkeit.",
      },
      ai: {
        title: "Anbindung an Künstliche Intelligenz",
        description:
          "Ich ermögliche KI-Assistenten das Gespräch mit Ihrem Repository — ich richte die Verbindung eines Sprachmodells mit der DSpace-API über einen MCP-Server ein.",
      },
    },
    dataCompletion: {
      title: "Fehlende Daten mit KI ergänzen",
      intro:
        "KI kann Ihr Repository nicht nur durchsuchen, sondern es auch um fehlende Daten anreichern. Auf Basis von Volltexten und vorhandenen Metadaten helfe ich bei:",
      items: [
        { title: "Zusammenfassungen aus Volltexten", description: "Sprachmodelle erstellen Abstracts auf Basis der Volltexte hinterlegter Publikationen." },
        { title: "Prüfung von Zusammenfassungen und Vollständigkeit", description: "Ein LLM prüft die Richtigkeit der Zusammenfassungen und die Vollständigkeit der Datensätze." },
        { title: "Übersetzung von Sammlungsnamen in andere Sprachen", description: "Die KI übersetzt Namen und Beschreibungen von Sammlungen in die gewünschten Sprachen und vervollständigt die mehrsprachigen Metadaten des Repositoriums." },
      ],
    },
    reports: {
      title: "Übergreifende Berichte",
      intro:
        "Die KI kann Ihr gesamtes Repository abfragen und daraus übergreifende Auswertungen erstellen — von Sammlungsstatistiken über zeitliche Trends bis zu Zusammenfassungen der Datenqualität.",
      items: [
        { title: "Das ganze Repository auf einmal", description: "Übersichten und Analysen über alle Sammlungen und Dokumenttypen hinweg." },
        { title: "Zeitliche Trends", description: "Wachstum des Bestands, Einreichungsrate und Veränderungen der Sammlungsstruktur." },
        { title: "Qualität und Vollständigkeit", description: "Zusammenfassungen von Metadatenlücken und Datensatzkonsistenz." },
      ],
      ctaLabel: "Beispielbericht ansehen",
    },
    researcherProfile: {
      title: "Forscherprofil aus dem Repository",
      intro:
        "Dieselbe Verbindung funktioniert auch auf der Ebene einer einzelnen Person. Aus einer einzigen Anweisung fand der Assistent den produktivsten Autor im Repository und erstellte ein bibliometrisches Profil — eine Publikationszeitleiste, einen thematischen Fußabdruck und eine ehrliche Anmerkung zur Datenqualität. Das folgende Beispiel nutzt öffentliche Daten des DSpace-Demo-Servers.",
      promptLabel: "Beispiel-Prompt",
      promptText:
        "Finde mit dem DSpace-MCP-Server einen Autor mit vielen Arbeiten und erstelle einen Bericht „Forscherprofil“.",
      demoNote: "Zwei Seiten des generierten Dossiers — klicken, um das vollständige PDF zu öffnen.",
      page1Alt: "Forscherprofil, Seite 1 — Überschrift, Kennzahlen und Kontext",
      page2Alt: "Forscherprofil, Seite 2 — Diagramm der Datensätze pro Jahr und kumulative Kurve",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Interaktive Version (HTML)",
    },
    aiConnection: {
      title: "Ihr Repository mit künstlicher Intelligenz verbinden",
      intro:
        "Ihr DSpace-Repository birgt enormes Wissen, und moderne Sprachmodelle können damit sprechen. Über einen MCP-Server verbinde ich künstliche Intelligenz — Claude, ChatGPT und andere — direkt mit der DSpace-API, sicher und ausschließlich lesend. Ihr Repository wird zum Gesprächspartner, der seine eigenen Inhalte durchsuchen, zusammenfassen und analysieren kann. Das bringt Ihnen in der Praxis:",
      items: [
        {
          title: "Suche in natürlicher Sprache",
          description: "Sie fragen «finde Arbeiten über…», und der Assistent durchsucht Ihr gesamtes Repository.",
        },
        {
          title: "Gespräch mit dem Inhalt der PDFs",
          description: "Der Assistent liest den Volltext hinterlegter Publikationen und fasst ihn zusammen.",
        },
        {
          title: "Statistiken auf Abruf",
          description: "«Wie viele Objekte wurden dieses Jahr hinzugefügt?», «welche Sammlungen wachsen am schnellsten?»",
        },
        {
          title: "Läuft auf Ihrer eigenen Infrastruktur",
          description: "Der MCP-Server läuft on-premise — Ihre Daten verlassen Ihre Umgebung nicht.",
        },
        {
          title: "Export von Zitaten und Bibliografien",
          description: "Erstellung von Publikationslisten im gewünschten Format.",
        },
      ],
      reportTitle: "So sieht es in der Praxis aus: ein automatischer Bericht",
      reportText: "Aus einer einzigen Anweisung hat der Assistent ein DSpace-Repository abgefragt und diesen mehrseitigen Analysebericht erstellt. Die Daten wurden anonymisiert.",
      promptLabel: "Beispiel-Prompt",
      promptText: "Erstelle mit dem DSpace-MCP-Server einen interessanten Bericht über dieses Repository als PDF.",
      reportHtml: "Interaktiver Bericht (HTML)",
    },
    contact: {
      title: "Kontakt aufnehmen",
      subtitle: "Bereit, Ihr DSpace-Repository zu verbessern? Lassen Sie uns über Ihr Projekt sprechen.",
      email: "E-Mail",
      phone: "Telefon",
      languages: "Sprachen",
      languagesList: "Englisch, Polnisch, wenig Deutsch",
      remote: "Arbeit aus der Ferne",
      remoteText: "Ich arbeite aus der Ferne und führe Besprechungen online. Vor-Ort-Termine nach Absprache.",
      bookMeeting: "Termin buchen",
      bookMeetingDescription: "Vereinbaren Sie eine kostenlose Beratung, um Ihre DSpace-Anforderungen zu besprechen.",
      scheduleConsultation: "Beratung vereinbaren",
    },
    footer: {
      rights: "Alle Rechte vorbehalten.",
      trademark: "DSpace ist eine Marke von LYRASIS. Diese Website ist unabhängig und nicht mit LYRASIS verbunden.",
      privacy: "Datenschutz",
    },
    experience: {
      title: "Open-Source-Werkzeuge",
      description:
        "Um meinen Kunden und zukünftigen Mitarbeitern die Installation von DSpace zu erleichtern, habe ich ein Ansible-Skript-Repository erstellt, das DSpace 9.1 auf Linux-Servern installiert.",
      angularDescription:
        "dspace-angular 9.1 mit verbesserten Übersetzungsskripten, einfacher Zitierexport-Schnittstelle und WCAG-Plugin.",
      mcpDescription:
        "dspace-mcp — ein MCP-Server, mit dem KI-Assistenten jedes DSpace-7+-Repository in natürlicher Sprache abfragen können: Items suchen, Sammlungen durchstöbern, Statistiken zählen und PDF-Texte lesen. Konstruktionsbedingt schreibgeschützt: keine Zugangsdaten, ausschließlich GET-Anfragen.",
      olderProjects: "Ältere Projekte",
      downloadTeaser:
        "Der einfachste Weg, ein komplettes, fertiges DSpace 10 zu betreiben: kompatibel mit Standard-DSpace, mit Design-Editor und praktischen Funktionen, und KI ist inklusive. Drei Schritte bis zum Start.",
      downloadMore:
        "Mehr und erste Schritte",
      skillsDescription:
        "dspace-skills — Skills für Claude Code, die einem KI-Assistenten beibringen, jedes DSpace-7+-Repository über seine öffentliche REST API zu lesen: Suche, Items, Dateien, Statistiken. Auf dem Server muss nichts installiert werden; nur lesend und anonym. Wird als Claude-Code-Plugin installiert.",
      z3950Description:
        "z3950-mcp — ein MCP-Server, mit dem ein KI-Assistent Bibliothekskataloge über Z39.50 durchsucht und strukturierte MARC 21-Datensätze zurückerhält: standardisierte bibliografische Daten statt ausgelesener Webseiten.",
      ojsDescription:
        "ojs-mcp — ein MCP-Server für die REST API von Open Journal Systems (OJS 3.5/3.6): Der Assistent sieht Einreichungen, Begutachtungen, Ausgaben und redaktionelle Statistiken einer Zeitschrift und trifft, wenn Schreibzugriff ausdrücklich aktiviert ist, redaktionelle Entscheidungen, veröffentlicht und bearbeitet Metadaten.",
      plainTitle: "DSpace-Frontend in reinem JavaScript",
      plainDescription:
        "dspace-plain-frontend — seit Version 0.3.0 die Standardoberfläche von dspace-iplweb. Ersetzt die Angular-Anwendung durch ein Frontend in reinem JavaScript: Die Seiten werden auf dem Server gerendert, mit DSpace spricht es nur über die REST-API, erweitert wird es mit Plugins und Themes.",
      turboTitle: "Turbo: ein Geschwindigkeitsexperiment",
      plainBenchmarks: "Messungen",
      dbnTitle: "Deskriptoren der Polnischen Nationalbibliothek für DSpace",
      dbnDescription:
        "Ein Add-on für jedes DSpace 10: Das Eingabeformular schlägt die Deskriptoren der Polnischen Nationalbibliothek (DBN) vor, die Schlagwörter polnischer Bibliothekskataloge, beste Treffer zuerst, aus dem gesamten Vokabular (etwa 103.000 Schlagwörter, CC0-Daten). Keine Änderung an Datenbank und Schnittstellen. Mit Installationsanleitung auf Polnisch.",
      dbnGuide: "Installationsanleitung (Polnisch)",
      turboDescription:
        "dspace-turbo-frontend — ein Vergleichsexperiment, kein Produkt. Ein rein lesendes Frontend, das die DSpace-Datenbank direkt liest; gebaut, um zu messen, wie schnell die öffentlichen Seiten eines Repositoriums sein können. Archiviert.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — ein entfernter MCP-Server, der neben einem DSpace-7+-Repositorium läuft (Docker). Mitarbeitende und Einreichende verbinden ihren KI-Assistenten einmal mit dem gewohnten DSpace-Login (OAuth 2.1) und suchen, bearbeiten Metadaten und reichen Dateien ein — mit genau ihren DSpace-Rechten. Jede Änderung wird erst als Vorschau gezeigt und protokolliert; löschen lässt sich nichts.",
      mcpWriteDescription:
        "dspace-mcp-write — das schreibfähige Gegenstück zu dspace-mcp: ein authentifizierter MCP-Server, mit dem ein KI-Assistent neue Items einstellt, Dateien hochlädt, Metadaten bearbeitet und Sammlungen anlegt — in einem DSpace-7+-Repository. Einreichungen beginnen als Entwurf — nichts wird ohne einen ausdrücklichen Einreichungsschritt öffentlich — und Schreibzugriffe lassen sich auf ausgewählte Sammlungen beschränken.",
      oaiPmhDescription:
        "oai-pmh-mcp — ein universeller MCP-Server für das OAI-PMH-Protokoll: Ein KI-Assistent kann jedes öffentliche OAI-PMH-Repositorium abfragen — DSpace, EPrints, dLibra und andere — ohne Konfiguration pro Host. Nur-Lese-Zugriff, mit Massen-Harvesting, automatischer Paginierung und gehärtetem XML-Parsing.",
    },
    about: {
      title: "Über mich",
      subtitle: "Erfahrener IT-Profi mit Spezialisierung auf digitale Repositorien und DSpace",
      description:
        "Mit jahrzehntelanger Erfahrung in der Informationstechnologie und einer tiefen Spezialisierung auf institutionelle Repositorien helfe ich Organisationen beim Aufbau, der Wartung und Optimierung ihrer digitalen Archivierungssysteme.",
      itExperience: "IT-Erfahrung",
      itYears: "35+ Jahre professionelle IT-Erfahrung",
      repositoryExperience: "Institutionelle Repositorien",
      repositoryYears: "20+ Jahre Arbeit mit institutionellen Repositorien",
      dspaceExperience: "DSpace-Expertise",
      dspaceYears: "5+ Jahre spezialisierte DSpace-Entwicklung",
    },
    preparation: {
      title: "Bevor Sie mich kontaktieren",
      subtitle:
        "Bitte berücksichtigen Sie diese Fragen, um ein produktiveres Gespräch über Ihre DSpace-Anforderungen zu führen",
      questions: [
        "Welche DSpace-Version verwenden Sie derzeit?",
        "Welches Betriebssystem verwenden Sie? (Windows - welche Version? Linux - welche Distribution und Version?)",
        "Welche Datenbankversion verwenden Sie? (Oracle oder PostgreSQL - welche Version?)",
        "Benötigen Sie Integrationen? (ORCID-Login, DOI-Registrierung, LDAP, Shibboleth, OAuth, usw.)",
        "Was ist Ihr Zeitplan für die Installation oder das Upgrade?",
        "Haben Sie eine Test-/Staging-Umgebung für Tests vor der Produktionsbereitstellung? Möchten Sie eine haben?",
      ],
      note: "Diese Fragen sind völlig optional - ich bin bereit, Ihnen trotzdem zu helfen! Keine IT-Vorkenntnisse erforderlich. Wenn Sie Antworten auf diese Fragen bereit haben, kann ich Ihnen genauere Schätzungen und Empfehlungen für Ihr DSpace-Projekt geben.",
    },
  },
  fr: {
    hero: {
      title: "Mise en place, migration et maintenance de DSpace",
      subtitle:
        "Conseil et développement experts pour votre dépôt numérique DSpace. Des mises à niveau de versions anciennes aux plugins personnalisés et à l'optimisation.",
      cta: "Nous contacter",
      scheduleMeeting: "Planifier une réunion",
      connectAi: "Connecter à l'IA",
      learnMore: "En savoir plus",
    },
    nav: {
      calculator: "Calculateur de prix",
      siteMap: "Plan du site",
      onThisPage: "Sur cette page",
      pricing: "Tarifs",
      requirements: "Prérequis",
      groupOffer: "Offre",
      groupDeployment: "Déploiement",
      sectionPricing: "Tarifs",
      groupAi: "Intelligence artificielle",
      groupTools: "Outils",
      sectionDspace: "DSpace",
      groupAbout: "À propos",
      knownIssues: "Problèmes connus de DSpace",
      bio: "Qui suis-je",
      timeline: "Déroulement",
      questionnaire: "Questionnaire",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Services",
      connectAi: "Connecter à l'IA",
      dataCompletion: "Complétion des données",
      reports: "Rapports & profils",
      caseStudies: "Réalisations",
      experience: "Open source",
      download: "Télécharger",
      toolDspace: "DSpace 10, prêt à l'emploi, avec l'IA",
      toolMcp: "L'IA dans votre dépôt DSpace",
      toolOaiPmh: "L'IA pour tout dépôt OAI-PMH",
      toolSkills: "L'IA lit n'importe quel DSpace (Claude Code)",
      toolZ3950: "L'IA dans les catalogues de bibliothèques (Z39.50)",
      toolOjs: "L'IA dans votre revue OJS",
      toolDbn: "Descripteurs de la BN de Pologne pour DSpace",
      about: "À propos",
      contact: "Contact",
    },
    services: {
      title: "Services",
      subtitle: "Solutions DSpace complètes adaptées à vos besoins",
      support: {
        title: "Support technique DSpace",
        description:
          "Mises à jour de sécurité, sauvegardes chiffrées, reprise après incident et aide en cas de panne. Aussi pour un DSpace installé par un autre prestataire. Réponse sous 5 jours ouvrés, ou 1 jour ouvré avec la formule étendue.",
      },
      upgrade: {
        title: "Mises à niveau de version",
        description:
          "Mettez à niveau votre installation DSpace depuis des versions aussi anciennes que 3.x vers la dernière version avec un temps d'arrêt minimal.",
      },
      translation: {
        title: "Traductions",
        description:
          "Localisez votre interface DSpace dans n'importe quelle langue, garantissant l'accessibilité pour vos utilisateurs du monde entier.",
      },
      customization: {
        title: "Personnalisation UI",
        description:
          "Transformez l'apparence de vos pages DSpace pour correspondre à votre image de marque institutionnelle et à vos exigences.",
      },
      plugins: {
        title: "Installation de plugins",
        description:
          "Installez et configurez des plugins supplémentaires comme des outils de citation, des statistiques et des flux de travail personnalisés.",
      },
      optimization: {
        title: "Optimisation du serveur",
        description:
          "Optimisez votre infrastructure serveur pour de meilleures performances, fiabilité et évolutivité.",
      },
      ai: {
        title: "Connexion à l'Intelligence Artificielle",
        description:
          "Je permets aux assistants IA de dialoguer avec votre dépôt — je configure la connexion d'un modèle de langage à l'API DSpace via un serveur MCP.",
      },
    },
    dataCompletion: {
      title: "Compléter les données manquantes grâce à l'IA",
      intro:
        "L'IA peut faire plus que rechercher dans votre dépôt : elle peut l'enrichir avec les données manquantes. À partir des textes intégraux et des métadonnées existantes, je vous aide à :",
      items: [
        { title: "Résumés à partir des textes intégraux", description: "Les modèles de langage rédigent des résumés à partir du texte intégral des publications déposées." },
        { title: "Vérification des résumés et de la complétude", description: "Un LLM contrôle l'exactitude des résumés et la complétude des données des notices." },
        { title: "Traduction des noms de collections dans d'autres langues", description: "L'IA traduit les noms et descriptions des collections dans les langues de votre choix, complétant les métadonnées multilingues du dépôt." },
      ],
    },
    reports: {
      title: "Rapports transversaux",
      intro:
        "L'IA peut interroger l'ensemble de votre dépôt et en tirer des synthèses transversales — des statistiques de collections aux tendances dans le temps et aux résumés de qualité des données.",
      items: [
        { title: "Tout le dépôt d'un coup", description: "Synthèses et analyses couvrant toutes les collections et tous les types de documents." },
        { title: "Tendances dans le temps", description: "Croissance du fonds, rythme des dépôts et évolution de la structure des collections." },
        { title: "Qualité et complétude", description: "Résumés des lacunes de métadonnées et de la cohérence des notices." },
      ],
      ctaLabel: "Voir un exemple de rapport",
    },
    researcherProfile: {
      title: "Profil de chercheur à partir du dépôt",
      intro:
        "La même connexion fonctionne aussi à l'échelle d'une seule personne. À partir d'une seule instruction, l'assistant a trouvé l'auteur le plus prolifique du dépôt et a constitué un profil bibliométrique — une chronologie des publications, une empreinte thématique et une note honnête sur la qualité des données. L'exemple ci-dessous utilise les données publiques du serveur DSpace Demo.",
      promptLabel: "Exemple d'invite",
      promptText:
        "À l'aide du serveur MCP pour DSpace, trouve un auteur ayant de nombreux travaux et prépare un rapport « profil de chercheur ».",
      demoNote: "Deux pages du dossier généré — cliquez pour ouvrir le PDF complet.",
      page1Alt: "Profil de chercheur, page 1 — titre, chiffres clés et contexte",
      page2Alt: "Profil de chercheur, page 2 — graphique des notices par an et courbe cumulative",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Version interactive (HTML)",
    },
    aiConnection: {
      title: "Connecter votre dépôt à l'intelligence artificielle",
      intro:
        "Votre dépôt DSpace recèle une richesse de connaissances, et les modèles de langage modernes peuvent dialoguer avec elles. Grâce à un serveur MCP, je connecte l'intelligence artificielle — Claude, ChatGPT et d'autres — directement à l'API DSpace, en toute sécurité et en lecture seule. Votre dépôt devient un interlocuteur capable de rechercher, résumer et analyser son propre contenu. Voici ce que cela apporte en pratique :",
      items: [
        {
          title: "Recherche en langage naturel",
          description: "Vous demandez « trouve les travaux sur… » et l'assistant parcourt tout votre dépôt.",
        },
        {
          title: "Dialogue avec le contenu des PDF",
          description: "L'assistant lit et résume le texte intégral des publications déposées.",
        },
        {
          title: "Statistiques à la demande",
          description: "« Combien d'éléments ajoutés cette année ? », « quelles collections croissent le plus vite ? »",
        },
        {
          title: "Fonctionne sur votre propre infrastructure",
          description: "Le serveur MCP s'exécute sur site — vos données ne quittent pas votre environnement.",
        },
        {
          title: "Export de citations et de bibliographies",
          description: "Génération de listes de publications au format souhaité.",
        },
      ],
      reportTitle: "En pratique : un rapport automatisé",
      reportText: "À partir d'une seule instruction, l'assistant a interrogé un dépôt DSpace et produit ce rapport analytique de plusieurs pages. Les données ont été anonymisées.",
      promptLabel: "Exemple d'invite",
      promptText: "À l'aide du serveur MCP pour DSpace, préparez un rapport intéressant sur ce dépôt au format PDF.",
      reportHtml: "Rapport interactif (HTML)",
    },
    contact: {
      title: "Nous contacter",
      subtitle: "Prêt à améliorer votre dépôt DSpace ? Parlons de votre projet.",
      email: "Email",
      phone: "Téléphone",
      languages: "Langues",
      languagesList: "Anglais, polonais, notions d'allemand",
      remote: "Travail à distance",
      remoteText: "Je travaille à distance et les réunions se tiennent en ligne. Des déplacements sur site sont possibles sur accord préalable.",
      bookMeeting: "Réserver une réunion",
      bookMeetingDescription: "Planifiez une consultation gratuite pour discuter de vos besoins DSpace.",
      scheduleConsultation: "Planifier une consultation",
    },
    footer: {
      rights: "Tous droits réservés.",
      trademark: "DSpace est une marque de LYRASIS. Ce site est indépendant et sans lien avec LYRASIS.",
      privacy: "Confidentialité",
    },
    experience: {
      title: "Outils open source",
      description:
        "Pour faciliter l'installation de DSpace pour mes clients et futurs collaborateurs, j'ai créé un référentiel de scripts Ansible qui installe DSpace 9.1 sur les serveurs Linux.",
      angularDescription:
        "dspace-angular 9.1 avec scripts de traduction améliorés, interface simple d'export de citations et plugin WCAG.",
      mcpDescription:
        "dspace-mcp — un serveur MCP qui permet aux assistants IA d'interroger n'importe quel dépôt DSpace 7+ en langage naturel : recherche d'items, parcours des collections, statistiques et lecture du texte des PDF. En lecture seule par conception : aucun identifiant stocké, uniquement des requêtes GET.",
      olderProjects: "Projets plus anciens",
      downloadTeaser:
        "Le moyen le plus simple de faire tourner un DSpace 10 complet et prêt à l'emploi : compatible avec DSpace standard, avec un éditeur d'apparence et des fonctions pratiques, et l'IA incluse. Trois étapes pour démarrer.",
      downloadMore:
        "En savoir plus et démarrer",
      skillsDescription:
        "dspace-skills — des skills pour Claude Code qui apprennent à un assistant IA à lire n'importe quel dépôt DSpace 7+ via sa REST API publique : recherche, items, fichiers, statistiques. Rien à installer sur le serveur ; en lecture seule et anonyme. S'installe comme plugin Claude Code.",
      z3950Description:
        "z3950-mcp — un serveur MCP qui permet à un assistant IA d'interroger les catalogues de bibliothèques via Z39.50 et d'obtenir des notices MARC 21 structurées : des données bibliographiques standard plutôt que des pages web extraites.",
      ojsDescription:
        "ojs-mcp — un serveur MCP pour la REST API d'Open Journal Systems (OJS 3.5/3.6) : l'assistant voit les soumissions, les évaluations, les numéros et les statistiques éditoriales d'une revue et, lorsque l'écriture est explicitement activée, prend des décisions éditoriales, publie et modifie les métadonnées.",
      plainTitle: "Frontend DSpace en JavaScript pur",
      plainDescription:
        "dspace-plain-frontend — l’interface par défaut de dspace-iplweb depuis la version 0.3.0. Remplace l’application Angular par un frontend écrit en JavaScript pur : les pages sont rendues côté serveur, il ne communique avec DSpace que par l’API REST et s’étend par des plugins et des thèmes.",
      turboTitle: "Turbo : une expérience sur la vitesse",
      plainBenchmarks: "Mesures",
      dbnTitle: "Descripteurs de la Bibliothèque nationale de Pologne pour DSpace",
      dbnDescription:
        "Un module pour tout DSpace 10 : le formulaire de dépôt propose les descripteurs de la Bibliothèque nationale de Pologne (DBN), les vedettes-matière des catalogues polonais, les meilleures correspondances d'abord, sur tout le vocabulaire (environ 103 000 vedettes, données CC0). Sans changement de la base de données ni des interfaces. Guide d'installation en polonais.",
      dbnGuide: "Guide d'installation (polonais)",
      turboDescription:
        "dspace-turbo-frontend — une expérience comparative, pas un produit. Un frontend en lecture seule qui lit directement la base de données de DSpace, conçu pour mesurer à quel point les pages publiques d’un dépôt peuvent être rapides. Archivé.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — un serveur MCP distant installé à côté d'un dépôt DSpace 7+ (Docker). Le personnel et les déposants connectent une fois leur assistant IA avec leur identifiant DSpace habituel (OAuth 2.1), puis recherchent, corrigent les métadonnées et déposent des fichiers avec leurs propres droits DSpace, sans plus. Chaque modification est d'abord présentée pour validation et journalisée ; rien ne peut être supprimé.",
      mcpWriteDescription:
        "dspace-mcp-write — le pendant en écriture de dspace-mcp : un serveur MCP authentifié qui permet à un assistant IA de déposer de nouveaux items, téléverser des fichiers, modifier les métadonnées et créer des collections dans un dépôt DSpace 7+. Les dépôts commencent à l'état de brouillon — rien n'est publié sans une étape de soumission explicite — et l'écriture peut être limitée à certaines collections.",
      oaiPmhDescription:
        "oai-pmh-mcp — un serveur MCP universel pour le protocole OAI-PMH : un assistant IA peut interroger n'importe quel dépôt public compatible OAI-PMH — DSpace, EPrints, dLibra et autres — sans configuration par hôte. En lecture seule, avec moissonnage en masse, pagination automatique et analyse XML durcie.",
    },
    about: {
      title: "À propos de moi",
      subtitle: "Professionnel IT expérimenté spécialisé dans les dépôts numériques et DSpace",
      description:
        "Avec des décennies d'expérience en technologies de l'information et une spécialisation approfondie dans les dépôts institutionnels, j'aide les organisations à construire, maintenir et optimiser leurs systèmes de préservation numérique.",
      itExperience: "Expérience IT",
      itYears: "35+ ans d'expérience professionnelle en IT",
      repositoryExperience: "Dépôts institutionnels",
      repositoryYears: "20+ ans de travail avec des dépôts institutionnels",
      dspaceExperience: "Expertise DSpace",
      dspaceYears: "5+ ans de développement DSpace spécialisé",
    },
    preparation: {
      title: "Avant de me contacter",
      subtitle:
        "Veuillez considérer ces questions pour nous aider à avoir une conversation plus productive sur vos besoins DSpace",
      questions: [
        "Quelle version de DSpace utilisez-vous actuellement?",
        "Quel système d'exploitation utilisez-vous? (Windows - quelle version? Linux - quelle distribution et version?)",
        "Quelle version de base de données utilisez-vous? (Oracle ou PostgreSQL - quelle version?)",
        "Avez-vous besoin d'intégrations? (connexion ORCID, enregistrement DOI, LDAP, Shibboleth, OAuth, etc.)",
        "Quel est votre calendrier pour l'installation ou la mise à niveau?",
        "Avez-vous un environnement de test/staging disponible pour les tests avant le déploiement en production? Souhaiteriez-vous en avoir un?",
      ],
      note: "Ces questions sont entièrement optionnelles - je suis prêt à vous aider quoi qu'il en soit! Aucune connaissance informatique préalable n'est requise. Avoir des réponses à ces questions prêtes m'aidera à vous fournir des estimations et des recommandations plus précises pour votre projet DSpace.",
    },
  },
  uk: {
    hero: {
      title: "Впровадження, міграція та супровід DSpace",
      subtitle:
        "Експертні консультації та розробка для вашого цифрового репозиторію DSpace. Від оновлення старих версій до власних плагінів та оптимізації.",
      cta: "Зв'язатися",
      scheduleMeeting: "Запланувати зустріч",
      connectAi: "Підключити до ШІ",
      learnMore: "Дізнатися більше",
    },
    nav: {
      calculator: "Калькулятор вартості",
      siteMap: "Карта сайту",
      onThisPage: "На цій сторінці",
      pricing: "Ціни",
      requirements: "Вимоги",
      groupOffer: "Пропозиція",
      groupDeployment: "Впровадження",
      sectionPricing: "Вартість",
      groupAi: "Штучний інтелект",
      groupTools: "Інструменти",
      sectionDspace: "DSpace",
      groupAbout: "Про мене",
      bio: "Хто я",
      timeline: "Графік",
      questionnaire: "Анкета",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Послуги",
      connectAi: "Підключити до ШІ",
      dataCompletion: "Доповнення даних",
      reports: "Звіти та профілі",
      caseStudies: "Реалізації",
      experience: "Відкритий код",
      download: "Завантажити",
      toolDspace: "DSpace 10, готовий до запуску, з ШІ",
      toolMcp: "ШІ у вашому репозиторії DSpace",
      toolOaiPmh: "ШІ для будь-якого репозиторію OAI-PMH",
      toolSkills: "ШІ читає будь-який DSpace (Claude Code)",
      toolZ3950: "ШІ в бібліотечних каталогах (Z39.50)",
      toolOjs: "ШІ у вашому журналі OJS",
      toolDbn: "Дескриптори Нацбібліотеки Польщі для DSpace",
      about: "Про мене",
      contact: "Контакти",
    },
    services: {
      title: "Послуги",
      subtitle: "Комплексні рішення DSpace, адаптовані до ваших потреб",
      support: {
        title: "Технічна підтримка DSpace",
        description:
          "Оновлення безпеки, зашифровані резервні копії, відновлення після збоїв і допомога, коли щось перестає працювати. Також для DSpace, встановленого кимось іншим. Реакція до 5 робочих днів, у розширеному супроводі до 1 робочого дня.",
      },
      upgrade: {
        title: "Оновлення версій",
        description:
          "Оновіть вашу інсталяцію DSpace з версій старих як 3.x до останнього випуску з мінімальним простоєм.",
      },
      translation: {
        title: "Переклади",
        description:
          "Локалізуйте ваш інтерфейс DSpace будь-якою мовою, забезпечуючи доступність для користувачів у всьому світі.",
      },
      customization: {
        title: "Налаштування UI",
        description:
          "Змініть вигляд та стиль ваших сторінок DSpace відповідно до вашого інституційного бренду та вимог.",
      },
      plugins: {
        title: "Встановлення плагінів",
        description:
          "Встановіть та налаштуйте додаткові плагіни, такі як інструменти цитування, статистика та власні робочі процеси.",
      },
      optimization: {
        title: "Оптимізація сервера",
        description:
          "Оптимізуйте вашу серверну інфраструктуру для кращої продуктивності, надійності та масштабованості.",
      },
      ai: {
        title: "З'єднання зі штучним інтелектом",
        description:
          "Даю змогу асистентам ШІ спілкуватися з вашим репозиторієм — налаштовую з'єднання мовної моделі з API DSpace через сервер MCP.",
      },
    },
    dataCompletion: {
      title: "Доповнення відсутніх даних за допомогою ШІ",
      intro:
        "ШІ може не лише шукати у вашому репозиторії, а й збагачувати його відсутніми даними. На основі повних текстів та наявних метаданих я допомагаю з:",
      items: [
        { title: "Анотації на основі повних текстів", description: "Мовні моделі створюють анотації на основі повних текстів розміщених публікацій." },
        { title: "Перевірка анотацій і повноти", description: "LLM перевіряє правильність анотацій та повноту даних у записах." },
        { title: "Переклад назв колекцій іншими мовами", description: "ШІ перекладає назви та описи колекцій обраними мовами, доповнюючи багатомовні метадані репозитарію." },
      ],
    },
    reports: {
      title: "Наскрізні звіти",
      intro:
        "ШІ може опрацювати весь ваш репозиторій і скласти з нього наскрізні зведення — від статистики колекцій до трендів у часі та підсумків якості даних.",
      items: [
        { title: "Увесь репозиторій одразу", description: "Огляди та аналізи, що охоплюють усі колекції та типи документів." },
        { title: "Тренди в часі", description: "Зростання фонду, темп депонування та зміни у структурі колекцій." },
        { title: "Якість і повнота", description: "Підсумки прогалин у метаданих і узгодженості записів." },
      ],
      ctaLabel: "Переглянути приклад звіту",
    },
    researcherProfile: {
      title: "Профіль науковця з репозиторію",
      intro:
        "Те саме з'єднання працює й на рівні окремої людини. З одного запиту асистент знайшов найпродуктивнішого автора в репозиторії та склав бібліометричний профіль — хронологію публікацій, тематичний слід і чесну примітку про якість даних. Наведений приклад використовує відкриті дані сервера DSpace Demo.",
      promptLabel: "Приклад запиту",
      promptText:
        "За допомогою сервера MCP для DSpace знайди автора з багатьма працями та підготуй звіт «профіль науковця».",
      demoNote: "Дві сторінки згенерованого досьє — натисніть, щоб відкрити повний PDF.",
      page1Alt: "Профіль науковця, сторінка 1 — заголовок, ключові цифри та контекст",
      page2Alt: "Профіль науковця, сторінка 2 — графік записів за рік і кумулятивна крива",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Інтерактивна версія (HTML)",
    },
    aiConnection: {
      title: "Підключення репозиторію до штучного інтелекту",
      intro:
        "Ваш репозиторій DSpace зберігає величезні знання, і сучасні мовні моделі здатні з ними спілкуватися. За допомогою сервера MCP я підключаю штучний інтелект — Claude, ChatGPT та інші — безпосередньо до API DSpace, безпечно й лише для читання. Ваш репозиторій стає співрозмовником, який може шукати, узагальнювати та аналізувати власний вміст. Ось що це дає на практиці:",
      items: [
        {
          title: "Пошук звичайною мовою",
          description: "Ви запитуєте «знайди праці про…», а асистент шукає в усьому репозиторії.",
        },
        {
          title: "Розмова зі змістом PDF",
          description: "Асистент читає й узагальнює повний текст розміщених публікацій.",
        },
        {
          title: "Статистика на вимогу",
          description: "«Скільки позицій додано цього року?», «які колекції зростають найшвидше?».",
        },
        {
          title: "Працює на вашій власній інфраструктурі",
          description: "Сервер MCP працює локально — ваші дані не залишають вашого середовища.",
        },
        {
          title: "Експорт цитувань і бібліографії",
          description: "Генерування списків публікацій у потрібному форматі.",
        },
      ],
      reportTitle: "Подивіться на практиці: автоматичний звіт",
      reportText: "З одного запиту асистент звернувся до репозитарію DSpace і підготував цей багатосторінковий аналітичний звіт. Дані анонімізовано.",
      promptLabel: "Приклад запиту",
      promptText: "За допомогою сервера MCP для DSpace підготуй цікавий звіт про цей репозитарій у форматі PDF.",
      reportHtml: "Інтерактивний звіт (HTML)",
    },
    contact: {
      title: "Зв'язатися",
      subtitle: "Готові покращити ваш репозиторій DSpace? Давайте поговоримо про ваш проект.",
      email: "Email",
      phone: "Телефон",
      languages: "Мови",
      languagesList: "Англійська, польська, трохи німецької",
      remote: "Дистанційна робота",
      remoteText: "Працюю дистанційно, зустрічі онлайн. Виїзд до замовника можливий за попередньою домовленістю.",
      bookMeeting: "Забронювати зустріч",
      bookMeetingDescription: "Заплануйте безкоштовну консультацію для обговорення ваших потреб DSpace.",
      scheduleConsultation: "Запланувати консультацію",
    },
    footer: {
      rights: "Всі права захищені.",
      trademark: "DSpace — торговельна марка LYRASIS. Цей сайт незалежний і не пов’язаний з LYRASIS.",
      privacy: "Конфіденційність",
    },
    experience: {
      title: "Інструменти з відкритим кодом",
      description:
        "Щоб полегшити встановлення DSpace для моїх клієнтів та майбутніх співробітників, я створив репозиторій скриптів Ansible, які встановлюють DSpace 9.1 на серверах Linux.",
      angularDescription:
        "dspace-angular 9.1 з покращеними скриптами перекладу, простим інтерфейсом експорту цитувань та плагіном WCAG.",
      mcpDescription:
        "dspace-mcp — MCP-сервер, який дозволяє ШІ-асистентам звертатися до будь-якого репозитарію DSpace 7+ звичайною мовою: пошук записів, перегляд колекцій, статистика та читання тексту PDF. Лише для читання за самою будовою: не зберігає жодних облікових даних і надсилає виключно GET-запити.",
      olderProjects: "Старіші проєкти",
      downloadTeaser:
        "Найпростіший спосіб запустити повний, готовий DSpace 10: сумісний зі стандартним DSpace, з конструктором вигляду та зручними функціями, а ШІ входить до комплекту. Три кроки до запуску.",
      downloadMore:
        "Докладніше та як почати",
      skillsDescription:
        "dspace-skills — навички для Claude Code, які вчать асистента ШІ читати будь-який репозиторій DSpace 7+ через його публічний REST API: пошук, записи, файли, статистика. На сервері нічого не треба встановлювати; лише читання, анонімно. Встановлюється як плагін Claude Code.",
      z3950Description:
        "z3950-mcp — сервер MCP, який дає асистентові ШІ змогу шукати в бібліотечних каталогах через Z39.50 й отримувати структуровані записи MARC 21: стандартні бібліографічні дані замість зчитаних вебсторінок.",
      ojsDescription:
        "ojs-mcp — сервер MCP для REST API Open Journal Systems (OJS 3.5/3.6): асистент бачить подання, рецензії, випуски та редакційну статистику журналу, а коли запис явно ввімкнено — ухвалює редакційні рішення, публікує й редагує метадані.",
      plainTitle: "Фронтенд DSpace на чистому JavaScript",
      plainDescription:
        "dspace-plain-frontend — типовий інтерфейс dspace-iplweb з версії 0.3.0. Замінює застосунок Angular фронтендом, написаним на чистому JavaScript: сторінки рендеряться на сервері, з DSpace він працює лише через REST API, а розширюється плагінами й темами оформлення.",
      turboTitle: "Turbo: експеримент зі швидкістю",
      plainBenchmarks: "Вимірювання",
      dbnTitle: "Дескриптори Національної бібліотеки Польщі для DSpace",
      dbnDescription:
        "Доповнення для будь-якого DSpace 10: форма введення пропонує дескриптори Національної бібліотеки Польщі (DBN), предметні рубрики польських бібліотечних каталогів, найкращі збіги першими, з усього словника (близько 103 000 рубрик, дані CC0). Без змін у базі даних та інтерфейсах. З інструкцією встановлення польською.",
      dbnGuide: "Інструкція встановлення (польською)",
      turboDescription:
        "dspace-turbo-frontend — порівняльний експеримент, а не продукт. Фронтенд лише для читання, який читає базу даних DSpace напряму; створений, щоб виміряти, наскільки швидкими можуть бути публічні сторінки репозитарію. Архівовано.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — віддалений MCP-сервер, що працює поруч із репозитарієм DSpace 7+ (Docker). Бібліотекарі та автори один раз підключають свого ШІ-асистента звичайним входом до DSpace (OAuth 2.1), а потім шукають, виправляють метадані й депонують файли з власними правами в DSpace — і нічим більше. Кожна зміна спершу показується для підтвердження й записується в журнал; видаляти нічого не можна.",
      mcpWriteDescription:
        "dspace-mcp-write — записувальний відповідник dspace-mcp: автентифікований MCP-сервер, за допомогою якого ШІ-асистент депонує нові записи, завантажує файли, редагує метадані та створює колекції в репозитарії DSpace 7+. Депонування починається з чернетки — ніщо не стає публічним без явного кроку подання — а запис можна обмежити вибраними колекціями.",
      oaiPmhDescription:
        "oai-pmh-mcp — універсальний MCP-сервер для протоколу OAI-PMH: ШІ-асистент може запитувати будь-який публічний репозитарій із підтримкою OAI-PMH — DSpace, EPrints, dLibra та інші — без налаштування для окремих хостів. Лише читання, з масовим збиранням даних, автоматичною пагінацією та захищеним парсингом XML.",
    },
    about: {
      title: "Про мене",
      subtitle: "Досвідчений IT-професіонал, що спеціалізується на цифрових репозиторіях та DSpace",
      description:
        "З десятиліттями досвіду в інформаційних технологіях та глибокою спеціалізацією в інституційних репозиторіях, я допомагаю організаціям будувати, підтримувати та оптимізувати їхні системи цифрового збереження.",
      itExperience: "IT досвід",
      itYears: "35+ років професійного IT досвіду",
      repositoryExperience: "Інституційні репозиторії",
      repositoryYears: "20+ років роботи з інституційними репозиторіями",
      dspaceExperience: "Експертиза DSpace",
      dspaceYears: "5+ років спеціалізованої розробки DSpace",
    },
    preparation: {
      title: "Перед тим, як зв'язатися зі мною",
      subtitle:
        "Будь ласка, розгляньте ці питання, щоб допомогти нам провести більш продуктивну розмову про ваші потреби DSpace",
      questions: [
        "Яку версію DSpace ви зараз використовуєте?",
        "Яку операційну систему ви використовуєте? (Windows - яка версія? Linux - яка дистрибуція та версія?)",
        "Яку версію бази даних ви використовуєте? (Oracle або PostgreSQL - яка версія?)",
        "Чи потрібні вам інтеграції? (вхід ORCID, реєстрація DOI, LDAP, Shibboleth, OAuth, тощо)",
        "Який ваш графік для встановлення або оновлення?",
        "Чи маєте ви тестове/staging середовище для тестування перед розгортанням у продакшн? Чи хотіли б ви його мати?",
      ],
      note: "Ці питання є повністю необов'язковими - я готовий допомогти вам незалежно від цього! Попередні знання ІТ не потрібні. Наявність відповідей на ці питання допоможе мені надати вам більш точні оцінки та рекомендації для вашого проекту DSpace.",
    },
  },
}
