import type { CareId, MigrationId, OptionId, StartId } from "./pricing"

type Pair = [title: string, text: string]

// Placeholders in braces ({x}, {n}) are filled in by fill().
export type Content = {
  h1: string
  lead: string
  leadLink: string
  remote: string
  // Spoken languages; not needed in the Polish version.
  spoken?: string
  firstYear: string
  examplesTitle: string
  // Note in the estimate for an option that needs DSpace 10 when no upgrade is chosen.
  needsDspace10: string
  // Label of the list of options an example card includes.
  includes: string
  // The first card: an hour of online consultation, booked directly.
  consultTitle: string
  consultText: string
  perHour: string
  // Same order as EXAMPLES in pricing.ts.
  examples: { title: string; body: string }[]
  // Notes below the examples: free DSpace, and projects quoted after a call.
  freeTitle: string
  freeText: string
  largeTitle: string
  largeText: string
  currency: string
  book: string
  close: string
  calcTitle: string
  calcLead: string
  startTitle: string
  starts: Record<StartId, Pair>
  baseTitle: string
  baseNote: string
  basePoints: string[]
  // The base block for a DSpace that already runs.
  reviewTitle: string
  reviewNote: string
  reviewPoints: string[]
  migrationTitle: string
  migrations: Record<MigrationId, Pair>
  // Migration list for a DSpace that already runs: no upgrade, or an upgrade.
  upgradeTitle: string
  noUpgrade: Pair
  servicesTitle: string
  options: Record<OptionId, Pair>
  free: string
  bppNote: string
  trainingTitle: string
  trainingText: string
  trainingLine: string
  hours: string
  fewer: string
  more: string
  careTitle: string
  care: Record<CareId, Pair>
  perYear: string
  perMonth: string
  prepaid: string
  prepaidLine: string
  monthlyLine: string
  estimate: string
  oneOff: string
  careYearly: string
  total: string
  email: string
  subject: string
  copy: string
  pdf: string
  printedOn: string
  copied: string
  copyFailed: string
  exitTitle: string
  exitText: string
  individualTitle: string
  individualText: string
  discountsTitle: string
  discountsHead: [condition: string, appliesTo: string, discount: string]
  // Same order as DISCOUNTS in pricing.ts.
  discounts: [condition: string, appliesTo: string][]
  orMore: string
  discountsNote: string
  conditionsTitle: string
  conditions: string[]
  legalTitle: string
  legalShort: string
  legal: string[]
  rateNote: string
}

export const fill = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => {
    if (!(key in values)) throw new Error(`No value for {${key}} in: ${template}`)
    return String(values[key])
  })

export const COMPANY = "IPL Michał Pasternak, 20-388 Dominów 115M-2, NIP/VAT ID: PL 946-228-27-76"

