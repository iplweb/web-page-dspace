export const translations: Record<string, any> = {
  en: {
    hero: {
      title: "Professional DSpace Services",
      subtitle:
        "Expert consulting and development for your DSpace digital repository. From ancient version upgrades to custom plugins and optimization.",
      cta: "Get in Touch",
      scheduleMeeting: "Schedule Meeting",
      connectAi: "Connect to AI",
      learnMore: "Learn More",
    },
    nav: {
      pricing: "Pricing",
      requirements: "Requirements",
      groupOffer: "Offer",
      groupDeployment: "Deployment",
      sectionPricing: "Pricing",
      groupAi: "Artificial intelligence",
      groupTools: "Tools",
      sectionCheck: "Google Scholar checks",
      groupAbout: "About me",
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
      title: "Profesjonalne Usługi DSpace",
      subtitle:
        "Eksperckie doradztwo i rozwój dla Twojego repozytorium cyfrowego DSpace. Od aktualizacji starych wersji po niestandardowe wtyczki i optymalizację.",
      cta: "Skontaktuj się",
      scheduleMeeting: "Umów spotkanie",
      connectAi: "Podłącz do AI",
      learnMore: "Dowiedz się więcej",
    },
    nav: {
      pricing: "Cennik",
      requirements: "Wymagania",
      groupOffer: "Oferta",
      groupDeployment: "Wdrożenie",
      sectionPricing: "Wycena",
      groupAi: "Sztuczna inteligencja",
      groupTools: "Narzędzia",
      sectionCheck: "Testy Google Scholar",
      groupAbout: "O mnie",
      bio: "Kim jestem",
      timeline: "Harmonogram",
      questionnaire: "Kwestionariusz",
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
      subtitle: "Kompleksowe rozwiązania DSpace dostosowane do Twoich potrzeb",
      upgrade: {
        title: "Aktualizacje Wersji",
        description:
          "Zaktualizuj swoją instalację DSpace z wersji tak starych jak 3.x do najnowszego wydania z minimalnym przestojem.",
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
        title: "Instalacja Wtyczek",
        description:
          "Zainstaluj i skonfiguruj dodatkowe wtyczki, takie jak narzędzia cytowania, statystyki i niestandardowe przepływy pracy.",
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
      title: "Professionelle DSpace-Dienste",
      subtitle:
        "Expertenberatung und -entwicklung für Ihr digitales DSpace-Repository. Von alten Versions-Upgrades bis zu benutzerdefinierten Plugins und Optimierung.",
      cta: "Kontakt aufnehmen",
      scheduleMeeting: "Termin vereinbaren",
      connectAi: "Mit KI verbinden",
      learnMore: "Mehr erfahren",
    },
    nav: {
      pricing: "Preise",
      requirements: "Anforderungen",
      groupOffer: "Angebot",
      groupDeployment: "Einführung",
      sectionPricing: "Preise",
      groupAi: "Künstliche Intelligenz",
      groupTools: "Werkzeuge",
      groupAbout: "Über mich",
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
      title: "Services Professionnels DSpace",
      subtitle:
        "Conseil et développement experts pour votre dépôt numérique DSpace. Des mises à niveau de versions anciennes aux plugins personnalisés et à l'optimisation.",
      cta: "Nous contacter",
      scheduleMeeting: "Planifier une réunion",
      connectAi: "Connecter à l'IA",
      learnMore: "En savoir plus",
    },
    nav: {
      pricing: "Tarifs",
      requirements: "Prérequis",
      groupOffer: "Offre",
      groupDeployment: "Déploiement",
      sectionPricing: "Tarifs",
      groupAi: "Intelligence artificielle",
      groupTools: "Outils",
      groupAbout: "À propos",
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
  cs: {
    hero: {
      title: "Profesionální služby DSpace",
      subtitle:
        "Odborné poradenství a vývoj pro vaše digitální úložiště DSpace. Od upgradů starých verzí po vlastní pluginy a optimalizaci.",
      cta: "Kontaktujte nás",
      scheduleMeeting: "Naplánovat schůzku",
      connectAi: "Připojit k AI",
      learnMore: "Zjistit více",
    },
    nav: {
      pricing: "Ceník",
      requirements: "Požadavky",
      groupOffer: "Nabídka",
      groupDeployment: "Nasazení",
      sectionPricing: "Cena",
      groupAi: "Umělá inteligence",
      groupTools: "Nástroje",
      groupAbout: "O mně",
      bio: "Kdo jsem",
      timeline: "Harmonogram",
      questionnaire: "Dotazník",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Služby",
      connectAi: "Připojit k AI",
      dataCompletion: "Doplnění dat",
      reports: "Reporty a profily",
      caseStudies: "Realizované projekty",
      experience: "Open source",
      download: "Ke stažení",
      toolDspace: "DSpace 10 připravený ke spuštění, s AI",
      toolMcp: "AI ve vašem repozitáři DSpace",
      toolOaiPmh: "AI pro jakýkoli repozitář OAI-PMH",
      toolSkills: "AI čte jakýkoli DSpace (Claude Code)",
      toolZ3950: "AI v knihovních katalozích (Z39.50)",
      toolOjs: "AI ve vašem časopise OJS",
      toolDbn: "Deskriptory Polské národní knihovny pro DSpace",
      about: "O mně",
      contact: "Kontakt",
    },
    services: {
      title: "Služby",
      subtitle: "Komplexní řešení DSpace přizpůsobená vašim potřebám",
      upgrade: {
        title: "Upgrady verzí",
        description:
          "Upgradujte svou instalaci DSpace z verzí starých jako 3.x na nejnovější vydání s minimálními prostoji.",
      },
      translation: {
        title: "Překlady",
        description:
          "Lokalizujte své rozhraní DSpace do jakéhokoli jazyka a zajistěte přístupnost pro uživatele po celém světě.",
      },
      customization: {
        title: "Přizpůsobení UI",
        description:
          "Změňte vzhled a styl vašich stránek DSpace tak, aby odpovídaly vašemu institucionálnímu brandingu a požadavkům.",
      },
      plugins: {
        title: "Instalace pluginů",
        description:
          "Nainstalujte a nakonfigurujte další pluginy jako nástroje pro citace, statistiky a vlastní pracovní postupy.",
      },
      optimization: {
        title: "Optimalizace serveru",
        description: "Optimalizujte svou serverovou infrastrukturu pro lepší výkon, spolehlivost a škálovatelnost.",
      },
      ai: {
        title: "Propojení s umělou inteligencí",
        description:
          "Umožňuji asistentům AI komunikovat s vaším repozitářem — nastavím propojení jazykového modelu s API DSpace přes server MCP.",
      },
    },
    dataCompletion: {
      title: "Doplňování chybějících dat pomocí AI",
      intro:
        "AI dokáže váš repozitář nejen prohledávat, ale také jej obohatit o chybějící data. Na základě plných textů a stávajících metadat pomáhám s:",
      items: [
        { title: "Souhrny z plných textů", description: "Jazykové modely vytvářejí abstrakty na základě plných textů uložených publikací." },
        { title: "Ověření souhrnů a úplnosti", description: "LLM kontroluje správnost souhrnů a úplnost dat v záznamech." },
        { title: "Překlad názvů kolekcí do dalších jazyků", description: "AI překládá názvy a popisy kolekcí do zvolených jazyků a doplňuje vícejazyčná metadata repozitáře." },
      ],
    },
    reports: {
      title: "Přehledové reporty",
      intro:
        "AI dokáže projít celý váš repozitář a sestavit z něj přehledové výstupy — od statistik sbírek po trendy v čase a shrnutí kvality dat.",
      items: [
        { title: "Celý repozitář najednou", description: "Přehledy a analýzy napříč všemi sbírkami a typy dokumentů." },
        { title: "Trendy v čase", description: "Růst fondu, tempo vkladů a změny ve struktuře sbírek." },
        { title: "Kvalita a úplnost", description: "Shrnutí mezer v metadatech a konzistence záznamů." },
      ],
      ctaLabel: "Zobrazit ukázkový report",
    },
    researcherProfile: {
      title: "Profil vědce z repozitáře",
      intro:
        "Totéž propojení funguje i na úrovni jednotlivce. Z jediného pokynu asistent našel nejproduktivnějšího autora v repozitáři a sestavil bibliometrický profil — časovou osu publikací, tematickou stopu a upřímnou poznámku o kvalitě dat. Následující příklad využívá veřejná data serveru DSpace Demo.",
      promptLabel: "Ukázkový prompt",
      promptText:
        "Pomocí serveru MCP pro DSpace najdi autora s mnoha pracemi a připrav report „profil vědce“.",
      demoNote: "Dvě strany vygenerovaného dossieru — kliknutím otevřete celé PDF.",
      page1Alt: "Profil vědce, strana 1 — nadpis, klíčová čísla a kontext",
      page2Alt: "Profil vědce, strana 2 — graf záznamů za rok a kumulativní křivka",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Interaktivní verze (HTML)",
    },
    aiConnection: {
      title: "Propojení repozitáře s umělou inteligencí",
      intro:
        "Váš repozitář DSpace ukrývá obrovské množství znalostí a moderní jazykové modely s nimi dokážou komunikovat. Pomocí serveru MCP propojuji umělou inteligenci — Claude, ChatGPT a další — přímo s API DSpace, bezpečně a pouze pro čtení. Váš repozitář se stává partnerem pro rozhovor, který dokáže prohledávat, shrnovat a analyzovat vlastní obsah. Co vám to přináší v praxi:",
      items: [
        {
          title: "Vyhledávání běžným jazykem",
          description: "Zeptáte se «najdi práce o…» a asistent prohledá celý váš repozitář.",
        },
        {
          title: "Konverzace s obsahem PDF",
          description: "Asistent čte a shrnuje plný text uložených publikací.",
        },
        {
          title: "Statistiky na vyžádání",
          description: "«Kolik záznamů přibylo letos?», «které sbírky rostou nejrychleji?».",
        },
        {
          title: "Běží na vaší vlastní infrastruktuře",
          description: "Server MCP běží on-premise — vaše data neopouštějí vaše prostředí.",
        },
        {
          title: "Export citací a bibliografií",
          description: "Generování seznamů publikací v požadovaném formátu.",
        },
      ],
      reportTitle: "Podívejte se v praxi: automatický report",
      reportText: "Z jediného pokynu asistent dotázal repozitář DSpace a vytvořil tento vícestránkový analytický report. Data byla anonymizována.",
      promptLabel: "Ukázkový prompt",
      promptText: "Pomocí serveru MCP pro DSpace připrav zajímavý report o tomto repozitáři ve formátu PDF.",
      reportHtml: "Interaktivní report (HTML)",
    },
    contact: {
      title: "Kontaktujte nás",
      subtitle: "Jste připraveni vylepšit své úložiště DSpace? Pojďme si promluvit o vašem projektu.",
      email: "Email",
      phone: "Telefon",
      languages: "Jazyky",
      languagesList: "Angličtina, polština, základy němčiny",
      remote: "Práce na dálku",
      remoteText: "Pracuji na dálku a schůzky vedu online. Osobní návštěva je možná po dohodě.",
      bookMeeting: "Rezervovat schůzku",
      bookMeetingDescription: "Naplánujte si bezplatnou konzultaci k diskusi o vašich potřebách DSpace.",
      scheduleConsultation: "Naplánovat konzultaci",
    },
    footer: {
      rights: "Všechna práva vyhrazena.",
      trademark: "DSpace je ochranná známka LYRASIS. Tento web je nezávislý a není spojen s LYRASIS.",
      privacy: "Soukromí",
    },
    experience: {
      title: "Open-source nástroje",
      description:
        "Abych usnadnil svým klientům a budoucím spolupracovníkům instalaci DSpace, vytvořil jsem repozitář skriptů Ansible, které instalují DSpace 9.1 na servery Linux.",
      angularDescription:
        "dspace-angular 9.1 s vylepšenými překladovými skripty, jednoduchým rozhraním pro export citací a pluginem WCAG.",
      mcpDescription:
        "dspace-mcp — MCP server, který umožňuje AI asistentům dotazovat se na libovolný repozitář DSpace 7+ běžným jazykem: vyhledávání záznamů, procházení kolekcí, statistiky a čtení textu PDF. Pouze pro čtení už ze své podstaty: neuchovává žádné přihlašovací údaje a posílá výhradně požadavky GET.",
      olderProjects: "Starší projekty",
      downloadTeaser:
        "Nejjednodušší způsob, jak spustit kompletní, hotový DSpace 10: kompatibilní se standardním DSpace, s návrhářem vzhledu a praktickými funkcemi, a AI je součástí balení. Tři kroky ke spuštění.",
      downloadMore:
        "Více a jak začít",
      skillsDescription:
        "dspace-skills — dovednosti (skills) pro Claude Code, které naučí asistenta AI číst jakýkoli repozitář DSpace 7+ přes jeho veřejné REST API: vyhledávání, záznamy, soubory, statistiky. Na server není třeba nic instalovat; pouze pro čtení a anonymně. Instaluje se jako plugin Claude Code.",
      z3950Description:
        "z3950-mcp — MCP server, díky kterému asistent AI prohledává knihovní katalogy přes Z39.50 a dostává zpět strukturované záznamy MARC 21: standardní bibliografická data místo vytěžených webových stránek.",
      ojsDescription:
        "ojs-mcp — MCP server pro REST API Open Journal Systems (OJS 3.5/3.6): asistent vidí příspěvky, recenze, čísla a redakční statistiky časopisu a po výslovném zapnutí zápisu přijímá redakční rozhodnutí, publikuje a upravuje metadata.",
      plainTitle: "Frontend DSpace v čistém JavaScriptu",
      plainDescription:
        "dspace-plain-frontend — výchozí rozhraní dspace-iplweb od verze 0.3.0. Nahrazuje aplikaci Angular frontendem napsaným v čistém JavaScriptu: stránky se vykreslují na serveru, s DSpace komunikuje jen přes REST API a rozšiřuje se pomocí pluginů a motivů vzhledu.",
      turboTitle: "Turbo: experiment s rychlostí",
      plainBenchmarks: "Měření",
      dbnTitle: "Deskriptory Polské národní knihovny pro DSpace",
      dbnDescription:
        "Doplněk pro jakýkoli DSpace 10: formulář pro vkládání záznamů nabízí deskriptory Polské národní knihovny (DBN), předmětová hesla polských knihovních katalogů, nejlepší shody jako první, z celého slovníku (asi 103 000 hesel, data CC0). Beze změn v databázi a rozhraních. S návodem k instalaci v polštině.",
      dbnGuide: "Návod k instalaci (polsky)",
      turboDescription:
        "dspace-turbo-frontend — srovnávací experiment, ne produkt. Frontend pouze pro čtení, který čte databázi DSpace přímo; vznikl, aby změřil, jak rychlé mohou být veřejné stránky repozitáře. Archivováno.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — vzdálený MCP server běžící vedle repozitáře DSpace 7+ (Docker). Knihovníci a vkladatelé jednou připojí svého AI asistenta běžným přihlášením do DSpace (OAuth 2.1) a pak vyhledávají, upravují metadata a vkládají soubory se svými vlastními oprávněními v DSpace — nic víc. Každá změna se nejprve zobrazí ke schválení a zapíše do protokolu; mazat nelze nic.",
      mcpWriteDescription:
        "dspace-mcp-write — zapisující protějšek dspace-mcp: ověřený MCP server, s nímž AI asistent vkládá nové záznamy, nahrává soubory, upravuje metadata a zakládá kolekce v repozitáři DSpace 7+. Vklad začíná jako koncept — nic se nezveřejní bez výslovného kroku odeslání — a zápis lze omezit na vybrané kolekce.",
      oaiPmhDescription:
        "oai-pmh-mcp — univerzální MCP server pro protokol OAI-PMH: AI asistent může dotazovat jakýkoli veřejný repozitář podporující OAI-PMH — DSpace, EPrints, dLibra a další — bez konfigurace pro jednotlivé hosty. Pouze pro čtení, s hromadnou sklizní dat (harvesting), automatickým stránkováním a zabezpečeným parsováním XML.",
    },
    about: {
      title: "O mně",
      subtitle: "Zkušený IT profesionál specializující se na digitální repozitáře a DSpace",
      description:
        "S desetiletími zkušeností v informačních technologiích a hlubokou specializací na institucionální repozitáře pomáhám organizacím budovat, udržovat a optimalizovat jejich systémy digitální archivace.",
      itExperience: "IT zkušenosti",
      itYears: "35+ let profesionálních IT zkušeností",
      repositoryExperience: "Institucionální repozitáře",
      repositoryYears: "20+ let práce s institucionálními repozitáři",
      dspaceExperience: "DSpace expertíza",
      dspaceYears: "5+ let specializovaného vývoje DSpace",
    },
    preparation: {
      title: "Než mě kontaktujete",
      subtitle: "Zvažte prosím tyto otázky, aby nám pomohly vést produktivnější rozhovor o vašich potřebách DSpace",
      questions: [
        "Jakou verzi DSpace aktuálně používáte?",
        "Jaký operační systém používáte? (Windows - která verze? Linux - která distribuce a verze?)",
        "Jakou verzi databáze používáte? (Oracle nebo PostgreSQL - která verze?)",
        "Potřebujete nějaké integrace? (přihlášení ORCID, registrace DOI, LDAP, Shibboleth, OAuth, atd.)",
        "Jaký je váš časový harmonogram pro instalaci nebo upgrade?",
        "Máte k dispozici testovací/staging prostředí pro testování před nasazením do produkce? Chtěli byste ho mít?",
      ],
      note: "Tyto otázky jsou zcela nepovinné - jsem připraven vám pomoci bez ohledu na to! Nejsou potřeba žádné předchozí IT znalosti. Mít připravené odpovědi na tyto otázky mi pomůže poskytnout vám přesnější odhady a doporučení pro váš projekt DSpace.",
    },
  },
  sk: {
    hero: {
      title: "Profesionálne služby DSpace",
      subtitle:
        "Odborné poradenstvo a vývoj pre vaše digitálne úložisko DSpace. Od upgradov starých verzií po vlastné pluginy a optimalizáciu.",
      cta: "Kontaktujte nás",
      scheduleMeeting: "Naplánovať stretnutie",
      connectAi: "Pripojiť k AI",
      learnMore: "Zistiť viac",
    },
    nav: {
      pricing: "Cenník",
      requirements: "Požiadavky",
      groupOffer: "Ponuka",
      groupDeployment: "Nasadenie",
      sectionPricing: "Cena",
      groupAi: "Umelá inteligencia",
      groupTools: "Nástroje",
      groupAbout: "O mne",
      bio: "Kto som",
      timeline: "Harmonogram",
      questionnaire: "Dotazník",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Služby",
      connectAi: "Pripojiť k AI",
      dataCompletion: "Doplnenie dát",
      reports: "Reporty a profily",
      caseStudies: "Realizované projekty",
      experience: "Open source",
      download: "Na stiahnutie",
      toolDspace: "DSpace 10 pripravený na spustenie, s AI",
      toolMcp: "AI vo vašom repozitári DSpace",
      toolOaiPmh: "AI pre akýkoľvek repozitár OAI-PMH",
      toolSkills: "AI číta akýkoľvek DSpace (Claude Code)",
      toolZ3950: "AI v knižničných katalógoch (Z39.50)",
      toolOjs: "AI vo vašom časopise OJS",
      toolDbn: "Deskriptory Poľskej národnej knižnice pre DSpace",
      about: "O mne",
      contact: "Kontakt",
    },
    services: {
      title: "Služby",
      subtitle: "Komplexné riešenia DSpace prispôsobené vašim potrebám",
      upgrade: {
        title: "Upgrady verzií",
        description:
          "Upgradujte svoju inštaláciu DSpace z verzií starých ako 3.x na najnovšie vydanie s minimálnymi prestojmi.",
      },
      translation: {
        title: "Preklady",
        description:
          "Lokalizujte svoje rozhranie DSpace do akéhokoľvek jazyka a zabezpečte prístupnosť pre používateľov po celom svete.",
      },
      customization: {
        title: "Prispôsobenie UI",
        description:
          "Zmeňte vzhľad a štýl vašich stránok DSpace tak, aby zodpovedali vášmu inštitucionálnemu brandingu a požiadavkám.",
      },
      plugins: {
        title: "Inštalácia pluginov",
        description:
          "Nainštalujte a nakonfigurujte ďalšie pluginy ako nástroje pre citácie, štatistiky a vlastné pracovné postupy.",
      },
      optimization: {
        title: "Optimalizácia servera",
        description: "Optimalizujte svoju serverovú infraštruktúru pre lepší výkon, spoľahlivosť a škálovateľnosť.",
      },
      ai: {
        title: "Prepojenie s umelou inteligenciou",
        description:
          "Umožňujem asistentom AI komunikovať s vaším repozitárom — nastavím prepojenie jazykového modelu s API DSpace cez server MCP.",
      },
    },
    dataCompletion: {
      title: "Dopĺňanie chýbajúcich dát pomocou AI",
      intro:
        "AI dokáže váš repozitár nielen prehľadávať, ale aj obohatiť o chýbajúce dáta. Na základe plných textov a existujúcich metadát pomáham s:",
      items: [
        { title: "Súhrny z plných textov", description: "Jazykové modely vytvárajú abstrakty na základe plných textov uložených publikácií." },
        { title: "Overenie súhrnov a úplnosti", description: "LLM kontroluje správnosť súhrnov a úplnosť dát v záznamoch." },
        { title: "Preklad názvov kolekcií do ďalších jazykov", description: "AI prekladá názvy a popisy kolekcií do zvolených jazykov a dopĺňa viacjazyčné metadáta repozitára." },
      ],
    },
    reports: {
      title: "Prehľadové reporty",
      intro:
        "AI dokáže prejsť celý váš repozitár a zostaviť z neho prehľadové výstupy — od štatistík zbierok po trendy v čase a zhrnutia kvality dát.",
      items: [
        { title: "Celý repozitár naraz", description: "Prehľady a analýzy naprieč všetkými zbierkami a typmi dokumentov." },
        { title: "Trendy v čase", description: "Rast fondu, tempo vkladov a zmeny v štruktúre zbierok." },
        { title: "Kvalita a úplnosť", description: "Zhrnutia medzier v metadátach a konzistencie záznamov." },
      ],
      ctaLabel: "Zobraziť ukážkový report",
    },
    researcherProfile: {
      title: "Profil vedca z repozitára",
      intro:
        "To isté prepojenie funguje aj na úrovni jednotlivca. Z jediného pokynu asistent našiel najproduktívnejšieho autora v repozitári a zostavil bibliometrický profil — časovú os publikácií, tematickú stopu a úprimnú poznámku o kvalite dát. Nasledujúci príklad využíva verejné dáta servera DSpace Demo.",
      promptLabel: "Ukážkový prompt",
      promptText:
        "Pomocou servera MCP pre DSpace nájdi autora s mnohými prácami a priprav report „profil vedca“.",
      demoNote: "Dve strany vygenerovaného dossiera — kliknutím otvoríte celé PDF.",
      page1Alt: "Profil vedca, strana 1 — nadpis, kľúčové čísla a kontext",
      page2Alt: "Profil vedca, strana 2 — graf záznamov za rok a kumulatívna krivka",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Interaktívna verzia (HTML)",
    },
    aiConnection: {
      title: "Prepojenie repozitára s umelou inteligenciou",
      intro:
        "Váš repozitár DSpace ukrýva obrovské množstvo znalostí a moderné jazykové modely s nimi dokážu komunikovať. Pomocou servera MCP prepájam umelú inteligenciu — Claude, ChatGPT a ďalšie — priamo s API DSpace, bezpečne a iba na čítanie. Váš repozitár sa stáva partnerom na rozhovor, ktorý dokáže prehľadávať, zhŕňať a analyzovať vlastný obsah. Čo vám to prináša v praxi:",
      items: [
        {
          title: "Vyhľadávanie bežným jazykom",
          description: "Spýtate sa «nájdi práce o…» a asistent prehľadá celý váš repozitár.",
        },
        {
          title: "Konverzácia s obsahom PDF",
          description: "Asistent číta a zhŕňa plný text uložených publikácií.",
        },
        {
          title: "Štatistiky na vyžiadanie",
          description: "«Koľko záznamov pribudlo tento rok?», «ktoré zbierky rastú najrýchlejšie?».",
        },
        {
          title: "Beží na vašej vlastnej infraštruktúre",
          description: "Server MCP beží on-premise — vaše dáta neopúšťajú vaše prostredie.",
        },
        {
          title: "Export citácií a bibliografií",
          description: "Generovanie zoznamov publikácií v požadovanom formáte.",
        },
      ],
      reportTitle: "Pozrite sa v praxi: automatický report",
      reportText: "Z jediného pokynu asistent dopytal repozitár DSpace a vytvoril tento viacstranový analytický report. Údaje boli anonymizované.",
      promptLabel: "Ukážkový prompt",
      promptText: "Pomocou servera MCP pre DSpace priprav zaujímavý report o tomto repozitári vo formáte PDF.",
      reportHtml: "Interaktívny report (HTML)",
    },
    contact: {
      title: "Kontaktujte nás",
      subtitle: "Ste pripravení vylepšiť svoje úložisko DSpace? Porozprávajme sa o vašom projekte.",
      email: "Email",
      phone: "Telefón",
      languages: "Jazyky",
      languagesList: "Angličtina, poľština, základy nemčiny",
      remote: "Práca na diaľku",
      remoteText: "Pracujem na diaľku a stretnutia vediem online. Osobná návšteva je možná po dohode.",
      bookMeeting: "Rezervovať stretnutie",
      bookMeetingDescription: "Naplánujte si bezplatnú konzultáciu na diskusiu o vašich potrebách DSpace.",
      scheduleConsultation: "Naplánovať konzultáciu",
    },
    footer: {
      rights: "Všetky práva vyhradené.",
      trademark: "DSpace je ochranná známka LYRASIS. Tento web je nezávislý a nie je spojený s LYRASIS.",
      privacy: "Súkromie",
    },
    experience: {
      title: "Open-source nástroje",
      description:
        "Aby som uľahčil svojim klientom a budúcim spolupracovníkom inštaláciu DSpace, vytvoril som repozitár skriptov Ansible, ktoré inštalujú DSpace 9.1 na servery Linux.",
      angularDescription:
        "dspace-angular 9.1 s vylepšenými prekladovými skriptami, jednoduchým rozhraním pre export citácií a pluginom WCAG.",
      mcpDescription:
        "dspace-mcp — MCP server, ktorý umožňuje AI asistentom dopytovať sa na ľubovoľný repozitár DSpace 7+ bežným jazykom: vyhľadávanie záznamov, prehliadanie kolekcií, štatistiky a čítanie textu PDF. Iba na čítanie už zo svojej podstaty: neuchováva žiadne prihlasovacie údaje a posiela výhradne požiadavky GET.",
      olderProjects: "Staršie projekty",
      downloadTeaser:
        "Najjednoduchší spôsob, ako spustiť kompletný, hotový DSpace 10: kompatibilný so štandardným DSpace, s návrhárom vzhľadu a praktickými funkciami, a AI je súčasťou balenia. Tri kroky na spustenie.",
      downloadMore:
        "Viac a ako začať",
      skillsDescription:
        "dspace-skills — zručnosti (skills) pre Claude Code, ktoré naučia asistenta AI čítať akýkoľvek repozitár DSpace 7+ cez jeho verejné REST API: vyhľadávanie, záznamy, súbory, štatistiky. Na server netreba nič inštalovať; iba na čítanie a anonymne. Inštaluje sa ako plugin Claude Code.",
      z3950Description:
        "z3950-mcp — MCP server, vďaka ktorému asistent AI prehľadáva knižničné katalógy cez Z39.50 a dostáva späť štruktúrované záznamy MARC 21: štandardné bibliografické dáta namiesto vyťažených webových stránok.",
      ojsDescription:
        "ojs-mcp — MCP server pre REST API Open Journal Systems (OJS 3.5/3.6): asistent vidí príspevky, recenzie, čísla a redakčné štatistiky časopisu a po výslovnom zapnutí zápisu prijíma redakčné rozhodnutia, publikuje a upravuje metadáta.",
      plainTitle: "Frontend DSpace v čistom JavaScripte",
      plainDescription:
        "dspace-plain-frontend — predvolené rozhranie dspace-iplweb od verzie 0.3.0. Nahrádza aplikáciu Angular frontendom napísaným v čistom JavaScripte: stránky sa vykresľujú na serveri, s DSpace komunikuje iba cez REST API a rozširuje sa pomocou pluginov a motívov vzhľadu.",
      turboTitle: "Turbo: experiment s rýchlosťou",
      plainBenchmarks: "Merania",
      dbnTitle: "Deskriptory Poľskej národnej knižnice pre DSpace",
      dbnDescription:
        "Doplnok pre akýkoľvek DSpace 10: formulár na vkladanie záznamov ponúka deskriptory Poľskej národnej knižnice (DBN), predmetové heslá poľských knižničných katalógov, najlepšie zhody ako prvé, z celého slovníka (asi 103 000 hesiel, dáta CC0). Bez zmien v databáze a rozhraniach. S návodom na inštaláciu v poľštine.",
      dbnGuide: "Návod na inštaláciu (poľsky)",
      turboDescription:
        "dspace-turbo-frontend — porovnávací experiment, nie produkt. Frontend iba na čítanie, ktorý číta databázu DSpace priamo; vznikol, aby zmeral, aké rýchle môžu byť verejné stránky repozitára. Archivované.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — vzdialený MCP server bežiaci vedľa repozitára DSpace 7+ (Docker). Knihovníci a vkladatelia raz pripoja svojho AI asistenta bežným prihlásením do DSpace (OAuth 2.1) a potom vyhľadávajú, upravujú metadáta a vkladajú súbory so svojimi vlastnými oprávneniami v DSpace — nič viac. Každá zmena sa najprv zobrazí na schválenie a zapíše do protokolu; mazať nemožno nič.",
      mcpWriteDescription:
        "dspace-mcp-write — zapisujúci náprotivok dspace-mcp: overený MCP server, s ktorým AI asistent vkladá nové záznamy, nahráva súbory, upravuje metadáta a zakladá kolekcie v repozitári DSpace 7+. Vklad začína ako koncept — nič sa nezverejní bez výslovného kroku odoslania — a zápis možno obmedziť na vybrané kolekcie.",
      oaiPmhDescription:
        "oai-pmh-mcp — univerzálny MCP server pre protokol OAI-PMH: AI asistent môže dopytovať akýkoľvek verejný repozitár podporujúci OAI-PMH — DSpace, EPrints, dLibra a ďalšie — bez konfigurácie pre jednotlivé hosty. Iba na čítanie, s hromadným zberom dát (harvesting), automatickým stránkovaním a zabezpečeným parsovaním XML.",
    },
    about: {
      title: "O mne",
      subtitle: "Skúsený IT profesionál špecializujúci sa na digitálne repozitáre a DSpace",
      description:
        "S desaťročiami skúseností v informačných technológiách a hlbokou špecializáciou na inštitucionálne repozitáre pomáham organizáciám budovať, udržiavať a optimalizovať ich systémy digitálnej archivácie.",
      itExperience: "IT skúsenosti",
      itYears: "35+ rokov profesionálnych IT skúseností",
      repositoryExperience: "Inštitucionálne repozitáre",
      repositoryYears: "20+ rokov práce s inštitucionálnymi repozitármi",
      dspaceExperience: "DSpace expertíza",
      dspaceYears: "5+ rokov špecializovaného vývoja DSpace",
    },
    preparation: {
      title: "Pred tým, ako ma kontaktujete",
      subtitle: "Prosím zvážte tieto otázky, aby nám pomohli viesť produktívnejší rozhovor o vašich potrebách DSpace",
      questions: [
        "Akú verziu DSpace aktuálne používate?",
        "Aký operačný systém používate? (Windows - ktorá verzia? Linux - ktorá distribúcia a verzia?)",
        "Akú verziu databázy používate? (Oracle alebo PostgreSQL - ktorá verzia?)",
        "Potrebujete nejaké integrácie? (prihlásenie ORCID, registrácia DOI, LDAP, Shibboleth, OAuth, atď.)",
        "Aký je váš časový harmonogram pre inštaláciu alebo upgrade?",
        "Máte k dispozícii testovacie/staging prostredie pre testovanie pred nasadením do produkcie? Chceli by ste ho mať?",
      ],
      note: "Tieto otázky sú úplne voliteľné - som pripravený vám pomôcť bez ohľadu na to! Nie sú potrebné žiadne predchádzajúce IT znalosti. Mať pripravené odpovede na tieto otázky mi pomôže poskytnúť vám presnejšie odhady a odporúčania pre váš projekt DSpace.",
    },
  },
  uk: {
    hero: {
      title: "Професійні послуги DSpace",
      subtitle:
        "Експертні консультації та розробка для вашого цифрового репозиторію DSpace. Від оновлення старих версій до власних плагінів та оптимізації.",
      cta: "Зв'язатися",
      scheduleMeeting: "Запланувати зустріч",
      connectAi: "Підключити до ШІ",
      learnMore: "Дізнатися більше",
    },
    nav: {
      pricing: "Ціни",
      requirements: "Вимоги",
      groupOffer: "Пропозиція",
      groupDeployment: "Впровадження",
      sectionPricing: "Вартість",
      groupAi: "Штучний інтелект",
      groupTools: "Інструменти",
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
  lv: {
    hero: {
      title: "Profesionāli DSpace pakalpojumi",
      subtitle:
        "Ekspertu konsultācijas un izstrāde jūsu digitālajai DSpace krātuvei. No veco versiju atjauninājumiem līdz pielāgotiem spraudņiem un optimizācijai.",
      cta: "Sazināties",
      scheduleMeeting: "Rezervēt tikšanos",
      connectAi: "Pievienot MI",
      learnMore: "Uzzināt vairāk",
    },
    nav: {
      pricing: "Cenas",
      requirements: "Prasības",
      groupOffer: "Piedāvājums",
      groupDeployment: "Ieviešana",
      sectionPricing: "Cenas",
      groupAi: "Mākslīgais intelekts",
      groupTools: "Rīki",
      groupAbout: "Par mani",
      bio: "Kas es esmu",
      timeline: "Grafiks",
      questionnaire: "Anketa",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Pakalpojumi",
      connectAi: "Pievienot MI",
      dataCompletion: "Datu papildināšana",
      reports: "Pārskati un profili",
      caseStudies: "Īstenotie projekti",
      experience: "Atvērtais kods",
      download: "Lejupielāde",
      toolDspace: "DSpace 10, gatavs palaišanai, ar MI",
      toolMcp: "MI jūsu DSpace krātuvē",
      toolOaiPmh: "MI jebkurai OAI-PMH krātuvei",
      toolSkills: "MI lasa jebkuru DSpace (Claude Code)",
      toolZ3950: "MI bibliotēku katalogos (Z39.50)",
      toolOjs: "MI jūsu OJS žurnālā",
      toolDbn: "Polijas Nacionālās bibliotēkas deskriptori DSpace",
      about: "Par mani",
      contact: "Kontakti",
    },
    services: {
      title: "Pakalpojumi",
      subtitle: "Visaptveroši DSpace risinājumi, kas pielāgoti jūsu vajadzībām",
      upgrade: {
        title: "Versiju atjauninājumi",
        description:
          "Atjauniniet savu DSpace instalāciju no versijām, kas vecas kā 3.x, līdz jaunākajam izdevumam ar minimālu dīkstāvi.",
      },
      translation: {
        title: "Tulkojumi",
        description:
          "Lokalizējiet savu DSpace saskarni jebkurā valodā, nodrošinot pieejamību lietotājiem visā pasaulē.",
      },
      customization: {
        title: "UI pielāgošana",
        description:
          "Pārveidojiet savu DSpace lapu izskatu un stilu, lai tas atbilstu jūsu institucionālajai zīmolam un prasībām.",
      },
      plugins: {
        title: "Spraudņu instalēšana",
        description:
          "Instalējiet un konfigurējiet papildu spraudņus, piemēram, citēšanas rīkus, statistiku un pielāgotus darba plūsmas.",
      },
      optimization: {
        title: "Servera optimizācija",
        description: "Optimizējiet savu servera infrastruktūru labākai veiktspējai, uzticamībai un mērogojamībai.",
      },
      ai: {
        title: "Savienojums ar mākslīgo intelektu",
        description:
          "Es ļauju MI asistentiem sarunāties ar jūsu krātuvi — iestatu valodas modeļa savienojumu ar DSpace API caur MCP serveri.",
      },
    },
    dataCompletion: {
      title: "Trūkstošo datu papildināšana ar MI",
      intro:
        "MI var ne tikai pārmeklēt jūsu krātuvi, bet arī papildināt to ar trūkstošajiem datiem. Pamatojoties uz pilnajiem tekstiem un esošajiem metadatiem, es palīdzu ar:",
      items: [
        { title: "Kopsavilkumi no pilnajiem tekstiem", description: "Valodas modeļi veido kopsavilkumus, pamatojoties uz deponēto publikāciju pilnajiem tekstiem." },
        { title: "Kopsavilkumu un pilnīguma pārbaude", description: "LLM pārbauda kopsavilkumu precizitāti un ierakstu datu pilnīgumu." },
        { title: "Kolekciju nosaukumu tulkošana citās valodās", description: "MI tulko kolekciju nosaukumus un aprakstus izvēlētajās valodās, papildinot repozitārija daudzvalodu metadatus." },
      ],
    },
    reports: {
      title: "Šķērsgriezuma pārskati",
      intro:
        "MI var apstrādāt visu jūsu krātuvi un izveidot no tās šķērsgriezuma pārskatus — no kolekciju statistikas līdz tendencēm laikā un datu kvalitātes kopsavilkumiem.",
      items: [
        { title: "Visa krātuve uzreiz", description: "Pārskati un analīzes, kas aptver visas kolekcijas un dokumentu tipus." },
        { title: "Tendences laikā", description: "Krājuma pieaugums, deponēšanas temps un izmaiņas kolekciju struktūrā." },
        { title: "Kvalitāte un pilnīgums", description: "Metadatu trūkumu un ierakstu konsekvences kopsavilkumi." },
      ],
      ctaLabel: "Skatīt parauga pārskatu",
    },
    researcherProfile: {
      title: "Zinātnieka profils no krātuves",
      intro:
        "Tas pats savienojums darbojas arī atsevišķas personas līmenī. No viena norādījuma asistents atrada krātuves produktīvāko autoru un izveidoja bibliometrisko profilu — publikāciju laika līniju, tematisko nospiedumu un godīgu piezīmi par datu kvalitāti. Zemāk redzamais piemērs izmanto DSpace Demo servera publiskos datus.",
      promptLabel: "Piemēra uzvedne",
      promptText:
        "Izmantojot DSpace MCP serveri, atrodi autoru ar daudziem darbiem un sagatavo pārskatu „zinātnieka profils“.",
      demoNote: "Divas ģenerētā dosjē lapas — noklikšķiniet, lai atvērtu pilno PDF.",
      page1Alt: "Zinātnieka profils, 1. lappuse — virsraksts, galvenie skaitļi un konteksts",
      page2Alt: "Zinātnieka profils, 2. lappuse — ierakstu skaita gadā diagramma un kumulatīvā līkne",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Interaktīvā versija (HTML)",
    },
    aiConnection: {
      title: "Krātuves savienošana ar mākslīgo intelektu",
      intro:
        "Jūsu DSpace krātuve glabā milzīgas zināšanas, un mūsdienu valodas modeļi spēj ar tām sarunāties. Ar MCP servera palīdzību es savienoju mākslīgo intelektu — Claude, ChatGPT un citus — tieši ar DSpace API, droši un tikai lasīšanas režīmā. Jūsu krātuve kļūst par sarunu biedru, kas var meklēt, apkopot un analizēt savu saturu. Lūk, ko tas sniedz praksē:",
      items: [
        {
          title: "Meklēšana ikdienas valodā",
          description: "Jūs jautājat «atrodi darbus par…», un asistents pārmeklē visu krātuvi.",
        },
        {
          title: "Saruna ar PDF saturu",
          description: "Asistents lasa un apkopo deponēto publikāciju pilno tekstu.",
        },
        {
          title: "Statistika pēc pieprasījuma",
          description: "«Cik vienību pievienots šogad?», «kuras kolekcijas aug visātrāk?».",
        },
        {
          title: "Darbojas jūsu pašu infrastruktūrā",
          description: "MCP serveris darbojas uz vietas — jūsu dati neatstāj jūsu vidi.",
        },
        {
          title: "Citātu un bibliogrāfiju eksports",
          description: "Publikāciju sarakstu ģenerēšana vēlamajā formātā.",
        },
      ],
      reportTitle: "Skaties darbībā: automātisks pārskats",
      reportText: "No viena norādījuma asistents vaicāja DSpace repozitoriju un sagatavoja šo daudzlapu analītisko pārskatu. Dati ir anonimizēti.",
      promptLabel: "Piemēra uzvedne",
      promptText: "Izmantojot DSpace MCP serveri, sagatavo interesantu pārskatu par šo repozitoriju PDF formātā.",
      reportHtml: "Interaktīvs pārskats (HTML)",
    },
    contact: {
      title: "Sazināties",
      subtitle: "Gatavs uzlabot savu DSpace krātuvi? Runāsim par jūsu projektu.",
      email: "E-pasts",
      phone: "Tālrunis",
      languages: "Valodas",
      languagesList: "Angļu, poļu, nedaudz vācu",
      remote: "Attālināts darbs",
      remoteText: "Strādāju attālināti, tikšanās tiešsaistē. Ierašanās klātienē pēc vienošanās.",
      bookMeeting: "Rezervēt tikšanos",
      bookMeetingDescription: "Ieplānojiet bezmaksas konsultāciju, lai apspriestu savas DSpace vajadzības.",
      scheduleConsultation: "Ieplānot konsultāciju",
    },
    footer: {
      rights: "Visas tiesības aizsargātas.",
      trademark: "DSpace ir LYRASIS preču zīme. Šī vietne ir neatkarīga un nav saistīta ar LYRASIS.",
      privacy: "Privātums",
    },
    experience: {
      title: "Atvērtā koda rīki",
      description:
        "Lai atvieglotu saviem klientiem un nākotnes sadarbības partneriem DSpace instalēšanu, es izveidoju Ansible skriptu repozitoriju, kas instalē DSpace 9.1 uz Linux serveriem.",
      angularDescription:
        "dspace-angular 9.1 ar uzlabotiem tulkošanas skriptiem, vienkāršu citātu eksporta saskarni un WCAG spraudni.",
      mcpDescription:
        "dspace-mcp — MCP serveris, kas ļauj MI asistentiem vaicāt jebkuram DSpace 7+ repozitorijam ikdienas valodā: meklēt vienumus, pārlūkot kolekcijas, iegūt statistiku un lasīt PDF tekstu. Pēc uzbūves tikai lasāms: neglabā nekādus piekļuves datus un sūta tikai GET pieprasījumus.",
      olderProjects: "Vecāki projekti",
      downloadTeaser:
        "Vienkāršākais veids, kā palaist pilnīgu, gatavu DSpace 10: saderīgs ar standarta DSpace, ar izskata veidotāju un ērtām funkcijām, un MI ir iekļauts komplektā. Trīs soļi līdz palaišanai.",
      downloadMore:
        "Vairāk un kā sākt",
      skillsDescription:
        "dspace-skills — prasmes Claude Code, kas māca MI asistentam lasīt jebkuru DSpace 7+ krātuvi caur tās publisko REST API: meklēšana, vienumi, faili, statistika. Serverī nekas nav jāinstalē; tikai lasīšana, anonīmi. Instalē kā Claude Code spraudni.",
      z3950Description:
        "z3950-mcp — MCP serveris, kas ļauj MI asistentam meklēt bibliotēku katalogos, izmantojot Z39.50, un saņemt strukturētus MARC 21 ierakstus: standarta bibliogrāfiskos datus, nevis no tīmekļa lapām nolasītu saturu.",
      ojsDescription:
        "ojs-mcp — MCP serveris Open Journal Systems REST API (OJS 3.5/3.6): asistents redz žurnāla iesniegtos manuskriptus, recenzijas, numurus un redakcijas statistiku, bet, ja rakstīšana ir skaidri ieslēgta, pieņem redakcijas lēmumus, publicē un rediģē metadatus.",
      plainTitle: "DSpace priekšgals tīrā JavaScript",
      plainDescription:
        "dspace-plain-frontend — dspace-iplweb noklusējuma saskarne kopš versijas 0.3.0. Aizstāj Angular lietotni ar priekšgalu, kas rakstīts tīrā JavaScript: lapas tiek renderētas serverī, ar DSpace tas sazinās tikai caur REST API, un to paplašina ar spraudņiem un tēmām.",
      turboTitle: "Turbo: ātruma eksperiments",
      plainBenchmarks: "Mērījumi",
      dbnTitle: "Polijas Nacionālās bibliotēkas deskriptori DSpace",
      dbnDescription:
        "Papildinājums jebkuram DSpace 10: ievades veidlapa piedāvā Polijas Nacionālās bibliotēkas deskriptorus (DBN), Polijas bibliotēku katalogu priekšmetu šķirkļus, labākās atbilstības vispirms, no visas vārdnīcas (ap 103 000 šķirkļu, CC0 dati). Bez izmaiņām datubāzē un saskarnēs. Ar uzstādīšanas instrukciju poļu valodā.",
      dbnGuide: "Uzstādīšanas instrukcija (poļu val.)",
      turboDescription:
        "dspace-turbo-frontend — salīdzinošs eksperiments, nevis produkts. Tikai lasāms priekšgals, kas tieši lasa DSpace datubāzi; izveidots, lai izmērītu, cik ātras var būt repozitorija publiskās lapas. Arhivēts.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — attāls MCP serveris, kas darbojas blakus DSpace 7+ repozitorijam (Docker). Darbinieki un deponētāji vienreiz pievieno savu MI asistentu ar parasto DSpace pieteikšanos (OAuth 2.1) un pēc tam meklē, labo metadatus un deponē failus ar savām DSpace tiesībām — ne vairāk. Katra izmaiņa vispirms tiek parādīta apstiprināšanai un reģistrēta žurnālā; neko nevar dzēst.",
      mcpWriteDescription:
        "dspace-mcp-write — dspace-mcp rakstīšanas papildinājums: autentificēts MCP serveris, ar kuru MI asistents var deponēt jaunus vienumus, augšupielādēt failus, rediģēt metadatus un veidot kolekcijas DSpace 7+ repozitorijā. Deponēšana sākas ar melnrakstu — nekas nekļūst publisks bez skaidra iesniegšanas soļa — un rakstīšanu var ierobežot līdz izvēlētām kolekcijām.",
      oaiPmhDescription:
        "oai-pmh-mcp — universāls MCP serveris OAI-PMH protokolam: MI asistents var vaicāt jebkuru publisku repozitoriju, kas atbalsta OAI-PMH — DSpace, EPrints, dLibra un citus — bez konfigurācijas katram resursam. Tikai lasāms, ar masveida datu ievākšanu, automātisku lapošanu un drošu XML parsēšanu.",
    },
    about: {
      title: "Par mani",
      subtitle: "Pieredzējis IT profesionālis, kas specializējas digitālajās krātuvēs un DSpace",
      description:
        "Ar gadu desmitiem pieredzes informācijas tehnoloģijās un dziļu specializāciju institucionālajās krātuvēs, es palīdzu organizācijām veidot, uzturēt un optimizēt to digitālās saglabāšanas sistēmas.",
      itExperience: "IT pieredze",
      itYears: "35+ gadi profesionālas IT pieredzes",
      repositoryExperience: "Institucionālās krātuves",
      repositoryYears: "20+ gadi darba ar institucionālajām krātuvēm",
      dspaceExperience: "DSpace ekspertīze",
      dspaceYears: "5+ gadi specializētas DSpace izstrādes",
    },
    preparation: {
      title: "Pirms sazināties ar mani",
      subtitle:
        "Lūdzu, apsveriet šos jautājumus, lai palīdzētu mums veikt produktīvāku sarunu par jūsu DSpace vajadzībām",
      questions: [
        "Kādu DSpace versiju jūs pašlaik izmantojat?",
        "Kādu operētājsistēmu jūs izmantojat? (Windows - kura versija? Linux - kura distribūcija un versija?)",
        "Kādu datubāzes versiju jūs izmantojat? (Oracle vai PostgreSQL - kura versija?)",
        "Vai jums nepieciešamas integrācijas? (ORCID pieteikšanās, DOI reģistrācija, LDAP, Shibboleth, OAuth, utt.)",
        "Kāds ir jūsu laika grafiks instalācijai vai atjauninājumam?",
        "Vai jums ir pieejama testa/staging vide testēšanai pirms ražošanas izvietošanas? Vai jūs vēlētos to iegūt?",
      ],
      note: "Šie jautājumi ir pilnīgi neobligāti - esmu gatavs jums palīdzēt neatkarīgi no tā! Iepriekšējas IT zināšanas nav nepieciešamas. Ja jums ir gatavi atbildes uz šiem jautājumiem, tas man palīdzēs sniegt precīzākus novērtējumus un ieteikumus jūsu DSpace projektam.",
    },
  },
  es: {
    hero: {
      title: "Servicios Profesionales de DSpace",
      subtitle:
        "Consultoría y desarrollo experto para su repositorio digital DSpace. Desde actualizaciones de versiones antiguas hasta plugins personalizados y optimización.",
      cta: "Contactar",
      scheduleMeeting: "Programar reunión",
      connectAi: "Conectar con IA",
      learnMore: "Saber más",
    },
    nav: {
      pricing: "Precios",
      requirements: "Requisitos",
      groupOffer: "Oferta",
      groupDeployment: "Implantación",
      sectionPricing: "Precios",
      groupAi: "Inteligencia artificial",
      groupTools: "Herramientas",
      groupAbout: "Sobre mí",
      bio: "Quién soy",
      timeline: "Calendario",
      questionnaire: "Cuestionario",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Servicios",
      connectAi: "Conectar con IA",
      dataCompletion: "Completar datos",
      reports: "Informes y perfiles",
      caseStudies: "Proyectos",
      experience: "Código abierto",
      download: "Descargar",
      toolDspace: "DSpace 10 listo para funcionar, con IA",
      toolMcp: "IA en su repositorio DSpace",
      toolOaiPmh: "IA para cualquier repositorio OAI-PMH",
      toolSkills: "La IA lee cualquier DSpace (Claude Code)",
      toolZ3950: "IA en catálogos de bibliotecas (Z39.50)",
      toolOjs: "IA en su revista OJS",
      toolDbn: "Descriptores de la BN de Polonia para DSpace",
      about: "Sobre mí",
      contact: "Contacto",
    },
    services: {
      title: "Servicios",
      subtitle: "Soluciones integrales de DSpace adaptadas a sus necesidades",
      upgrade: {
        title: "Actualizaciones de versión",
        description:
          "Actualice su instalación de DSpace desde versiones tan antiguas como 3.x hasta la última versión con un tiempo de inactividad mínimo.",
      },
      translation: {
        title: "Traducciones",
        description:
          "Localice su interfaz DSpace a cualquier idioma, garantizando la accesibilidad para sus usuarios en todo el mundo.",
      },
      customization: {
        title: "Personalización de UI",
        description:
          "Transforme el aspecto y estilo de sus páginas DSpace para que coincidan con su marca institucional y requisitos.",
      },
      plugins: {
        title: "Instalación de plugins",
        description:
          "Instale y configure plugins adicionales como herramientas de citación, estadísticas y flujos de trabajo personalizados.",
      },
      optimization: {
        title: "Optimización del servidor",
        description:
          "Optimice su infraestructura de servidor para un mejor rendimiento, confiabilidad y escalabilidad.",
      },
      ai: {
        title: "Conexión con la Inteligencia Artificial",
        description:
          "Permito que los asistentes de IA conversen con su repositorio — configuro la conexión de un modelo de lenguaje con la API de DSpace a través de un servidor MCP.",
      },
    },
    dataCompletion: {
      title: "Completar datos faltantes con IA",
      intro:
        "La IA puede hacer más que buscar en su repositorio: puede enriquecerlo con los datos que faltan. A partir de los textos completos y los metadatos existentes, le ayudo con:",
      items: [
        { title: "Resúmenes a partir de textos completos", description: "Los modelos de lenguaje redactan resúmenes a partir del texto completo de las publicaciones depositadas." },
        { title: "Verificación de resúmenes y completitud", description: "Un LLM comprueba la exactitud de los resúmenes y la completitud de los datos de los registros." },
        { title: "Traducción de nombres de colecciones a otros idiomas", description: "La IA traduce los nombres y descripciones de las colecciones a los idiomas elegidos, completando los metadatos multilingües del repositorio." },
      ],
    },
    reports: {
      title: "Informes transversales",
      intro:
        "La IA puede consultar todo su repositorio y convertirlo en panorámicas transversales: desde estadísticas de colecciones hasta tendencias en el tiempo y resúmenes de calidad de los datos.",
      items: [
        { title: "Todo el repositorio a la vez", description: "Panorámicas y análisis que abarcan todas las colecciones y tipos de documento." },
        { title: "Tendencias en el tiempo", description: "Crecimiento del fondo, ritmo de depósitos y cambios en la estructura de colecciones." },
        { title: "Calidad e integridad", description: "Resúmenes de lagunas en los metadatos y consistencia de los registros." },
      ],
      ctaLabel: "Ver un informe de ejemplo",
    },
    researcherProfile: {
      title: "Perfil de investigador a partir del repositorio",
      intro:
        "La misma conexión funciona también a nivel de una sola persona. A partir de una sola instrucción, el asistente encontró al autor más prolífico del repositorio y elaboró un perfil bibliométrico — una cronología de publicaciones, una huella temática y una nota honesta sobre la calidad de los datos. El ejemplo siguiente utiliza datos públicos del servidor DSpace Demo.",
      promptLabel: "Ejemplo de prompt",
      promptText:
        "Con el servidor MCP para DSpace, encuentra un autor con muchos trabajos y prepara un informe de «perfil de investigador».",
      demoNote: "Dos páginas del dosier generado — haz clic para abrir el PDF completo.",
      page1Alt: "Perfil de investigador, página 1 — encabezado, cifras clave y contexto",
      page2Alt: "Perfil de investigador, página 2 — gráfico de registros por año y curva acumulada",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Versión interactiva (HTML)",
    },
    aiConnection: {
      title: "Conectar su repositorio con la inteligencia artificial",
      intro:
        "Su repositorio DSpace guarda un enorme conocimiento, y los modelos de lenguaje modernos pueden conversar con él. Mediante un servidor MCP conecto la inteligencia artificial — Claude, ChatGPT y otros — directamente con la API de DSpace, de forma segura y solo de lectura. Su repositorio se convierte en un interlocutor capaz de buscar, resumir y analizar su propio contenido. Esto es lo que aporta en la práctica:",
      items: [
        {
          title: "Búsqueda en lenguaje natural",
          description: "Pregunta «encuentra trabajos sobre…» y el asistente busca en todo su repositorio.",
        },
        {
          title: "Conversación con el contenido de los PDF",
          description: "El asistente lee y resume el texto completo de las publicaciones depositadas.",
        },
        {
          title: "Estadísticas a demanda",
          description: "«¿Cuántos ítems se añadieron este año?», «¿qué colecciones crecen más rápido?»",
        },
        {
          title: "Funciona en su propia infraestructura",
          description: "El servidor MCP se ejecuta on-premise — sus datos no salen de su entorno.",
        },
        {
          title: "Exportación de citas y bibliografías",
          description: "Generación de listas de publicaciones en el formato que necesite.",
        },
      ],
      reportTitle: "Míralo en acción: un informe automatizado",
      reportText: "A partir de una sola instrucción, el asistente consultó un repositorio DSpace y generó este informe analítico de varias páginas. Los datos han sido anonimizados.",
      promptLabel: "Ejemplo de prompt",
      promptText: "Con el servidor MCP para DSpace, prepara un informe interesante sobre este repositorio en formato PDF.",
      reportHtml: "Informe interactivo (HTML)",
    },
    contact: {
      title: "Contactar",
      subtitle: "¿Listo para mejorar su repositorio DSpace? Hablemos sobre su proyecto.",
      email: "Correo electrónico",
      phone: "Teléfono",
      languages: "Idiomas",
      languagesList: "Inglés, polaco, nociones de alemán",
      remote: "Trabajo a distancia",
      remoteText: "Trabajo a distancia y las reuniones se celebran en línea. Visitas presenciales previo acuerdo.",
      bookMeeting: "Reservar una reunión",
      bookMeetingDescription: "Programe una consulta gratuita para discutir sus necesidades de DSpace.",
      scheduleConsultation: "Programar consulta",
    },
    footer: {
      rights: "Todos los derechos reservados.",
      trademark: "DSpace es una marca de LYRASIS. Este sitio es independiente y no está vinculado a LYRASIS.",
      privacy: "Privacidad",
    },
    experience: {
      title: "Herramientas de código abierto",
      description:
        "Para facilitar la instalación de DSpace a mis clientes y futuros colaboradores, creé un repositorio de scripts Ansible que instala DSpace 9.1 en servidores Linux.",
      angularDescription:
        "dspace-angular 9.1 con scripts de traducción mejorados, interfaz de exportación de citas simple y plugin WCAG.",
      mcpDescription:
        "dspace-mcp — un servidor MCP que permite a los asistentes de IA consultar cualquier repositorio DSpace 7+ en lenguaje natural: buscar ítems, explorar colecciones, obtener estadísticas y leer el texto de los PDF. Solo lectura por diseño: no guarda credenciales y únicamente emite peticiones GET.",
      olderProjects: "Proyectos anteriores",
      downloadTeaser:
        "La forma más sencilla de poner en marcha un DSpace 10 completo y listo para usar: compatible con el DSpace estándar, con diseñador de apariencia y funciones prácticas, y con la IA incluida. Tres pasos para empezar.",
      downloadMore:
        "Más información y cómo empezar",
      skillsDescription:
        "dspace-skills — skills para Claude Code que enseñan a un asistente de IA a leer cualquier repositorio DSpace 7+ a través de su REST API pública: búsqueda, ítems, archivos, estadísticas. No hay que instalar nada en el servidor; solo lectura y anónimo. Se instala como plugin de Claude Code.",
      z3950Description:
        "z3950-mcp — un servidor MCP que permite a un asistente de IA buscar en catálogos de bibliotecas mediante Z39.50 y obtener registros MARC 21 estructurados: datos bibliográficos estándar en lugar de páginas web extraídas.",
      ojsDescription:
        "ojs-mcp — un servidor MCP para la REST API de Open Journal Systems (OJS 3.5/3.6): el asistente ve los envíos, las revisiones, los números y las estadísticas editoriales de una revista y, con la escritura activada expresamente, toma decisiones editoriales, publica y edita metadatos.",
      plainTitle: "Frontend de DSpace en JavaScript puro",
      plainDescription:
        "dspace-plain-frontend — la interfaz predeterminada de dspace-iplweb desde la versión 0.3.0. Sustituye la aplicación Angular por un frontend escrito en JavaScript puro: las páginas se generan en el servidor, se comunica con DSpace solo a través de la API REST y se amplía con plugins y temas.",
      turboTitle: "Turbo: un experimento de velocidad",
      plainBenchmarks: "Mediciones",
      dbnTitle: "Descriptores de la Biblioteca Nacional de Polonia para DSpace",
      dbnDescription:
        "Un complemento para cualquier DSpace 10: el formulario de envío sugiere los descriptores de la Biblioteca Nacional de Polonia (DBN), los encabezamientos de materia de los catálogos polacos, las mejores coincidencias primero, de todo el vocabulario (unos 103 000 encabezamientos, datos CC0). Sin cambios en la base de datos ni en las interfaces. Con guía de instalación en polaco.",
      dbnGuide: "Guía de instalación (polaco)",
      turboDescription:
        "dspace-turbo-frontend — un experimento comparativo, no un producto. Un frontend de solo lectura que lee directamente la base de datos de DSpace, creado para medir lo rápidas que pueden ser las páginas públicas de un repositorio. Archivado.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — un servidor MCP remoto que se ejecuta junto a un repositorio DSpace 7+ (Docker). El personal y los depositantes conectan una vez su asistente de IA con su acceso habitual a DSpace (OAuth 2.1) y después buscan, corrigen metadatos y depositan archivos con sus propios permisos de DSpace, nada más. Cada cambio se muestra antes para su aprobación y queda registrado; no se puede borrar nada.",
      mcpWriteDescription:
        "dspace-mcp-write — la contraparte de escritura de dspace-mcp: un servidor MCP autenticado que permite a un asistente de IA depositar nuevos ítems, subir archivos, editar metadatos y crear colecciones en un repositorio DSpace 7+. Los depósitos empiezan como borrador —nada se publica sin un paso de envío explícito— y la escritura puede limitarse a colecciones concretas.",
      oaiPmhDescription:
        "oai-pmh-mcp — un servidor MCP universal para el protocolo OAI-PMH: un asistente de IA puede consultar cualquier repositorio público compatible con OAI-PMH — DSpace, EPrints, dLibra y otros — sin configuración por servidor. De solo lectura, con recolección masiva de datos, paginación automática y análisis XML reforzado.",
    },
    about: {
      title: "Sobre mí",
      subtitle: "Profesional de IT experimentado especializado en repositorios digitales y DSpace",
      description:
        "Con décadas de experiencia en tecnologías de la información y una profunda especialización en repositorios institucionales, ayudo a las organizaciones a construir, mantener y optimizar sus sistemas de preservación digital.",
      itExperience: "Experiencia en IT",
      itYears: "35+ años de experiencia profesional en IT",
      repositoryExperience: "Repositorios institucionales",
      repositoryYears: "20+ años trabajando con repositorios institucionales",
      dspaceExperience: "Experiencia en DSpace",
      dspaceYears: "5+ años de desarrollo especializado en DSpace",
    },
    preparation: {
      title: "Antes de contactarme",
      subtitle:
        "Por favor considere estas preguntas para ayudarnos a tener una conversación más productiva sobre sus necesidades de DSpace",
      questions: [
        "¿Qué versión de DSpace está utilizando actualmente?",
        "¿Qué sistema operativo está usando? (Windows - ¿qué versión? Linux - ¿qué distribución y versión?)",
        "¿Qué versión de base de datos está ejecutando? (Oracle o PostgreSQL - ¿qué versión?)",
        "¿Necesita alguna integración? (inicio de sesión ORCID, registro DOI, LDAP, Shibboleth, OAuth, etc.)",
        "¿Cuál es su cronograma para la instalación o actualización?",
        "¿Tiene un entorno de prueba/staging disponible para pruebas antes del despliegue en producción? ¿Le gustaría tener uno?",
      ],
      note: "Estas preguntas son completamente opcionales - ¡estoy listo para ayudarle de todos modos! No se requieren conocimientos previos de TI. Tener respuestas a estas preguntas listas me ayudará a proporcionarle estimaciones y recomendaciones más precisas para su proyecto DSpace.",
    },
  },
  pt: {
    hero: {
      title: "Serviços Profissionais DSpace",
      subtitle:
        "Consultoria e desenvolvimento especializado para o seu repositório digital DSpace. Desde atualizações de versões antigas até plugins personalizados e otimização.",
      cta: "Entre em contato",
      scheduleMeeting: "Agendar reunião",
      connectAi: "Conectar à IA",
      learnMore: "Saiba mais",
    },
    nav: {
      pricing: "Preços",
      requirements: "Requisitos",
      groupOffer: "Oferta",
      groupDeployment: "Implementação",
      sectionPricing: "Preços",
      groupAi: "Inteligência artificial",
      groupTools: "Ferramentas",
      groupAbout: "Sobre mim",
      bio: "Quem sou",
      timeline: "Calendário",
      questionnaire: "Questionário",
      tenders: "Przetargi i wnioski",
      scholarCheck: "Test repozytorium",
      scholarRecordCheck: "Test strony rekordu",
      services: "Serviços",
      connectAi: "Conectar à IA",
      dataCompletion: "Preenchimento de dados",
      reports: "Relatórios e perfis",
      caseStudies: "Projetos",
      experience: "Código aberto",
      download: "Transferir",
      toolDspace: "DSpace 10 pronto a funcionar, com IA",
      toolMcp: "IA no seu repositório DSpace",
      toolOaiPmh: "IA para qualquer repositório OAI-PMH",
      toolSkills: "A IA lê qualquer DSpace (Claude Code)",
      toolZ3950: "IA em catálogos de bibliotecas (Z39.50)",
      toolOjs: "IA na sua revista OJS",
      toolDbn: "Descritores da BN da Polónia para DSpace",
      about: "Sobre mim",
      contact: "Contacto",
    },
    services: {
      title: "Serviços",
      subtitle: "Soluções DSpace abrangentes adaptadas às suas necessidades",
      upgrade: {
        title: "Atualizações de versão",
        description:
          "Atualize sua instalação DSpace de versões tão antigas quanto 3.x para a versão mais recente com tempo de inatividade mínimo.",
      },
      translation: {
        title: "Traduções",
        description:
          "Localize sua interface DSpace para qualquer idioma, garantindo acessibilidade para seus usuários em todo o mundo.",
      },
      customization: {
        title: "Personalização de UI",
        description:
          "Transforme a aparência e o estilo de suas páginas DSpace para corresponder à sua marca institucional e requisitos.",
      },
      plugins: {
        title: "Instalação de plugins",
        description:
          "Instale e configure plugins adicionais como ferramentas de citação, estatísticas e fluxos de trabalho personalizados.",
      },
      optimization: {
        title: "Otimização do servidor",
        description: "Otimize sua infraestrutura de servidor para melhor desempenho, confiabilidade e escalabilidade.",
      },
      ai: {
        title: "Ligação à Inteligência Artificial",
        description:
          "Permito que os assistentes de IA conversem com o seu repositório — configuro a ligação de um modelo de linguagem à API do DSpace através de um servidor MCP.",
      },
    },
    dataCompletion: {
      title: "Preencher dados em falta com IA",
      intro:
        "A IA pode fazer mais do que pesquisar no seu repositório: pode enriquecê-lo com os dados em falta. A partir dos textos integrais e dos metadados existentes, ajudo-o com:",
      items: [
        { title: "Resumos a partir de textos integrais", description: "Os modelos de linguagem elaboram resumos a partir do texto integral das publicações depositadas." },
        { title: "Verificação de resumos e completude", description: "Um LLM verifica a exatidão dos resumos e a completude dos dados dos registos." },
        { title: "Tradução dos nomes das coleções para outros idiomas", description: "A IA traduz os nomes e descrições das coleções para os idiomas escolhidos, completando os metadados multilingues do repositório." },
      ],
    },
    reports: {
      title: "Relatórios transversais",
      intro:
        "A IA pode consultar todo o seu repositório e transformá-lo em panorâmicas transversais — das estatísticas de coleções às tendências ao longo do tempo e resumos de qualidade dos dados.",
      items: [
        { title: "Todo o repositório de uma vez", description: "Panorâmicas e análises que abrangem todas as coleções e tipos de documento." },
        { title: "Tendências ao longo do tempo", description: "Crescimento do acervo, ritmo de depósitos e mudanças na estrutura das coleções." },
        { title: "Qualidade e completude", description: "Resumos de lacunas nos metadados e consistência dos registos." },
      ],
      ctaLabel: "Ver um relatório de exemplo",
    },
    researcherProfile: {
      title: "Perfil de investigador a partir do repositório",
      intro:
        "A mesma ligação funciona também ao nível de uma única pessoa. A partir de uma única instrução, o assistente encontrou o autor mais prolífico do repositório e elaborou um perfil bibliométrico — uma cronologia de publicações, uma pegada temática e uma nota honesta sobre a qualidade dos dados. O exemplo abaixo utiliza dados públicos do servidor DSpace Demo.",
      promptLabel: "Exemplo de prompt",
      promptText:
        "Usando o servidor MCP para DSpace, encontra um autor com muitos trabalhos e prepara um relatório de «perfil de investigador».",
      demoNote: "Duas páginas do dossiê gerado — clique para abrir o PDF completo.",
      page1Alt: "Perfil de investigador, página 1 — cabeçalho, números-chave e contexto",
      page2Alt: "Perfil de investigador, página 2 — gráfico de registos por ano e curva cumulativa",
      pdfPl: "PDF · PL",
      pdfEn: "PDF · EN",
      htmlLabel: "Versão interativa (HTML)",
    },
    aiConnection: {
      title: "Ligar o seu repositório à inteligência artificial",
      intro:
        "O seu repositório DSpace guarda um enorme conhecimento, e os modelos de linguagem modernos conseguem conversar com ele. Através de um servidor MCP, ligo a inteligência artificial — Claude, ChatGPT e outros — diretamente à API do DSpace, de forma segura e apenas para leitura. O seu repositório torna-se um interlocutor capaz de pesquisar, resumir e analisar o seu próprio conteúdo. Eis o que isso traz na prática:",
      items: [
        {
          title: "Pesquisa em linguagem natural",
          description: "Pergunta «encontra trabalhos sobre…» e o assistente pesquisa em todo o seu repositório.",
        },
        {
          title: "Conversa com o conteúdo dos PDF",
          description: "O assistente lê e resume o texto integral das publicações depositadas.",
        },
        {
          title: "Estatísticas a pedido",
          description: "«Quantos itens foram adicionados este ano?», «que coleções crescem mais depressa?»",
        },
        {
          title: "Funciona na sua própria infraestrutura",
          description: "O servidor MCP é executado on-premise — os seus dados não saem do seu ambiente.",
        },
        {
          title: "Exportação de citações e bibliografias",
          description: "Geração de listas de publicações no formato pretendido.",
        },
      ],
      reportTitle: "Veja em ação: um relatório automatizado",
      reportText: "A partir de uma única instrução, o assistente consultou um repositório DSpace e gerou este relatório analítico de várias páginas. Os dados foram anonimizados.",
      promptLabel: "Exemplo de prompt",
      promptText: "Usando o servidor MCP para DSpace, prepara um relatório interessante sobre este repositório em formato PDF.",
      reportHtml: "Relatório interativo (HTML)",
    },
    contact: {
      title: "Entre em contato",
      subtitle: "Pronto para melhorar seu repositório DSpace? Vamos conversar sobre seu projeto.",
      email: "Email",
      phone: "Telefone",
      languages: "Idiomas",
      languagesList: "Inglês, polaco, noções de alemão",
      remote: "Trabalho à distância",
      remoteText: "Trabalho à distância e as reuniões decorrem online. São possíveis deslocações às suas instalações mediante acordo prévio.",
      bookMeeting: "Agendar uma reunião",
      bookMeetingDescription: "Agende uma consulta gratuita para discutir suas necessidades DSpace.",
      scheduleConsultation: "Agendar consulta",
    },
    footer: {
      rights: "Todos os direitos reservados.",
      trademark: "DSpace é uma marca da LYRASIS. Este site é independente e não está associado à LYRASIS.",
      privacy: "Privacidade",
    },
    experience: {
      title: "Ferramentas de código aberto",
      description:
        "Para facilitar a instalação do DSpace para meus clientes e futuros colaboradores, criei um repositório de scripts Ansible que instala o DSpace 9.1 em servidores Linux.",
      angularDescription:
        "dspace-angular 9.1 com scripts de tradução aprimorados, interface de exportação de citações simples e plugin WCAG.",
      mcpDescription:
        "dspace-mcp — um servidor MCP que permite a assistentes de IA consultar qualquer repositório DSpace 7+ em linguagem natural: pesquisar itens, navegar por coleções, obter estatísticas e ler o texto dos PDF. Somente leitura por concepção: não guarda credenciais e emite apenas pedidos GET.",
      olderProjects: "Projetos anteriores",
      downloadTeaser:
        "A forma mais simples de pôr a funcionar um DSpace 10 completo e pronto a usar: compatível com o DSpace padrão, com editor de aparência e funcionalidades práticas, e com a IA incluída. Três passos para começar.",
      downloadMore:
        "Saiba mais e como começar",
      skillsDescription:
        "dspace-skills — skills para o Claude Code que ensinam um assistente de IA a ler qualquer repositório DSpace 7+ através da sua REST API pública: pesquisa, itens, ficheiros, estatísticas. Nada a instalar no servidor; apenas leitura e anónimo. Instala-se como plugin do Claude Code.",
      z3950Description:
        "z3950-mcp — um servidor MCP que permite a um assistente de IA pesquisar catálogos de bibliotecas via Z39.50 e obter registos MARC 21 estruturados: dados bibliográficos normalizados em vez de páginas web extraídas.",
      ojsDescription:
        "ojs-mcp — um servidor MCP para a REST API do Open Journal Systems (OJS 3.5/3.6): o assistente vê as submissões, as revisões, os números e as estatísticas editoriais de uma revista e, com a escrita ativada explicitamente, toma decisões editoriais, publica e edita metadados.",
      plainTitle: "Frontend do DSpace em JavaScript puro",
      plainDescription:
        "dspace-plain-frontend — a interface predefinida do dspace-iplweb desde a versão 0.3.0. Substitui a aplicação Angular por um frontend escrito em JavaScript puro: as páginas são geradas no servidor, comunica com o DSpace apenas através da API REST e é alargado com plugins e temas.",
      turboTitle: "Turbo: uma experiência de velocidade",
      plainBenchmarks: "Medições",
      dbnTitle: "Descritores da Biblioteca Nacional da Polónia para DSpace",
      dbnDescription:
        "Um complemento para qualquer DSpace 10: o formulário de depósito sugere os descritores da Biblioteca Nacional da Polónia (DBN), os cabeçalhos de assunto dos catálogos polacos, as melhores correspondências primeiro, de todo o vocabulário (cerca de 103 000 cabeçalhos, dados CC0). Sem alterações na base de dados nem nas interfaces. Com guia de instalação em polaco.",
      dbnGuide: "Guia de instalação (polaco)",
      turboDescription:
        "dspace-turbo-frontend — uma experiência comparativa, não um produto. Um frontend só de leitura que lê diretamente a base de dados do DSpace, criado para medir quão rápidas podem ser as páginas públicas de um repositório. Arquivado.",
      mcpRemoteDescription:
        "iplweb/dspace-mcp — um servidor MCP remoto que corre ao lado de um repositório DSpace 7+ (Docker). Os funcionários e depositantes ligam uma vez o seu assistente de IA com o acesso habitual ao DSpace (OAuth 2.1) e depois pesquisam, corrigem metadados e depositam ficheiros com as suas próprias permissões no DSpace, nada mais. Cada alteração é mostrada antes para aprovação e fica registada; nada pode ser apagado.",
      mcpWriteDescription:
        "dspace-mcp-write — a contraparte de escrita do dspace-mcp: um servidor MCP autenticado que permite a um assistente de IA depositar novos itens, carregar ficheiros, editar metadados e criar coleções num repositório DSpace 7+. Os depósitos começam como rascunho — nada é publicado sem um passo de submissão explícito — e a escrita pode ser limitada a coleções específicas.",
      oaiPmhDescription:
        "oai-pmh-mcp — um servidor MCP universal para o protocolo OAI-PMH: um assistente de IA pode consultar qualquer repositório público compatível com OAI-PMH — DSpace, EPrints, dLibra e outros — sem configuração por servidor. Apenas de leitura, com colheita de dados em massa, paginação automática e análise XML reforçada.",
    },
    about: {
      title: "Sobre mim",
      subtitle: "Profissional de TI experiente especializado em repositórios digitais e DSpace",
      description:
        "Com décadas de experiência em tecnologia da informação e uma profunda especialização em repositórios institucionais, ajudo organizações a construir, manter e otimizar seus sistemas de preservação digital.",
      itExperience: "Experiência em TI",
      itYears: "35+ anos de experiência profissional em TI",
      repositoryExperience: "Repositórios institucionais",
      repositoryYears: "20+ anos trabalhando com repositórios institucionais",
      dspaceExperience: "Experiência em DSpace",
      dspaceYears: "5+ anos de desenvolvimento especializado em DSpace",
    },
    preparation: {
      title: "Antes de me contactar",
      subtitle:
        "Por favor, considere estas perguntas para nos ajudar a ter uma conversa mais produtiva sobre suas necessidades DSpace",
      questions: [
        "Qual versão do DSpace você está usando atualmente?",
        "Qual sistema operacional você está usando? (Windows - qual versão? Linux - qual distribuição e versão?)",
        "Qual versão de banco de dados você está executando? (Oracle ou PostgreSQL - qual versão?)",
        "Você precisa de alguma integração? (login ORCID, registro DOI, LDAP, Shibboleth, OAuth, etc.)",
        "Qual é seu cronograma para a instalação ou atualização?",
        "Você tem um ambiente de teste/staging disponível para testes antes da implantação em produção? Gostaria de ter um?",
      ],
      note: "Estas perguntas são completamente opcionais - estou pronto para ajudá-lo de qualquer forma! Não é necessário conhecimento prévio de TI. Ter respostas para essas perguntas prontas me ajudará a fornecer estimativas e recomendações mais precisas para seu projeto DSpace.",
    },
  },
}