const pl: Content = {
  h1: "Ile kosztuje DSpace?",
  lead: "Kliknij przykład, a kalkulator ustawi się sam. Albo od razu",
  leadLink: "policz w kalkulatorze",
  remote: "Wdrożenie, migrację, wsparcie techniczne i szkolenia prowadzimy zdalnie. Wystarczy dostęp do serwera (SSH lub VPN). Przyjazd na miejsce wyceniamy osobno.",
  firstYear: "w pierwszym roku",
  examplesTitle: "Przykłady",
  needsDspace10: "wymaga DSpace 10",
  includes: "W zestawie",
  consultTitle: "Konsultacja online",
  consultText: "Płatna porada albo rozwiązanie konkretnego problemu z Waszym DSpace, rozliczana godzinowo jak szkolenie. Rozmowę o ofercie i współpracy można umówić bezpłatnie.",
  perHour: "{x} / godz.",
  examples: [
    { title: "Aktualizacja do DSpace 10", body: "Z DSpace 7, 8 lub 9, z danymi, plikami i kontami, razem z przeglądem instalacji przed zmianami." },
    { title: "Dodatki do działającego DSpace", body: "Asystent AI i deskryptory Biblioteki Narodowej w repozytorium na DSpace 10, które już działa, także postawionym przez kogoś innego." },
    { title: "Szybszy interfejs do działającego DSpace", body: "Lekki interfejs dspace-plain zamiast Angulara, na tych samych danych i adresach. Strony ładują się kilka razy szybciej." },
    { title: "Gotowe repozytorium", body: "Instalujemy, tłumaczymy, ubieramy w barwy uczelni i oddajemy z dokumentacją. Dalej prowadzi je Twój dział IT." },
    { title: "Repozytorium z rokiem wsparcia", body: "Instalacja i rok opieki technicznej. Aktualizacje bezpieczeństwa i kopie zapasowe są po naszej stronie." },
    { title: "Przeprowadzka ze starego systemu", body: "Do instalacji i opieki dochodzi przeniesienie rekordów, plików i kolekcji, z raportem i zachowaniem ograniczeń dostępu." },
    { title: "Repozytorium podłączone do wszystkiego", body: "Przykładowy zakres dla uczelni, która przenosi repozytorium i od razu chce mieć komplet integracji." },
    { title: "Komplet z audytem WCAG", body: "Wszystkie opcje z cennika oprócz szkoleń i opieka z codziennymi kopiami, monitoringiem i nowymi wersjami DSpace." },
  ],
  freeTitle: "Sam DSpace jest bezpłatny",
  freeText: "Jeśli dział IT ma czas i chęci, pobierz DSpace, postaw go na swoim serwerze i używaj bez opłat licencyjnych. Nasze narzędzia do DSpace też są bezpłatne:",
  largeTitle: "Kilka repozytoriów albo trudna migracja?",
  largeText: "Kilka instytucji, duże migracje danych albo integracje z systemami uczelni wyceniamy po rozmowie.",
  currency: "Waluta",
  book: "Umów rozmowę",
  close: "Zamknij",
  calcTitle: "Kalkulator usług",
  calcLead: "Wybierz punkt wyjścia: nowe repozytorium albo DSpace, który już działa. Dodajcie, co jest potrzebne, suma przeliczy się sama.",
  startTitle: "Punkt wyjścia",
  starts: {
    new: ["Nowe repozytorium", "instalujemy DSpace 10 na serwerze uczelni"],
    existing: ["Mam już działający DSpace", "dodatki i wsparcie techniczne dla repozytorium, które już działa, postawionego przez kogoś innego"],
  },
  baseTitle: "Instalacja podstawowa",
  baseNote: "Zawsze w zestawie, podstawa pozostałych pozycji.",
  basePoints: [
    "DSpace 10 na serwerze uczelni, instalacja przez Ansible",
    "Polska wersja językowa: interfejs, e-maile, formularze",
    "Szata graficzna uczelni: logo, kolory, strona główna",
    "Widżet ułatwień dostępu",
    "Struktura kolekcji, formularz zgłoszeniowy i ścieżka akceptacji",
    "Licencje, embargo, Creative Commons",
    "Handle, OAI-PMH, Google Scholar, mapa strony",
    "Statystyki wyświetleń i pobrań",
    "Serwer MCP: asystent AI czyta publiczne dane repozytorium",
    "Szybki interfejs dspace-plain renderowany na serwerze (albo standardowy Angular)",
    "HTTPS, poczta, automatyczne kopie zapasowe",
    "Dokumentacja administratora i instrukcja dla redaktorów",
  ],
  reviewTitle: "Przegląd instalacji",
  reviewNote: "Zawsze w zestawie przy działającym DSpace: poznajemy instalację, zanim cokolwiek zmienimy.",
  reviewPoints: [
    "Wersja DSpace, serwer i konfiguracja",
    "Kopia zapasowa przed zmianami",
    "Lista uwag: bezpieczeństwo, kopie, wydajność",
  ],
  migrationTitle: "Migracja danych",
  migrations: {
    none: ["Bez migracji", "puste repozytorium; migrację można zamówić później"],
    omeka: ["LoCloud Collections (Omeka)", "metadane, pliki, odtworzenie kolekcji"],
    dspace: ["Starsza wersja DSpace", "przeniesienie do nowej instalacji z innej instancji DSpace"],
    export: ["Inny system z eksportem danych", "np. dLibra, Omega-PSIR, Expertus"],
    hard: ["System bez eksportu", "albo dane do znacznego czyszczenia"],
    upgrade: ["Aktualizacja do DSpace 10", "aktualizacja obecnej instalacji z DSpace 7, 8 lub 9, z danymi, plikami i kontami, bez zmian wyglądu i konfiguracji; starsze wersje po obejrzeniu"],
  },
  upgradeTitle: "Aktualizacja DSpace",
  noUpgrade: ["Bez aktualizacji", "dodatki do obecnej wersji DSpace"],
  servicesTitle: "Usługi dodatkowe",
  options: {
    mcp: ["Asystent AI (serwer MCP)", "asystent AI, np. Claude albo ChatGPT, wyszukuje i cytuje publiczne dane repozytorium; subskrypcja usługi AI po stronie uczelni"],
    dbn: ["Deskryptory Biblioteki Narodowej", "pole na deskryptory DBN w formularzu, podpowiedzi ze słownika DBN (ok. 103 tys. haseł tematycznych, formy i chronologicznych), także bez polskich znaków; wymaga DSpace 10"],
    speed: ["Szybszy interfejs: dspace-plain", "lekki interfejs renderowany na serwerze, kilkukrotnie szybszy od Angulara, na tych samych danych i adresach, bez zmian w samym DSpace; pomiar szybkości przed i po (PageSpeed, Core Web Vitals); działa z DSpace 7 i nowszymi, sprawdzony na DSpace 10"],
    wcag: ["Dostępność cyfrowa: audyt i dostosowanie do WCAG 2.1 AA", "testy automatyczne i ręczne, usunięcie niezgodności w interfejsie, ponowny test, pomoc przy deklaracji dostępności; nie obejmuje publikowanych plików (np. PDF)"],
    m365: ["Logowanie kontem Microsoft 365", "Entra ID (OpenID Connect), konto zakłada się przy pierwszym logowaniu; uprawnienia z grup Microsoft 365 wyceniamy osobno"],
    orcid: ["ORCID", "pole autora podpowiada osoby z rejestru ORCID"],
    doi: ["DOI przez DataCite", "automatyczne nadawanie DOI z prefiksem uczelni; członkostwo w DataCite po stronie uczelni"],
    crossref: ["DOI przez Crossref", "automatyczne nadawanie DOI z prefiksem uczelni przez Crossref, np. dla wydawnictwa uczelnianego; członkostwo w Crossref po stronie uczelni; wymaga DSpace 10"],
    openaire: ["OpenAIRE", "OpenAIRE Guidelines 4, pole finansowania i grantu, walidacja, zgłoszenie do OpenAIRE, OpenDOAR i BASE"],
    stats: ["Statystyki z geolokalizacją i Google Analytics", "podział wyświetleń i pobrań na kraje i miasta, Google Analytics 4, baner zgody na cookies"],
    bpp: ["Integracja z BPP", "autorzy z ORCID i metadane z BPP, linki do pełnych tekstów w BPP; bez opłat w ramach umowy na opiekę nad BPP"],
  },
  free: "bez opłat",
  bppNote: "w ramach umowy na opiekę nad BPP",
  trainingTitle: "Szkolenie online",
  trainingText: "dla bibliotekarzy i administratorów, {x} za godzinę zegarową; szkolenie na miejscu wyceniamy osobno",
  trainingLine: "Szkolenie online, {n} godz.",
  hours: "godz.",
  fewer: "Mniej godzin szkolenia",
  more: "Więcej godzin szkolenia",
  careTitle: "Wsparcie techniczne i opieka nad repozytorium",
  care: {
    none: ["Bez opieki", "kopie i aktualizacje po stronie działu IT uczelni"],
    basic: ["Opieka podstawowa", "aktualizacje bezpieczeństwa, szyfrowane kopie raz w tygodniu, odtworzenie po awarii, reakcja do 5 dni roboczych; nowe wersje DSpace wyceniane osobno"],
    extended: ["Opieka rozszerzona", "aktualizacje bezpieczeństwa i nowe wersje DSpace, szyfrowane kopie codziennie, odtworzenie po awarii i monitoring, reakcja do 1 dnia roboczego, 4 godziny konsultacji lub szkoleń online rocznie"],
  },
  perYear: "{x} / rok",
  perMonth: "{x} / mies.",
  prepaid: "Płatność z góry za 12 miesięcy, rabat {n}%",
  prepaidLine: "z góry za rok",
  monthlyLine: "płatna co miesiąc",
  estimate: "Orientacyjna wycena",
  oneOff: "Jednorazowo",
  careYearly: "Opieka rocznie",
  total: "Razem w pierwszym roku",
  email: "Wyślij e-mailem",
  subject: "DSpace: prośba o ofertę",
  copy: "Kopiuj wycenę",
  pdf: "Zapisz jako PDF",
  printedOn: "Data wyliczenia",
  copied: "Skopiowano.",
  copyFailed: "Nie udało się skopiować. Wyślij wycenę e-mailem.",
  exitTitle: "Zabierz wyliczenie ze sobą",
  exitText: "Po zamknięciu strony wybór zniknie. Wyliczenie można wysłać e-mailem, także do siebie, albo skopiować.",
  individualTitle: "Kalkulator to punkt wyjścia",
  individualText: "Każde repozytorium jest inne. Obejrzymy próbkę danych, zapytamy o Wasze procedury i serwer, a potem przygotujemy ofertę dla Waszej instytucji: z zakresem, etapami i rozliczeniem dopasowanymi do potrzeb i budżetu.",
  discountsTitle: "Kiedy cena może być niższa",
  discountsHead: ["Warunek", "Rabat od", "Rabat"],
  discounts: [
    ["Umowa na opiekę na co najmniej 2 lata, bez płatności z góry", "opieka"],
    ["Płatność za opiekę z góry za 12 miesięcy", "opieka"],
    ["DSpace i BPP pod naszą opieką jednocześnie", "opieka nad DSpace"],
    ["Komplet integracji zamówiony z wdrożeniem: Microsoft 365, ORCID, DOI, OpenAIRE", "te integracje"],
    ["Kilka instytucji w jednej umowie", "instalacja i opieka, od drugiej instytucji"],
  ],
  orMore: "{n}% lub więcej",
  discountsNote: "Rabaty na opiekę nie łączą się, liczy się najwyższy. Rabat na komplet integracji można połączyć z jednym z nich. Rabaty dotyczą nowych umów i uzgodnionej wyceny, nie obejmują migracji, audytu WCAG ani szkoleń. Kalkulator uwzględnia tylko rabat za płatność z góry.",
  conditionsTitle: "Warto wiedzieć",
  conditions: [
    "Instalacja podstawowa: zwykle 4–6 tygodni od zamówienia, udostępnienia serwera i uzgodnienia struktury zbiorów. Migracja: 2–4 tygodnie od otrzymania kompletu danych.",
    "Po stronie uczelni: serwer z Linuksem (minimum 2 vCPU i 8 GB RAM, sugerowane 4 vCPU i 16 GB RAM, szczegóły na dspace.iplweb.pl/wymagania), domena, dostęp do danych z obecnego systemu.",
    "Opłaty dla innych firm ponosi uczelnia: prefiks Handle, członkostwo w DataCite lub Crossref, subskrypcja usługi AI, ewentualna licencja widżetu ułatwień dostępu.",
    "Standardowo: 3 miesiące gwarancji od odbioru, płatność 14 dni po odbiorze.",
    "Cenę migracji potwierdzamy po obejrzeniu próbki danych, np. 100 rekordów z plikami.",
    "Działający DSpace: potrzebny jest dostęp do serwera, tak jak przy wdrożeniu. Przed zmianami robimy kopię zapasową. Opieka nad DSpace postawionym przez kogoś innego jest o {n}% droższa, a pierwsza aktualizacja do DSpace 10 nie wchodzi w opiekę.",
  ],

  legalTitle: "Zastrzeżenia prawne: to nie jest oferta",
  legalShort: "To nie jest oferta. Wyliczenie jest orientacyjne i niewiążące (art. 66 § 1 i art. 71 Kodeksu cywilnego).",
  legal: [
    "Treści na tej stronie, w tym ceny, opisy usług i wyniki kalkulatora, są informacją handlową o charakterze wyłącznie informacyjnym. Nie stanowią oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego. Są zaproszeniem do zawarcia umowy w rozumieniu art. 71 Kodeksu cywilnego.",
    "Wynik kalkulatora to niewiążący szacunek, a nie wycena wiążąca ani przyrzeczenie zawarcia umowy. Zakres, cenę, terminy, gwarancję i warunki płatności określa wyłącznie indywidualna oferta lub umowa, po uzgodnieniu potrzeb.",
    "Użycie kalkulatora, skopiowanie wyliczenia, wysłanie go e-mailem lub umówienie rozmowy nie jest złożeniem zamówienia ani zawarciem umowy i do niczego nie zobowiązuje żadnej ze stron.",
    "Kwoty są orientacyjne, netto + VAT wg obowiązującej stawki (w okresie zwolnienia z VAT brutto = netto). Ceny i zakres usług mogą się zmienić bez uprzedzenia. Mimo staranności strona może zawierać błędy lub treści nieaktualne.",
    "Informacja jest skierowana do instytucji i przedsiębiorców, nie do konsumentów. Nazwy i znaki towarowe innych firm należą do ich właścicieli i służą tylko do opisu usług.",
    `Informacja handlowa pochodzi od: ${COMPANY}.`,
  ],
  rateNote: "Kwoty w {c} przeliczono orientacyjnie ze złotych po średnim kursie NBP z {d} (1 {c} = {r} PLN) i zaokrąglono. Walutę i kurs rozliczenia określa umowa.",
}

const en: Content = {
  h1: "What does DSpace cost?",
  lead: "Click an example and the calculator sets itself up. Or go straight to",
  leadLink: "the calculator",
  remote: "Installation, migration, maintenance and training are all done remotely, for institutions in any country. Server access (SSH or VPN) is all we need.",
  spoken: "I speak English and Polish, and a little German.",
  firstYear: "in the first year",
  examplesTitle: "Examples",
  needsDspace10: "requires DSpace 10",
  includes: "Included",
  consultTitle: "Online consultation",
  consultText: "Paid advice on, or a fix for, a specific problem with your DSpace, billed by the hour like training. A call about our offer and working together is free to book.",
  perHour: "{x} / hour",
  examples: [
    { title: "Upgrade to DSpace 10", body: "From DSpace 7, 8 or 9, with data, files and accounts, together with a review of the installation before any change." },
    { title: "Add-ons for a running DSpace", body: "AI assistant and National Library of Poland descriptors in a DSpace 10 repository that already runs, also one set up by someone else." },
    { title: "A faster interface for a running DSpace", body: "The light dspace-plain interface instead of Angular, on the same data and addresses. Pages load several times faster." },
    { title: "A ready repository", body: "We install, localise and brand it, and hand it over with documentation. Your IT team takes it from there." },
    { title: "Repository with a year of support", body: "Installation and a year of support. Security updates and backups are on us." },
    { title: "Moving from an old system", body: "On top of installation and support: records, files and collections moved over, with a report and access restrictions kept." },
    { title: "Repository connected to everything", body: "A sample scope for a university that is moving its repository and wants all the integrations at once." },
    { title: "The full set, with WCAG audit", body: "Every add-on except training, plus support with daily backups, monitoring and new DSpace versions." },
  ],
  freeTitle: "DSpace itself is free",
  freeText: "If your IT team has the time, download DSpace, run it on your server and use it with no licence fees. Our DSpace tools are free too:",
  largeTitle: "Several repositories or a difficult migration?",
  largeText: "Several institutions, large data migrations or integrations with university systems are quoted after a call.",
  currency: "Currency",
  book: "Book a call",
  close: "Close",
  calcTitle: "Service calculator",
  calcLead: "Choose a starting point: a new repository or a DSpace that is already running. Add what you need and the total updates automatically.",
  startTitle: "Starting point",
  starts: {
    new: ["New repository", "we install DSpace 10 on your server"],
    existing: ["I already run DSpace", "add-ons and support for a repository that is already running, set up by someone else"],
  },
  baseTitle: "Basic installation",
  baseNote: "Always included; everything else builds on it.",
  basePoints: [
    "DSpace 10 on your own server, installed with Ansible",
    "Language setup: interface, e-mails, forms",
    "Your branding: logo, colours, home page",
    "Accessibility widget",
    "Collection structure, submission form and review workflow",
    "Licences, embargo, Creative Commons",
    "Handle, OAI-PMH, Google Scholar, sitemap",
    "View and download statistics",
    "MCP server: an AI assistant reads the public repository data",
    "Fast dspace-plain interface rendered on the server (or the standard Angular one)",
    "HTTPS, e-mail, automatic backups",
    "Administrator documentation and editor guide",
  ],
  reviewTitle: "Installation review",
  reviewNote: "Always included for a running DSpace: we get to know the installation before we change anything.",
  reviewPoints: [
    "DSpace version, server and configuration",
    "Backup before any change",
    "List of findings: security, backups, performance",
  ],
  migrationTitle: "Data migration",
  migrations: {
    none: ["No migration", "empty repository; migration can be ordered later"],
    omeka: ["LoCloud Collections (Omeka)", "metadata, files, collections rebuilt"],
    dspace: ["Older DSpace version", "moved into a new installation from another DSpace instance"],
    export: ["Another system with data export", "e.g. dLibra, Omega-PSIR, Expertus"],
    hard: ["System without export", "or data that needs heavy cleaning"],
    upgrade: ["Upgrade to DSpace 10", "the current installation upgraded from DSpace 7, 8 or 9, with data, files and accounts, without changing its look or configuration; older versions after a look"],
  },
  upgradeTitle: "DSpace upgrade",
  noUpgrade: ["No upgrade", "add-ons for your current DSpace version"],
  servicesTitle: "Additional services",
  options: {
    mcp: ["AI assistant (MCP server)", "an AI assistant such as Claude or ChatGPT searches and quotes the public repository data; your institution pays for the AI subscription"],
    dbn: ["National Library of Poland descriptors", "a field for DBN subject descriptors in the submission form, suggestions from the DBN vocabulary (about 103,000 topical, form/genre and chronological terms), also typed without Polish characters; requires DSpace 10"],
    speed: ["Faster interface: dspace-plain", "a light interface rendered on the server, several times faster than Angular, on the same data and addresses, with no change to DSpace itself; page speed measured before and after (PageSpeed, Core Web Vitals); works with DSpace 7 and later, tested on DSpace 10"],
    wcag: ["Accessibility: audit and remediation to meet WCAG 2.1 AA", "automated and manual tests, interface fixes, retest, help with the accessibility statement; published files (e.g. PDF) not included"],
    m365: ["Microsoft 365 sign-in", "Entra ID (OpenID Connect), account created at first sign-in; permissions from Microsoft 365 groups quoted separately"],
    orcid: ["ORCID", "the author field suggests people from the ORCID registry"],
    doi: ["DOI via DataCite", "automatic DOI assignment using your institution's prefix; your institution is responsible for DataCite membership"],
    crossref: ["DOI via Crossref", "automatic DOI assignment using your institution's prefix through Crossref, e.g. for a university press; your institution is responsible for Crossref membership; requires DSpace 10"],
    openaire: ["OpenAIRE", "OpenAIRE Guidelines 4, funding and grant field, validation, registration with OpenAIRE, OpenDOAR and BASE"],
    stats: ["Geolocated statistics and Google Analytics", "views and downloads by country and city, Google Analytics 4, cookie consent banner"],
    bpp: ["BPP integration", "authors with ORCID and metadata from BPP (bibliography system), links to full texts in BPP; free with a BPP support contract"],
  },
  free: "free",
  bppNote: "with a BPP support contract",
  trainingTitle: "Online training",
  trainingText: "for librarians and administrators, {x} per hour; on-site training quoted separately",
  trainingLine: "Online training, {n} h",
  hours: "h",
  fewer: "Fewer training hours",
  more: "More training hours",
  careTitle: "Maintenance and support",
  care: {
    none: ["No support plan", "backups and updates handled by your IT team"],
    basic: ["Basic support plan", "security updates, weekly encrypted backups, disaster recovery, response within 5 working days; new DSpace versions quoted separately"],
    extended: ["Extended support plan", "security updates and new DSpace versions, daily encrypted backups, disaster recovery and monitoring, response within 1 working day, 4 hours of online consulting or training a year"],
  },
  perYear: "{x} / year",
  perMonth: "{x} / month",
  prepaid: "12 months paid in advance, {n}% discount",
  prepaidLine: "paid yearly in advance",
  monthlyLine: "paid monthly",
  estimate: "Indicative estimate",
  oneOff: "One-off",
  careYearly: "Support per year",
  total: "First-year total",
  email: "Send by e-mail",
  subject: "DSpace: request for a quotation",
  copy: "Copy estimate",
  pdf: "Save as PDF",
  printedOn: "Date of estimate",
  copied: "Copied.",
  copyFailed: "Copying failed. Please send the estimate by e-mail.",
  exitTitle: "Take your estimate with you",
  exitText: "Your selection will be lost when you close the page. You can e-mail the estimate, including to yourself, or copy it.",
  individualTitle: "The calculator is a starting point",
  individualText: "Every repository is different. We'll review a sample of your data, ask about your procedures and server, and then prepare a proposal for your institution. We'll tailor the scope of work, project stages and billing to your needs and budget.",
  discountsTitle: "When the price can be lower",
  discountsHead: ["Condition", "Applies to", "Discount"],
  discounts: [
    ["Support contract for at least 2 years, without advance payment", "support plan"],
    ["Support paid 12 months in advance", "support plan"],
    ["DSpace and BPP both covered by our support plans", "DSpace support plan"],
    ["Full set of integrations ordered with the installation: Microsoft 365, ORCID, DOI, OpenAIRE", "these integrations"],
    ["Several institutions in one contract", "installation and support plan, from the second institution"],
  ],
  orMore: "{n}% or more",
  discountsNote: "Support discounts cannot be combined; the highest one applies. The integration discount can be combined with one of them. Discounts apply to new contracts and the agreed quote, and exclude migration, the WCAG audit and training. The calculator includes only the advance payment discount.",
  conditionsTitle: "Good to know",
  conditions: [
    "Basic installation: usually 4–6 weeks from the order, server access and agreed collection structure. Migration: 2–4 weeks from receiving the complete data.",
    "On your side: a Linux server (minimum 2 vCPU and 8 GB RAM, suggested 4 vCPU and 16 GB RAM, details at dspace.iplweb.pl/en/wymagania), a domain, access to data in the current system.",
    "Third-party fees are paid by you: Handle prefix, DataCite or Crossref membership, AI subscription, accessibility widget licence if needed.",
    "Standard terms: 3-month warranty from acceptance, payment 14 days after acceptance.",
    "The migration price is confirmed after we see a data sample, e.g. 100 records with files.",
    "Running DSpace: we need server access, as for a new installation. We make a backup before any change. Support for a DSpace set up by someone else costs {n}% more, and the first upgrade to DSpace 10 is not part of support.",
  ],

  legalTitle: "Legal notice: this is not an offer",
  legalShort: "This is not an offer. The estimate is indicative and non-binding (Articles 66 § 1 and 71 of the Polish Civil Code).",
  legal: [
    "The content of this page, including prices, service descriptions and calculator results, is commercial information provided for information purposes only. It is not an offer within the meaning of Article 66 § 1 of the Polish Civil Code. It is an invitation to conclude a contract within the meaning of Article 71 of that Code.",
    "The calculator result is a non-binding estimate, not a binding quote or a promise to conclude a contract. Scope, price, dates, warranty and payment terms are set only in a tailored offer or contract after the parties agree on the requirements.",
    "Using the calculator, copying the result, sending it by e-mail or booking a call is not an order and does not conclude a contract or bind either party.",
    "Amounts are indicative and exclude VAT, which is added at the applicable rate. During periods of VAT exemption, gross and net amounts are the same. Prices and scope may change without notice. Despite due care, the page may contain errors or outdated content.",
    "This information is addressed to institutions and businesses, not to consumers. Third-party names and trademarks belong to their owners and are used only to describe the services.",
    `Commercial information provided by: ${COMPANY}.`,
  ],
  rateNote: "Amounts in {c} are converted from Polish zloty for guidance using the National Bank of Poland's average exchange rate for {d} (1 {c} = {r} PLN) and are then rounded. The contract sets the billing currency and rate.",
}

const de: Content = {
  h1: "Was kostet DSpace?",
  lead: "Klicken Sie auf ein Beispiel, und der Rechner stellt sich selbst ein. Oder gehen Sie direkt",
  leadLink: "zum Rechner",
  remote: "Installation, Migration, Betreuung und Schulungen erfolgen für Einrichtungen weltweit vollständig aus der Ferne. Ein Serverzugang (SSH oder VPN) genügt.",
  spoken: "Ich spreche Englisch und Polnisch, Deutsch nur wenig.",
  firstYear: "im ersten Jahr",
  examplesTitle: "Beispiele",
  needsDspace10: "erfordert DSpace 10",
  includes: "Enthalten",
  consultTitle: "Online-Beratung",
  consultText: "Kostenpflichtige Beratung zu einem konkreten Problem mit Ihrem DSpace oder dessen Lösung, nach Stunden abgerechnet wie eine Schulung. Ein Gespräch über das Angebot und die Zusammenarbeit ist kostenlos.",
  perHour: "{x} / Std.",
  examples: [
    { title: "Aktualisierung auf DSpace 10", body: "Von DSpace 7, 8 oder 9, mit Daten, Dateien und Konten, zusammen mit einer Prüfung der Installation vor jeder Änderung." },
    { title: "Erweiterungen für ein laufendes DSpace", body: "KI-Assistent und Deskriptoren der Polnischen Nationalbibliothek in einem laufenden Repositorium mit DSpace 10, auch wenn es jemand anders aufgesetzt hat." },
    { title: "Schnellere Oberfläche für ein laufendes DSpace", body: "Die leichte Oberfläche dspace-plain statt Angular, mit denselben Daten und Adressen. Seiten laden um ein Mehrfaches schneller." },
    { title: "Ein fertiges Repositorium", body: "Wir installieren, lokalisieren, gestalten und übergeben mit Dokumentation. Danach übernimmt Ihre IT." },
    { title: "Repositorium mit einem Jahr Betreuung", body: "Installation und ein Jahr Betreuung. Sicherheitsupdates und Backups übernehmen wir." },
    { title: "Umzug aus einem alten System", body: "Zu Installation und Betreuung kommt der Umzug von Datensätzen, Dateien und Sammlungen, mit Bericht und erhaltenen Zugriffsbeschränkungen." },
    { title: "Repositorium, mit allem verbunden", body: "Beispielumfang für eine Hochschule, die ihr Repositorium migriert und gleich alle Integrationen möchte." },
    { title: "Das Komplettpaket mit WCAG-Audit", body: "Alle Optionen außer Schulungen, dazu tägliche Backups, Monitoring und neue DSpace-Versionen." },
  ],
  freeTitle: "DSpace selbst ist kostenlos",
  freeText: "Hat Ihre IT Zeit, laden Sie DSpace herunter und betreiben Sie es ohne Lizenzgebühren auf Ihrem Server. Auch unsere Werkzeuge für DSpace sind kostenlos:",
  largeTitle: "Mehrere Repositorien oder eine schwierige Migration?",
  largeText: "Mehrere Einrichtungen, große Datenmigrationen oder Integrationen mit Hochschulsystemen kalkulieren wir nach einem Gespräch.",
  currency: "Währung",
  book: "Gespräch vereinbaren",
  close: "Schließen",
  calcTitle: "Leistungsrechner",
  calcLead: "Wählen Sie den Ausgangspunkt: ein neues Repositorium oder ein DSpace, das bereits läuft. Ergänzen Sie, was Sie brauchen, die Summe passt sich an.",
  startTitle: "Ausgangspunkt",
  starts: {
    new: ["Neues Repositorium", "wir installieren DSpace 10 auf Ihrem Server"],
    existing: ["Ich betreibe bereits DSpace", "Erweiterungen und Betreuung für ein laufendes Repositorium, das jemand anders aufgesetzt hat"],
  },
  baseTitle: "Basisinstallation",
  baseNote: "Immer enthalten, Grundlage aller weiteren Positionen.",
  basePoints: [
    "DSpace 10 auf Ihrem Server, Installation mit Ansible",
    "Einrichtung der Sprachversion: Oberfläche, E-Mails, Formulare",
    "Ihr Design: Logo, Farben, Startseite",
    "Widget für Barrierefreiheit",
    "Sammlungsstruktur, Einreichungsformular und Freigabeprozess",
    "Lizenzen, Embargo, Creative Commons",
    "Handle, OAI-PMH, Google Scholar, Sitemap",
    "Statistik der Aufrufe und Downloads",
    "MCP-Server: ein KI-Assistent liest die öffentlichen Daten",
    "Schnelle Oberfläche dspace-plain, auf dem Server gerendert (oder das Standard-Angular)",
    "HTTPS, E-Mail, automatische Backups",
    "Administratordokumentation und Anleitung für die Redaktion",
  ],
  reviewTitle: "Prüfung der Installation",
  reviewNote: "Bei einem laufenden DSpace immer dabei: Wir lernen die Installation kennen, bevor wir etwas ändern.",
  reviewPoints: [
    "DSpace-Version, Server und Konfiguration",
    "Datensicherung vor jeder Änderung",
    "Liste der Befunde: Sicherheit, Backups, Leistung",
  ],
  migrationTitle: "Datenmigration",
  migrations: {
    none: ["Keine Migration", "leeres Repositorium; Migration später möglich"],
    omeka: ["LoCloud Collections (Omeka)", "Metadaten, Dateien, Nachbau der Sammlungen"],
    dspace: ["Ältere DSpace-Version", "Umzug in eine neue Installation aus einer anderen DSpace-Instanz"],
    export: ["Anderes System mit Datenexport", "z. B. dLibra, Omega-PSIR, Expertus"],
    hard: ["System ohne Export", "oder Daten mit hohem Bereinigungsaufwand"],
    upgrade: ["Aktualisierung auf DSpace 10", "Aktualisierung der bestehenden Installation von DSpace 7, 8 oder 9, mit Daten, Dateien und Konten, ohne Änderung von Aussehen und Konfiguration; ältere Versionen nach Sichtung"],
  },
  upgradeTitle: "DSpace-Aktualisierung",
  noUpgrade: ["Ohne Aktualisierung", "Erweiterungen für Ihre aktuelle DSpace-Version"],
  servicesTitle: "Zusatzleistungen",
  options: {
    mcp: ["KI-Assistent (MCP-Server)", "ein KI-Assistent wie Claude oder ChatGPT durchsucht und zitiert die öffentlichen Daten des Repositoriums; das KI-Abonnement trägt Ihre Einrichtung"],
    dbn: ["Deskriptoren der Polnischen Nationalbibliothek", "ein Feld für DBN-Schlagwörter im Einreichungsformular, Vorschläge aus dem DBN-Vokabular (rund 103.000 Sach-, Form- und Zeitschlagwörter), auch ohne polnische Sonderzeichen; erfordert DSpace 10"],
    speed: ["Schnellere Oberfläche: dspace-plain", "eine leichte, auf dem Server gerenderte Oberfläche, um ein Mehrfaches schneller als Angular, mit denselben Daten und Adressen, ohne Änderungen an DSpace selbst; Messung der Ladezeiten vorher und nachher (PageSpeed, Core Web Vitals); läuft mit DSpace 7 und neuer, geprüft mit DSpace 10"],
    wcag: ["Barrierefreiheit: Audit und Anpassung an WCAG 2.1 AA", "automatische und manuelle Tests, Behebung von Barrieren in der Benutzeroberfläche, Nachtest, Hilfe bei der Erklärung zur Barrierefreiheit; ohne veröffentlichte Dateien (z. B. PDF)"],
    m365: ["Anmeldung mit Microsoft 365", "Entra ID (OpenID Connect), Konto entsteht bei der ersten Anmeldung; die Vergabe von Berechtigungen anhand von Microsoft-365-Gruppen wird separat angeboten und kalkuliert"],
    orcid: ["ORCID", "das Autorenfeld schlägt Personen aus dem ORCID-Register vor"],
    doi: ["DOI über DataCite", "automatische DOI-Vergabe mit dem Präfix Ihrer Hochschule; die DataCite-Mitgliedschaft obliegt Ihrer Hochschule"],
    crossref: ["DOI über Crossref", "automatische DOI-Vergabe mit dem Präfix Ihrer Hochschule über Crossref, z. B. für einen Hochschulverlag; die Crossref-Mitgliedschaft obliegt Ihrer Hochschule; erfordert DSpace 10"],
    openaire: ["OpenAIRE", "OpenAIRE Guidelines 4, Feld für Förder- und Projektangaben, Validierung, Anmeldung bei OpenAIRE, OpenDOAR und BASE"],
    stats: ["Statistik mit Geolokalisierung und Google Analytics", "Aufrufe und Downloads nach Land und Stadt, Google Analytics 4, Banner zur Cookie-Einwilligung"],
    bpp: ["BPP-Integration", "Autoren mit ORCID und Metadaten aus BPP (Bibliografiesystem), Volltextlinks in BPP; kostenlos mit BPP-Betreuungsvertrag"],
  },
  free: "kostenlos",
  bppNote: "mit BPP-Betreuungsvertrag",
  trainingTitle: "Online-Schulung",
  trainingText: "für Bibliotheksmitarbeitende und Administratoren, {x} pro Stunde; Schulung vor Ort wird separat kalkuliert",
  trainingLine: "Online-Schulung, {n} Std.",
  hours: "Std.",
  fewer: "Weniger Schulungsstunden",
  more: "Mehr Schulungsstunden",
  careTitle: "Betreuung des Repositoriums",
  care: {
    none: ["Keine Betreuung", "Backups und Updates durch Ihre IT"],
    basic: ["Basisbetreuung", "Sicherheitsupdates, wöchentliche verschlüsselte Backups, Wiederherstellung, Reaktion innerhalb von 5 Werktagen; neue DSpace-Versionen werden separat kalkuliert"],
    extended: ["Erweiterte Betreuung", "Sicherheitsupdates und neue DSpace-Versionen, tägliche verschlüsselte Backups, Wiederherstellung und Monitoring, Reaktion innerhalb eines Werktags, 4 Stunden Beratung oder Schulung pro Jahr, jeweils online"],
  },
  perYear: "{x} / Jahr",
  perMonth: "{x} / Monat",
  prepaid: "12 Monate im Voraus, {n} % Rabatt",
  prepaidLine: "jährlich im Voraus",
  monthlyLine: "monatliche Zahlung",
  estimate: "Unverbindliche Schätzung",
  oneOff: "Einmalig",
  careYearly: "Betreuung pro Jahr",
  total: "Summe im ersten Jahr",
  email: "Per E-Mail senden",
  subject: "DSpace: Bitte um ein Angebot",
  copy: "Schätzung kopieren",
  pdf: "Als PDF speichern",
  printedOn: "Datum der Schätzung",
  copied: "Kopiert.",
  copyFailed: "Kopieren fehlgeschlagen. Bitte per E-Mail senden.",
  exitTitle: "Nehmen Sie Ihre Schätzung mit",
  exitText: "Wenn Sie die Seite schließen, geht Ihre Auswahl verloren. Sie können die Schätzung per E-Mail versenden, auch an sich selbst, oder sie kopieren.",
  individualTitle: "Der Rechner ist ein Ausgangspunkt",
  individualText: "Jedes Repositorium ist anders. Wir sehen uns einen Auszug aus Ihren Daten an und fragen nach Ihren Abläufen und Ihrem Server. Anschließend erstellen wir ein Angebot für Ihre Einrichtung, bei dem Leistungsumfang, Projektphasen und Abrechnung auf Ihren Bedarf und Ihr Budget abgestimmt sind.",
  discountsTitle: "Wann der Preis niedriger sein kann",
  discountsHead: ["Bedingung", "Gilt für", "Rabatt"],
  discounts: [
    ["Betreuungsvertrag über mindestens 2 Jahre, ohne Vorauszahlung", "Betreuung"],
    ["Betreuung 12 Monate im Voraus bezahlt", "Betreuung"],
    ["DSpace und BPP gemeinsam in unserer Betreuung", "DSpace-Betreuung"],
    ["Alle Integrationen zusammen mit der Installation: Microsoft 365, ORCID, DOI, OpenAIRE", "diese Integrationen"],
    ["Mehrere Einrichtungen in einem Vertrag", "Installation und Betreuung, ab der zweiten Einrichtung"],
  ],
  orMore: "{n} % oder mehr",
  discountsNote: "Rabatte auf die Betreuung sind nicht kombinierbar, es gilt der höchste. Der Integrationsrabatt ist mit einem davon kombinierbar. Rabatte gelten für neue Verträge und den vereinbarten Preis, nicht für Migration, WCAG-Audit und Schulungen. Der Rechner berücksichtigt nur den Rabatt für Vorauszahlung.",
  conditionsTitle: "Gut zu wissen",
  conditions: [
    "Basisinstallation: meist 4–6 Wochen nach Eingang der Bestellung, Bereitstellung des Serverzugangs und Abstimmung der Sammlungsstruktur. Migration: 2–4 Wochen nach Erhalt aller Daten.",
    "Auf Ihrer Seite: Linux-Server (mindestens 2 vCPU und 8 GB RAM, empfohlen 4 vCPU und 16 GB RAM, Details unter dspace.iplweb.pl/de/wymagania), Domain, Zugang zu den bisherigen Daten.",
    "Gebühren Dritter tragen Sie: Handle-Präfix, DataCite- oder Crossref-Mitgliedschaft, KI-Abonnement, ggf. Lizenz des Widgets.",
    "Standard: 3 Monate Garantie ab Abnahme, Zahlung 14 Tage nach Abnahme.",
    "Den Migrationspreis bestätigen wir anhand einer Datenprobe, z. B. 100 Datensätze mit Dateien.",
    "Laufendes DSpace: Wir brauchen Serverzugang wie bei einer Neuinstallation. Vor jeder Änderung erstellen wir eine Datensicherung. Die Betreuung eines DSpace, das jemand anders aufgesetzt hat, kostet {n}% mehr, und die erste Aktualisierung auf DSpace 10 gehört nicht zur Betreuung.",
  ],

  legalTitle: "Rechtlicher Hinweis: Dies ist kein Angebot",
  legalShort: "Dies ist kein Angebot. Die Schätzung ist unverbindlich (Art. 66 § 1 und Art. 71 des polnischen Zivilgesetzbuchs).",
  legal: [
    "Die Inhalte dieser Seite, einschließlich Preisen, Leistungsbeschreibungen und Rechenergebnissen, sind kommerzielle Informationen, die ausschließlich der Information dienen. Sie sind kein Angebot im Sinne von Art. 66 § 1 des polnischen Zivilgesetzbuchs, sondern eine unverbindliche Aufforderung zum Vertragsschluss im Sinne von Art. 71.",
    "Das Rechenergebnis ist eine unverbindliche Schätzung, kein verbindlicher Kostenvoranschlag und keine Zusage eines Vertragsschlusses. Umfang, Preis, Termine, Garantie und Zahlungsbedingungen werden erst nach Abstimmung des Bedarfs in einem individuellen Angebot oder Vertrag festgelegt.",
    "Die Nutzung des Rechners, das Kopieren oder Versenden des Ergebnisses oder eine Terminbuchung ist keine Bestellung, führt zu keinem Vertragsschluss und bindet keine der Parteien.",
    "Die Beträge sind unverbindliche Nettorichtwerte zuzüglich Umsatzsteuer zum geltenden Satz. Während einer Umsatzsteuerbefreiung entspricht der Bruttobetrag dem Nettobetrag. Preise und Umfang können sich ohne Ankündigung ändern. Trotz Sorgfalt sind Fehler oder veraltete Inhalte möglich.",
    "Die Information richtet sich an Institutionen und Unternehmen, nicht an Verbraucher. Namen und Marken Dritter gehören ihren Inhabern und dienen nur der Beschreibung.",
    `Kommerzielle Information von: ${COMPANY}.`,
  ],
  rateNote: "Beträge in {c} sind gerundete Richtwerte, umgerechnet aus Złoty zum Mittelkurs der Polnischen Nationalbank vom {d} (1 {c} = {r} PLN). Währung und Kurs der Abrechnung regelt der Vertrag.",
}

const fr: Content = {
  h1: "Combien coûte DSpace ?",
  lead: "Cliquez sur un exemple et le calculateur se règle tout seul. Ou passez directement",
  leadLink: "au calculateur",
  remote: "Installation, migration, maintenance et formation se font entièrement à distance, pour des institutions de tous pays. Un accès au serveur (SSH ou VPN) suffit.",
  spoken: "Je parle anglais et polonais, et un peu allemand.",
  firstYear: "la première année",
  examplesTitle: "Exemples",
  needsDspace10: "nécessite DSpace 10",
  includes: "Inclus",
  consultTitle: "Consultation en ligne",
  consultText: "Conseil payant ou résolution d'un problème précis de votre DSpace, facturé à l'heure comme la formation. Un échange sur l'offre et la collaboration se réserve gratuitement.",
  perHour: "{x} / heure",
  examples: [
    { title: "Mise à niveau vers DSpace 10", body: "Depuis DSpace 7, 8 ou 9, avec les données, les fichiers et les comptes, ainsi qu'une revue de l'installation avant toute modification." },
    { title: "Modules pour un DSpace en service", body: "Assistant IA et descripteurs de la Bibliothèque nationale de Pologne dans un dépôt DSpace 10 déjà en service, même installé par quelqu'un d'autre." },
    { title: "Une interface plus rapide pour un DSpace en service", body: "L'interface légère dspace-plain à la place d'Angular, sur les mêmes données et adresses. Les pages se chargent plusieurs fois plus vite." },
    { title: "Un dépôt prêt à l'emploi", body: "Nous installons, traduisons, habillons et livrons avec la documentation. Votre service informatique prend la suite." },
    { title: "Dépôt avec un an de maintenance", body: "Installation et un an de maintenance. Mises à jour de sécurité et sauvegardes par nos soins." },
    { title: "Quitter un ancien système", body: "En plus : transfert des notices, fichiers et collections, avec rapport et restrictions d'accès conservées." },
    { title: "Un dépôt connecté à tout", body: "Exemple pour une université qui migre et veut toutes les intégrations d'emblée." },
    { title: "L'ensemble, avec audit WCAG", body: "Toutes les options sauf la formation, avec sauvegardes quotidiennes, supervision et nouvelles versions de DSpace." },
  ],
  freeTitle: "DSpace lui-même est gratuit",
  freeText: "Si votre service informatique a le temps, installez DSpace sur votre serveur, sans frais de licence. Nos outils pour DSpace sont aussi gratuits :",
  largeTitle: "Plusieurs dépôts ou une migration difficile ?",
  largeText: "Plusieurs institutions, de grosses migrations de données ou des intégrations aux systèmes universitaires sont chiffrées après un échange.",
  currency: "Devise",
  book: "Planifier un appel",
  close: "Fermer",
  calcTitle: "Calculateur de services",
  calcLead: "Choisissez le point de départ : un nouveau dépôt ou un DSpace déjà en service. Ajoutez ce dont vous avez besoin, le total se met à jour.",
  startTitle: "Point de départ",
  starts: {
    new: ["Nouveau dépôt", "nous installons DSpace 10 sur votre serveur"],
    existing: ["J'ai déjà un DSpace en service", "modules et maintenance pour un dépôt qui fonctionne déjà, installé par quelqu'un d'autre"],
  },
  baseTitle: "Installation de base",
  baseNote: "Toujours incluse, base de tout le reste.",
  basePoints: [
    "DSpace 10 sur votre serveur, installé avec Ansible",
    "Version linguistique : interface, e-mails, formulaires",
    "Votre identité visuelle : logo, couleurs, page d'accueil",
    "Widget d'accessibilité",
    "Collections, formulaire de dépôt et circuit de validation",
    "Licences, embargo, Creative Commons",
    "Handle, OAI-PMH, Google Scholar, plan du site",
    "Statistiques de vues et de téléchargements",
    "Serveur MCP : un assistant IA lit les données publiques",
    "Interface rapide dspace-plain rendue sur le serveur (ou l'Angular standard)",
    "HTTPS, e-mail, sauvegardes automatiques",
    "Documentation administrateur et guide à l'usage des équipes éditoriales",
  ],
  reviewTitle: "Revue de l'installation",
  reviewNote: "Toujours inclus pour un DSpace en service : nous découvrons l'installation avant de modifier quoi que ce soit.",
  reviewPoints: [
    "Version de DSpace, serveur et configuration",
    "Sauvegarde avant toute modification",
    "Liste des constats : sécurité, sauvegardes, performances",
  ],
  migrationTitle: "Migration des données",
  migrations: {
    none: ["Sans migration", "dépôt vide ; migration possible plus tard"],
    omeka: ["LoCloud Collections (Omeka)", "métadonnées, fichiers, collections recréées"],
    dspace: ["Ancienne version de DSpace", "transfert vers une nouvelle installation depuis une autre instance DSpace"],
    export: ["Autre système avec export", "p. ex. dLibra, Omega-PSIR, Expertus"],
    hard: ["Système sans export", "ou données à nettoyer en profondeur"],
    upgrade: ["Mise à niveau vers DSpace 10", "mise à niveau de l'installation actuelle depuis DSpace 7, 8 ou 9, avec les données, les fichiers et les comptes, sans changer l'apparence ni la configuration ; versions plus anciennes après examen"],
  },
  upgradeTitle: "Mise à niveau de DSpace",
  noUpgrade: ["Sans mise à niveau", "modules pour votre version actuelle de DSpace"],
  servicesTitle: "Services complémentaires",
  options: {
    mcp: ["Assistant IA (serveur MCP)", "un assistant IA comme Claude ou ChatGPT recherche et cite les données publiques du dépôt ; l'abonnement IA est à la charge de votre établissement"],
    dbn: ["Descripteurs de la Bibliothèque nationale de Pologne", "un champ pour les descripteurs DBN dans le formulaire de dépôt, suggestions issues du vocabulaire DBN (environ 103 000 descripteurs thématiques, de forme et chronologiques), même sans caractères polonais ; nécessite DSpace 10"],
    speed: ["Interface plus rapide : dspace-plain", "une interface légère rendue sur le serveur, plusieurs fois plus rapide qu'Angular, sur les mêmes données et adresses, sans modifier DSpace lui-même ; mesure de la vitesse des pages avant et après (PageSpeed, Core Web Vitals) ; fonctionne avec DSpace 7 et plus récent, testé sur DSpace 10"],
    wcag: ["Accessibilité : audit et mise en conformité avec les WCAG 2.1, niveau AA", "tests automatiques et manuels, corrections de l'interface, nouveau test, aide à la déclaration d'accessibilité ; hors fichiers publiés (p. ex. PDF)"],
    m365: ["Connexion Microsoft 365", "Entra ID (OpenID Connect), compte créé à la première connexion ; droits issus des groupes Microsoft 365 sur devis"],
    orcid: ["ORCID", "le champ auteur propose des personnes du registre ORCID"],
    doi: ["DOI via DataCite", "DOI automatiques avec votre préfixe ; adhésion DataCite à votre charge"],
    crossref: ["DOI via Crossref", "DOI automatiques avec votre préfixe via Crossref, p. ex. pour des presses universitaires ; adhésion Crossref à votre charge ; nécessite DSpace 10"],
    openaire: ["OpenAIRE", "OpenAIRE Guidelines 4, champ de financement et de référence de la subvention, validation, inscription à OpenAIRE, OpenDOAR et BASE"],
    stats: ["Statistiques géolocalisées et Google Analytics", "vues et téléchargements par pays et ville, Google Analytics 4, bandeau de consentement aux cookies"],
    bpp: ["Intégration BPP", "auteurs avec ORCID et métadonnées de BPP (système bibliographique), liens vers les textes intégraux dans BPP ; sans frais dans le cadre d'un contrat de maintenance de BPP"],
  },
  free: "gratuit",
  bppNote: "dans le cadre d'un contrat de maintenance de BPP",
  trainingTitle: "Formation en ligne",
  trainingText: "pour bibliothécaires et administrateurs, {x} par heure ; formation sur place sur devis",
  trainingLine: "Formation en ligne, {n} h",
  hours: "h",
  fewer: "Moins d'heures de formation",
  more: "Plus d'heures de formation",
  careTitle: "Maintenance du dépôt",
  care: {
    none: ["Sans maintenance", "sauvegardes et mises à jour par votre service informatique"],
    basic: ["Maintenance de base", "mises à jour de sécurité, sauvegardes chiffrées hebdomadaires, restauration après incident, réponse sous 5 jours ouvrés ; installation des nouvelles versions de DSpace sur devis séparé"],
    extended: ["Maintenance étendue", "mises à jour de sécurité et nouvelles versions de DSpace, sauvegardes chiffrées quotidiennes, restauration après incident et supervision, réponse sous 1 jour ouvré, 4 heures par an de conseil ou de formation, en ligne dans les deux cas"],
  },
  perYear: "{x} / an",
  perMonth: "{x} / mois",
  prepaid: "12 mois payés d'avance, remise de {n} %",
  prepaidLine: "payée d'avance pour un an",
  monthlyLine: "paiement mensuel",
  estimate: "Estimation indicative",
  oneOff: "Paiement unique",
  careYearly: "Maintenance par an",
  total: "Total la première année",
  email: "Envoyer par e-mail",
  subject: "DSpace : demande d'offre",
  copy: "Copier l'estimation",
  pdf: "Enregistrer en PDF",
  printedOn: "Date de l'estimation",
  copied: "Copié.",
  copyFailed: "Échec de la copie. Envoyez l'estimation par e-mail.",
  exitTitle: "Conservez votre estimation",
  exitText: "Votre sélection sera perdue à la fermeture de la page. Vous pouvez envoyer l'estimation par e-mail, y compris à votre propre adresse, ou la copier.",
  individualTitle: "Le calculateur est un point de départ",
  individualText: "Chaque dépôt est différent. Nous examinerons un échantillon de vos données et vous poserons quelques questions sur vos procédures et votre serveur. Nous préparerons ensuite une offre pour votre établissement, avec un périmètre, des étapes et des modalités de facturation adaptés à vos besoins et à votre budget.",
  discountsTitle: "Quand le prix peut être plus bas",
  discountsHead: ["Condition", "S'applique à", "Remise"],
  discounts: [
    ["Contrat de maintenance d'au moins 2 ans, sans paiement d'avance", "maintenance"],
    ["Maintenance payée 12 mois d'avance", "maintenance"],
    ["DSpace et BPP tous deux maintenus par nos soins", "maintenance DSpace"],
    ["Toutes les intégrations commandées avec l'installation : Microsoft 365, ORCID, DOI, OpenAIRE", "ces intégrations"],
    ["Plusieurs institutions dans un même contrat", "installation et maintenance, dès la deuxième institution"],
  ],
  orMore: "{n} % ou plus",
  discountsNote: "Les remises sur la maintenance ne se cumulent pas ; la plus élevée s'applique. La remise sur les intégrations peut être cumulée avec l'une d'elles. Les remises valent pour les nouveaux contrats et le prix convenu, hors migration, audit WCAG et formation. Le calculateur ne tient compte que de la remise pour paiement d'avance.",
  conditionsTitle: "Bon à savoir",
  conditions: ["Installation de base : en général 4 à 6 semaines après la commande, l'accès au serveur et l'accord sur la structure des collections. Migration : 2 à 4 semaines après réception de toutes les données.", "De votre côté : un serveur Linux (minimum 2 vCPU et 8 Go de RAM, conseillé 4 vCPU et 16 Go, détails sur dspace.iplweb.pl/fr/wymagania), un domaine, l'accès aux données actuelles.", "Les frais de tiers sont à votre charge : préfixe Handle, adhésion DataCite ou Crossref, abonnement IA, licence éventuelle du widget.", "En standard : garantie de 3 mois dès la réception, paiement à 14 jours à compter de la réception.", "Le prix de la migration est confirmé sur un échantillon, p. ex. 100 notices avec fichiers.", "DSpace en service : il nous faut un accès au serveur, comme pour une installation. Nous faisons une sauvegarde avant toute modification. La maintenance d'un DSpace installé par quelqu'un d'autre coûte {n} % de plus, et la première mise à niveau vers DSpace 10 n'est pas comprise dans la maintenance."],

  legalTitle: "Mentions légales : ceci n'est pas une offre",
  legalShort: "Ceci n'est pas une offre. L'estimation est indicative et sans engagement (art. 66 § 1 et art. 71 du Code civil polonais).",
  legal: ["Le contenu de cette page, y compris les prix, descriptions et résultats du calculateur, est une information commerciale à titre purement informatif. Il ne constitue pas une offre au sens de l'art. 66 § 1 du Code civil polonais, mais une invitation à conclure un contrat au sens de l'art. 71.", "Le résultat est une estimation non contraignante, ni un devis ferme ni une promesse de contrat. Seule une offre individuelle ou un contrat fixe le périmètre, le prix, les délais, la garantie et les modalités de paiement, une fois les besoins convenus.", "Utiliser le calculateur, copier ou envoyer le résultat ou réserver un appel ne constitue pas une commande, ne forme pas de contrat et n'engage aucune partie.", "Les montants sont indicatifs et hors TVA. La TVA s'ajoute au taux applicable. En période d'exonération de TVA, le montant TTC est égal au montant HT. Prix et périmètre peuvent changer sans préavis. Malgré nos soins, des erreurs ou contenus périmés sont possibles.", "Cette information s'adresse aux institutions et aux entreprises, non aux consommateurs. Les noms et marques de tiers appartiennent à leurs titulaires et servent seulement à décrire les services.", `Information commerciale fournie par : ${COMPANY}.`],
  rateNote: "Les montants indicatifs en {c} sont obtenus en convertissant les montants en zlotys au cours moyen de la Banque nationale de Pologne du {d} (1 {c} = {r} PLN), puis en les arrondissant. Le contrat fixe la devise et le cours.",
}

const uk: Content = {
  h1: "Скільки коштує DSpace?",
  lead: "Натисніть на приклад, і калькулятор налаштується сам. Або перейдіть одразу",
  leadLink: "до калькулятора",
  remote: "Встановлення, міграцію, супровід і навчання виконуємо дистанційно, для установ із будь-якої країни. Достатньо доступу до сервера (SSH або VPN).",
  spoken: "Я розмовляю англійською та польською, а німецькою лише трохи.",
  firstYear: "у перший рік",
  examplesTitle: "Приклади",
  needsDspace10: "потрібен DSpace 10",
  includes: "У комплекті",
  consultTitle: "Онлайн-консультація",
  consultText: "Платна порада або розв'язання конкретної проблеми з вашим DSpace, оплата погодинна, як за навчання. Розмову про пропозицію та співпрацю можна призначити безкоштовно.",
  perHour: "{x} / год.",
  examples: [
    { title: "Оновлення до DSpace 10", body: "З DSpace 7, 8 або 9, з даними, файлами й обліковими записами, разом із перевіркою встановлення перед змінами." },
    { title: "Доповнення до робочого DSpace", body: "AI-асистент і дескриптори Національної бібліотеки Польщі в робочому репозитарії на DSpace 10, навіть якщо його встановив хтось інший." },
    { title: "Швидший інтерфейс для робочого DSpace", body: "Легкий інтерфейс dspace-plain замість Angular, на тих самих даних і адресах. Сторінки завантажуються в кілька разів швидше." },
    { title: "Готовий репозитарій", body: "Встановимо, локалізуємо, оформимо й передамо з документацією. Далі працює ваш ІТ-відділ." },
    { title: "Репозитарій із роком супроводу", body: "Встановлення та рік супроводу. Оновлення безпеки й копії за нами." },
    { title: "Переїзд зі старої системи", body: "Додатково перенесення записів, файлів і колекцій, зі звітом і збереженням обмежень доступу." },
    { title: "Репозитарій, підключений до всього", body: "Приклад для університету, який переносить свій репозитарій і одразу хоче всі інтеграції." },
    { title: "Повний комплект з аудитом WCAG", body: "Усі опції, крім навчання, щоденні копії, моніторинг і нові версії DSpace." },
  ],
  freeTitle: "Сам DSpace безкоштовний",
  freeText: "Якщо ваш ІТ-відділ має час, встановіть DSpace на своєму сервері без ліцензійних платежів. Наші інструменти для DSpace теж безкоштовні:",
  largeTitle: "Кілька репозитаріїв або складна міграція?",
  largeText: "Кілька установ, великі міграції даних або інтеграції із системами університету оцінюємо після розмови.",
  currency: "Валюта",
  book: "Домовитися про розмову",
  close: "Закрити",
  calcTitle: "Калькулятор послуг",
  calcLead: "Оберіть вихідну точку: новий репозитарій або DSpace, який уже працює. Додайте те, що вам потрібно, і сума перерахується.",
  startTitle: "Вихідна точка",
  starts: {
    new: ["Новий репозитарій", "встановлюємо DSpace 10 на вашому сервері"],
    existing: ["У мене вже працює DSpace", "доповнення й супровід для репозитарію, який уже працює і який встановив хтось інший"],
  },
  baseTitle: "Базове встановлення",
  baseNote: "Завжди входить, основа решти позицій.",
  basePoints: [
    "DSpace 10 на вашому сервері, встановлення через Ansible",
    "Мовна версія: інтерфейс, листи, форми",
    "Ваш стиль: логотип, кольори, головна сторінка",
    "Віджет доступності",
    "Структура колекцій, форма подання матеріалів і процедура затвердження",
    "Ліцензії, ембарго, Creative Commons",
    "Handle, OAI-PMH, Google Scholar, мапа сайту",
    "Статистика переглядів і завантажень",
    "Сервер MCP: асистент ШІ читає публічні дані",
    "Швидкий інтерфейс dspace-plain, що рендериться на сервері (або стандартний Angular)",
    "HTTPS, пошта, автоматичні резервні копії",
    "Документація адміністратора й інструкція для редакторів",
  ],
  reviewTitle: "Перевірка встановлення",
  reviewNote: "Для робочого DSpace завжди входить: ми знайомимося з установкою, перш ніж щось змінювати.",
  reviewPoints: [
    "Версія DSpace, сервер і конфігурація",
    "Резервна копія перед змінами",
    "Перелік зауважень: безпека, резервні копії, продуктивність",
  ],
  migrationTitle: "Міграція даних",
  migrations: {
    none: ["Без міграції", "порожній репозитарій; міграцію можна замовити пізніше"],
    omeka: ["LoCloud Collections (Omeka)", "метадані, файли, відтворення колекцій"],
    dspace: ["Старіша версія DSpace", "перенесення в нову установку з іншого екземпляра DSpace"],
    export: ["Інша система з експортом", "напр. dLibra, Omega-PSIR, Expertus"],
    hard: ["Система без експорту", "або дані, що потребують значного очищення"],
    upgrade: ["Оновлення до DSpace 10", "оновлення наявної установки з DSpace 7, 8 або 9, з даними, файлами й обліковими записами, без зміни вигляду й конфігурації; старіші версії після огляду"],
  },
  upgradeTitle: "Оновлення DSpace",
  noUpgrade: ["Без оновлення", "доповнення до вашої поточної версії DSpace"],
  servicesTitle: "Додаткові послуги",
  options: {
    mcp: ["AI-асистент (сервер MCP)", "AI-асистент, наприклад Claude або ChatGPT, шукає та цитує публічні дані репозитарію; передплату AI-сервісу оплачує ваша установа"],
    dbn: ["Дескриптори Національної бібліотеки Польщі", "поле для дескрипторів DBN у формі подання, підказки зі словника DBN (близько 103 тис. тематичних, формальних і хронологічних термінів), також без польських літер; потрібен DSpace 10"],
    speed: ["Швидший інтерфейс: dspace-plain", "легкий інтерфейс, що рендериться на сервері, у кілька разів швидший за Angular, на тих самих даних і адресах, без змін у самому DSpace; вимірювання швидкості сторінок до і після (PageSpeed, Core Web Vitals); працює з DSpace 7 і новішими, перевірено на DSpace 10"],
    wcag: ["Доступність: аудит і приведення у відповідність до WCAG 2.1, рівень AA", "автоматичні та ручні тести, виправлення інтерфейсу, повторний тест, допомога з декларацією доступності; без опублікованих файлів (напр. PDF)"],
    m365: ["Вхід через Microsoft 365", "Entra ID (OpenID Connect), обліковий запис створюється під час першого входу; права з груп Microsoft 365 оцінюємо окремо"],
    orcid: ["ORCID", "поле автора пропонує осіб із реєстру ORCID"],
    doi: ["DOI через DataCite", "автоматичні DOI з вашим префіксом; членство в DataCite з вашого боку"],
    crossref: ["DOI через Crossref", "автоматичні DOI з вашим префіксом через Crossref, напр. для університетського видавництва; членство в Crossref з вашого боку; потрібен DSpace 10"],
    openaire: ["OpenAIRE", "OpenAIRE Guidelines 4, поле для відомостей про фінансування та грант, валідація, реєстрація в OpenAIRE, OpenDOAR і BASE"],
    stats: ["Статистика з геолокацією та Google Analytics", "перегляди й завантаження за країнами та містами, Google Analytics 4, банер для отримання згоди на використання файлів cookie"],
    bpp: ["Інтеграція з BPP", "автори з ORCID і метадані з BPP (бібліографічна система), посилання на повні тексти в BPP; безкоштовно за договором на супровід BPP"],
  },
  free: "безкоштовно",
  bppNote: "за договором на супровід BPP",
  trainingTitle: "Онлайн-навчання",
  trainingText: "для бібліотекарів і адміністраторів, {x} за годину; навчання на місці оцінюємо окремо",
  trainingLine: "Онлайн-навчання, {n} год.",
  hours: "год.",
  fewer: "Менше годин навчання",
  more: "Більше годин навчання",
  careTitle: "Супровід репозитарію",
  care: {
    none: ["Без супроводу", "копії та оновлення виконує ваш ІТ-відділ"],
    basic: ["Базовий супровід", "оновлення безпеки, щотижневі зашифровані копії, відновлення після збою, реакція до 5 робочих днів; встановлення нових версій DSpace оцінюємо окремо"],
    extended: ["Розширений супровід", "оновлення безпеки та нові версії DSpace, щоденні зашифровані копії, відновлення й моніторинг, реакція до 1 робочого дня, 4 години консультацій або навчання на рік, в обох випадках онлайн"],
  },
  perYear: "{x} / рік",
  perMonth: "{x} / міс.",
  prepaid: "Передоплата за 12 місяців, знижка {n} %",
  prepaidLine: "передоплата за рік",
  monthlyLine: "щомісячна оплата",
  estimate: "Орієнтовний розрахунок",
  oneOff: "Одноразово",
  careYearly: "Супровід на рік",
  total: "Разом у перший рік",
  email: "Надіслати електронною поштою",
  subject: "DSpace: запит на пропозицію",
  copy: "Копіювати розрахунок",
  pdf: "Зберегти як PDF",
  printedOn: "Дата розрахунку",
  copied: "Скопійовано.",
  copyFailed: "Не вдалося скопіювати. Надішліть розрахунок електронною поштою.",
  exitTitle: "Візьміть розрахунок із собою",
  exitText: "Після закриття сторінки ваш вибір зникне. Ви можете надіслати розрахунок електронною поштою, зокрема на власну адресу, або скопіювати його.",
  individualTitle: "Калькулятор — це відправна точка",
  individualText: "Кожен репозитарій має свої особливості. Ми переглянемо зразок ваших даних і запитаємо про ваші робочі процедури та сервер. Потім підготуємо комерційну пропозицію для вашої установи й узгодимо обсяг робіт, етапи проєкту та порядок оплати з урахуванням ваших потреб і бюджету.",
  discountsTitle: "Коли ціна може бути нижчою",
  discountsHead: ["Умова", "Діє на", "Знижка"],
  discounts: [
    ["Договір на супровід щонайменше на 2 роки, без передоплати", "супровід"],
    ["Передоплата супроводу за 12 місяців", "супровід"],
    ["DSpace і BPP одночасно на нашому супроводі", "супровід DSpace"],
    ["Усі інтеграції, замовлені разом зі встановленням: Microsoft 365, ORCID, DOI, OpenAIRE", "ці інтеграції"],
    ["Кілька установ в одному договорі", "встановлення та супровід, від другої установи"],
  ],
  orMore: "{n} % або більше",
  discountsNote: "Знижки на супровід не підсумовуються, діє найбільша. Знижку на інтеграції можна поєднати з однією з них. Знижки діють для нових договорів і узгодженої ціни, крім міграції, аудиту WCAG і навчання. Калькулятор враховує лише знижку за передоплату.",
  conditionsTitle: "Варто знати",
  conditions: ["Базове встановлення: зазвичай 4–6 тижнів від замовлення, надання доступу до сервера та узгодження структури колекцій. Міграція: 2–4 тижні від отримання всіх даних.", "З вашого боку: сервер з Linux (мінімум 2 vCPU і 8 ГБ RAM, рекомендовано 4 vCPU і 16 ГБ, докладніше на dspace.iplweb.pl/uk/wymagania), домен, доступ до наявних даних.", "Платежі третім сторонам сплачуєте ви: префікс Handle, членство в DataCite або Crossref, підписка на ШІ, за потреби ліцензія віджета.", "Стандартно: гарантія 3 місяці від приймання, оплата протягом 14 днів після приймання.", "Ціну міграції підтверджуємо за зразком даних, напр. 100 записів із файлами.", "Робочий DSpace: потрібен доступ до сервера, як і для встановлення. Перед змінами ми робимо резервну копію. Супровід DSpace, який встановив хтось інший, коштує на {n}% більше, а перше оновлення до DSpace 10 не входить у супровід."],

  legalTitle: "Правове застереження: це не оферта",
  legalShort: "Це не оферта. Розрахунок орієнтовний і не створює зобов'язань (ст. 66 § 1 і ст. 71 Цивільного кодексу Польщі).",
  legal: ["Вміст цієї сторінки, зокрема ціни, описи послуг і результати калькулятора, є комерційною інформацією виключно інформаційного характеру. Це не оферта в розумінні ст. 66 § 1 Цивільного кодексу Польщі, а запрошення до укладення договору в розумінні ст. 71.", "Результат є орієнтовним розрахунком, що не створює зобов'язань, а не твердою ціною чи обіцянкою укласти договір. Обсяг, ціну, строки, гарантію та умови оплати визначає лише індивідуальна пропозиція або договір після узгодження потреб.", "Користування калькулятором, копіювання чи надсилання результату або домовленість про розмову не є замовленням, не призводить до укладення договору й не зобов'язує жодну сторону.", "Суми орієнтовні й наведені без ПДВ. ПДВ додається за чинною ставкою. У період звільнення від ПДВ суми з ПДВ і без ПДВ збігаються. Ціни й обсяг можуть змінитися без попередження. Попри ретельність сторінка може містити помилки або застарілі дані.", "Інформація призначена для установ і підприємців, а не для споживачів. Назви й торговельні марки третіх сторін належать їхнім власникам і служать лише для опису послуг.", `Комерційну інформацію надає: ${COMPANY}.`],
  rateNote: "Суми в {c} орієнтовно перераховано зі злотих за середнім курсом Національного банку Польщі від {d} (1 {c} = {r} PLN) і заокруглено. Валюту й курс визначає договір.",
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, uk }
