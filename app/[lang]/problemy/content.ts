// Known DSpace issues: what we ran into on real repositories, checked against
// the DSpace sources, issues and advisories linked under each entry.
// Texts are kept free of client names. Code and config are shared by all languages.

export type Source = [label: string, href: string]

export type Part = {
  heading: string
  paragraphs?: string[]
  items?: string[]
  code?: string
  after?: string[]
}

export type Issue = {
  id: string
  title: string
  versions: string
  status: string
  updated: string // ISO date
  parts: Part[]
  sources: Source[]
}

export type Content = {
  h1: string
  lead: string
  contentsTitle: string
  labels: { versions: string; status: string; updated: string; sources: string }
  issues: Issue[]
  ctaTitle: string
  ctaText: string
  book: string
  close: string
}

// ---- Shared code samples -------------------------------------------------

const CURL_CHECK = `curl -s -A "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)" \\
  https://repository.example.edu/browse/dateissued | grep -o 'href="/items/' | wc -l`

const SSR_YAML = `# config.prod.yml (DSpace 10.2): browse by date rendered on the server,
# the other browse indexes and search left to the browser.
ssr:
  excludePathPatterns:
    - pattern: "^/(communities|collections)/[a-fA-F0-9-]{36}/(search|browse/(?!dateissued))"
    - pattern: "^/browse/(?!dateissued)"
    - pattern: "^/search$"
    - pattern: "^/community-list$"
    - pattern: "^/admin/"
    - pattern: "^/processes/?"
    - pattern: "^/notifications/"
    - pattern: "^/statistics/?"
    - pattern: "^/access-control/"
    - pattern: "^/health$"
  enableBrowseComponent: true`

const BROWSE_DESC = `# local.cfg (DSpace 10): browse by date starts with the newest items
webui.browse.index.1 = dateissued:item:dateissued:desc`

const AUTH_CFG = `# local.cfg: only the login methods you really use
plugin.sequence.org.dspace.authenticate.AuthenticationMethod = org.dspace.authenticate.PasswordAuthentication`

const NODE_HEAP = `export NODE_OPTIONS=--max-old-space-size=8192
npm run build:prod`

// ---- Shared sources ------------------------------------------------------

const S = {
  scholar: "https://scholar.google.com/intl/en/scholar/inclusion.html#crawl",
  techMarch: "https://groups.google.com/g/dspace-tech/c/zSYRf9OHvB4",
  angular6628: "https://github.com/DSpace/dspace-angular/issues/6628",
  angular6277: "https://github.com/DSpace/dspace-angular/pull/6277",
  advisories: "https://github.com/DSpace/DSpace/security/advisories",
  notice: "https://groups.google.com/g/dspace-tech/c/nzvkWtGaCkM",
  siteMove: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
  brieflands: "https://support.google.com/webmasters/thread/477041971",
  angular6365: "https://github.com/DSpace/dspace-angular/issues/6365",
  angular2259: "https://github.com/DSpace/dspace-angular/issues/2259",
}

// ---- Polish ----------------------------------------------------------------

const pl: Content = {
  h1: "Znane problemy DSpace",
  lead: "Problemy, na które trafiłem w działających repozytoriach, z objawami, przyczyną, sposobem sprawdzenia i obejściem. Każdy wpis ma źródła: zgłoszenia w DSpace, ogłoszenia bezpieczeństwa albo dokumentację Google. Gdy czegoś nie wiem na pewno, piszę to wprost.",
  contentsTitle: "Na tej stronie",
  labels: { versions: "Wersje", status: "Stan", updated: "Zaktualizowano", sources: "Źródła" },
  issues: [
    {
      id: "google-scholar",
      title: "Google Scholar nie widzi linków do prac w przeglądaniu",
      versions: "DSpace 7.6, 8, 9 i 10 (interfejs Angular)",
      status: "Jest obejście. Pełnej poprawki w DSpace nie ma.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Objawy",
          items: [
            "Google Scholar nie dodaje nowych prac z repozytorium albo dodaje je bardzo wolno, choć zwykłe Google indeksuje je w kilka dni.",
            "Monografie widać w Scholarze najwyżej jako [CYTOWANIE] z danych wydawcy, bez pełnego tekstu z repozytorium.",
          ],
        },
        {
          heading: "Przyczyna",
          paragraphs: [
            "Google Scholar wymaga listy prac po dacie, zbudowanej ze zwykłych linków HTML i osiągalnej ze strony głównej. Wprost pisze też, że nawigacja w JavaScripcie utrudnia mu znalezienie prac. Domyślny DSpace takiej listy robotom nie daje:",
          ],
          items: [
            "Strony przeglądania (/browse/…) nie są renderowane na serwerze. Robot dostaje pustą stronę aplikacji, poniżej 1 KB, bez linków do prac. Linki pojawiają się dopiero po uruchomieniu JavaScriptu.",
            "Strony zbiorów i kolekcji mają linki tylko do stron przeglądania, nie do samych prac.",
            "W DSpace 9 przeglądanie po dacie zawsze zaczyna się od najstarszych prac: kierunek sortowania jest wpisany w kod. W DSpace 10 da się go ustawić.",
            "Linki do kolejnych stron listy mają pusty adres (href=\"\"), więc robot nie przejdzie dalej niż na pierwszą stronę. Tak jest też w DSpace 10.",
          ],
        },
        {
          heading: "Jak sprawdzić",
          paragraphs: ["Pobierz stronę przeglądania tak, jak widzi ją robot. Wynik 0 oznacza, że robot nie dostaje żadnego linku do prac:"],
          code: CURL_CHECK,
        },
        {
          heading: "Co zrobić",
          paragraphs: [
            "Włącz renderowanie na serwerze dla przeglądania po dacie. Resztę przeglądania i wyszukiwanie zostaw przeglądarce, żeby boty nie obciążały serwera:",
          ],
          code: SSR_YAML,
          after: [
            "W DSpace 7.6–9 ten sam zestaw wzorców działa, a wzorce mogą mieć jeszcze parametr flag. W 10.2 parametru flag już nie ma (dspace-angular #6277), więc przy aktualizacji trzeba go usunąć.",
            "W DSpace 10 ustaw też w backendzie kierunek sortowania, żeby lista zaczynała się od najnowszych prac:",
          ],
        },
        {
          heading: "",
          code: BROWSE_DESC,
          after: [
            "Linki do kolejnych stron wymagają zmiany w kodzie interfejsu. Zgłoszenie w dspace-angular #6628 dotyczy szerszej sprawy: podawania robotom stron bez skryptów Angulara.",
          ],
        },
        {
          heading: "Czego nie wiem",
          paragraphs: [
            "Nie wiem, ile to zmienia. Googlebot znajduje prace także przez mapę witryny i pobiera je bez błędów. Wytyczne Scholara o mapach witryny w ogóle nie wspominają, więc nie wiadomo, czy z nich korzysta. Efekt każdej zmiany widać w Scholarze po tygodniach albo miesiącach. Na liście dspace-tech w 2026 roku słabą widoczność w Scholarze zgłaszały m.in. repozytoria z Cambridge, Harvardu i Kioto.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: wytyczne dla repozytoriów, „Browse interface”", S.scholar],
        ["dspace-tech: Why is Google Scholar not indexing DSpace repositories? (III 2026)", S.techMarch],
        ["dspace-angular #6277: wzorce SSR bez parametru flag", S.angular6277],
        ["dspace-angular #6628: strony SSR bez skryptów dla robotów", S.angular6628],
      ],
    },
    {
      id: "luki-2026-12",
      title: "17 luk bezpieczeństwa ogłoszonych 16 grudnia 2026",
      versions: "Wszystkie wersje. Poprawione w 8.6, 9.5 i 10.2.",
      status: "Poprawki są dla 8.x, 9.x i 10.x. Dla 7.x i starszych nie będzie.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Co jest zagrożone",
          paragraphs: ["Jedna luka krytyczna, cztery wysokie, dziewięć średnich i trzy niskie. Najważniejsze:"],
          items: [
            "Krytyczna: przy włączonym logowaniu Shibboleth można podszyć się pod użytkownika przez adres logowania OIDC.",
            "Wysoka: wstrzyknięcie zapytań do Solr przez wyszukiwarkę. Anonimowy użytkownik może odczytać dane z innych indeksów Solr. Dotyczy też DSpace 7.",
            "Wysoka: dowolny zalogowany użytkownik może zmienić uprawnienia do cudzych obiektów przez skrypt bulk-access-control.",
            "Wysoka (tylko 10.0 i 10.1): zapis plików w dowolnym miejscu serwera przez skrypt solr-core-management.",
            "Średnia: funkcja „poproś o kopię” daje dostęp do plików z ograniczonym dostępem (9.x i 10.x).",
            "Średnie: podmiana i rozrost pamięci podręcznej OAI-PMH. Dotyczy wszystkich wersji od 1.x, także DSpace 5 i 6.",
          ],
        },
        {
          heading: "Co zrobić",
          items: [
            "DSpace 8, 9 i 10: zaktualizuj do 8.6, 9.5 albo 10.2.",
            "DSpace 7 i starsze: poprawek nie będzie. Trzeba przejść na wspieraną wersję.",
            "Do czasu aktualizacji zostaw w konfiguracji tylko te metody logowania, których naprawdę używasz. Jeśli nie korzystasz z Shibboleth ani OIDC, nie powinno ich być na liście:",
          ],
          code: AUTH_CFG,
        },
      ],
      sources: [
        ["DSpace: lista ogłoszeń bezpieczeństwa (GitHub)", S.advisories],
        ["dspace-tech: SECURITY NOTICE, 16.12.2026", S.notice],
      ],
    },
    {
      id: "zmiana-adresu",
      title: "Zmiana adresu repozytorium a Google Scholar",
      versions: "Każda wersja",
      status: "Da się przygotować. Na czas po stronie Scholara wpływu nie ma.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Objawy",
          items: [
            "Po przeniesieniu repozytorium pod nowy adres zwykłe Google szybko indeksuje nowe strony, a Google Scholar przez miesiące pokazuje stare adresy i nie dodaje nowych prac.",
          ],
        },
        {
          heading: "Przyczyna",
          items: [
            "Scholar sam pisze, że zmiany w pracach, które już ma, wprowadza zwykle po 6–9 miesiącach, a w dużych serwisach nawet po latach.",
            "W logach, które przeglądałem, Google przez tygodnie pobierał starą mapę witryny, dostawał przekierowanie na nową domenę i nie szedł dalej. Nowej mapy nie znał, dopóki nie została zgłoszona w Search Console.",
            "Stare adresy interfejsów sprzed DSpace 7 (/xmlui/…, /jspui/…) łatwo przekierować na adres, który na nowym serwerze daje 404.",
          ],
        },
        {
          heading: "Co zrobić",
          items: [
            "Przekieruj każdy stary adres (301) na jego odpowiednik: rekord, plik, handle, także stare ścieżki /xmlui/ i /jspui/. Nie przekierowuj prac na stronę główną.",
            "Dodaj nową domenę do Google Search Console, zgłoś tam nową mapę witryny i wpisz ją w robots.txt.",
            "Zgłoś zmianę adresu w Search Console (narzędzie „Zmiana adresu” na starej domenie).",
            "Utrzymuj przekierowania ze starej domeny co najmniej rok.",
            "Sprawdzaj w logach serwera, co pobiera prawdziwy Googlebot (weryfikacja przez odwrotny DNS w obie strony).",
          ],
          after: [
            "Scholar nie ma formularza ani konsoli dla repozytoriów, a na maile często nie odpowiada. Z tym samym problemem zmagają się też duzi wydawcy.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: wytyczne, „Website availability” i „Troubleshooting”", S.scholar],
        ["Google: przenoszenie witryny ze zmianą adresów URL", S.siteMove],
        ["Forum Google Search Central: wydawca 54 czasopism z tym samym problemem (XI 2026)", S.brieflands],
      ],
    },
    {
      id: "ogranicznik-ruchu",
      title: "Ogranicznik ruchu (HTTP 429) psuje strony i blokuje Googlebota",
      versions: "DSpace 7, 8, 9 i 10",
      status: "Jest obejście w konfiguracji serwera WWW",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Objawy",
          items: [
            "Przy większym ruchu strony ładują się częściowo albo pokazują błąd zamiast treści.",
            "W logach Googlebot dostaje serie odpowiedzi 429, a Search Console zgłasza błędy pobierania.",
          ],
        },
        {
          heading: "Przyczyna",
          items: [
            "Jedno wyświetlenie strony w interfejsie Angular to wiele zapytań do REST API. Limit liczony od adresu IP szybko je wyczerpuje.",
            "Przy renderowaniu na serwerze zapytania do API idą z adresu serwera, więc wspólny limit dla tego adresu blokuje wszystkich naraz.",
            "Interfejs źle radzi sobie z odpowiedzią 429 (dspace-angular #6365).",
          ],
        },
        {
          heading: "Co zrobić",
          items: [
            "Licz limit osobno dla stron HTML i dla API, a zapytania z adresu samego serwera (renderowanie) wyłącz z limitu.",
            "Zweryfikowanego Googlebota (odwrotny DNS w obie strony) wyłącz z limitu albo daj mu wyższy limit.",
            "Odsyłaj nagłówek Retry-After, żeby roboty wiedziały, kiedy wrócić.",
          ],
        },
      ],
      sources: [["dspace-angular #6365: interfejs przy odpowiedzi 429", S.angular6365]],
    },
    {
      id: "budowanie-pamiec",
      title: "Budowanie interfejsu kończy się „JavaScript heap out of memory”",
      versions: "DSpace 7, 8, 9 i 10",
      status: "Jest obejście",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Objawy",
          items: ["npm run build:prod przerywa się po kilku minutach z błędem braku pamięci w Node.js."],
        },
        {
          heading: "Co zrobić",
          paragraphs: ["Zwiększ pamięć dla Node.js. Maszyna, na której budujesz, potrzebuje wtedy około 12 GB wolnej pamięci:"],
          code: NODE_HEAP,
          after: [
            "Jeśli serwer repozytorium ma za mało pamięci, zbuduj interfejs na innej maszynie i skopiuj na serwer gotowy katalog dist.",
          ],
        },
      ],
      sources: [["dspace-angular #2259: JavaScript heap out of memory", S.angular2259]],
    },
  ],
  ctaTitle: "Masz któryś z tych problemów?",
  ctaText: "Sprawdzę Twoje repozytorium i powiem, co da się poprawić po Twojej stronie. Pierwsza rozmowa jest bezpłatna.",
  book: "Umów rozmowę",
  close: "Zamknij",
}

// ---- English -------------------------------------------------------------

const en: Content = {
  h1: "Known DSpace issues",
  lead: "Problems I ran into on production repositories, with symptoms, cause, how to check and a workaround. Every entry links its sources: DSpace issues, security advisories or Google documentation. Where I am not sure, I say so.",
  contentsTitle: "On this page",
  labels: { versions: "Versions", status: "Status", updated: "Updated", sources: "Sources" },
  issues: [
    {
      id: "google-scholar",
      title: "Google Scholar sees no links to items in browse pages",
      versions: "DSpace 7.6, 8, 9 and 10 (Angular UI)",
      status: "Workaround available. No full fix in DSpace.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptoms",
          items: [
            "Google Scholar adds no new items from the repository, or adds them very slowly, while Google Web Search indexes them within days.",
            "Monographs appear in Scholar at best as [CITATION] from the publisher's data, without the full text from the repository.",
          ],
        },
        {
          heading: "Cause",
          paragraphs: [
            "Google Scholar asks for a list of articles by date, built from plain HTML links and reachable from the home page. It also says that JavaScript navigation makes articles hard to find. A default DSpace gives crawlers no such list:",
          ],
          items: [
            "Browse pages (/browse/…) are not rendered on the server. A crawler gets an empty application shell, under 1 KB, with no links to items. The links appear only after JavaScript runs.",
            "Community and collection pages link only to the browse pages, not to items.",
            "In DSpace 9, browse by date always starts with the oldest items: the sort direction is hard-coded. In DSpace 10 it can be configured.",
            "Pagination links have an empty address (href=\"\"), so a crawler cannot get past the first page. This is still the case in DSpace 10.",
          ],
        },
        {
          heading: "How to check",
          paragraphs: ["Fetch a browse page the way a crawler sees it. A result of 0 means the crawler gets no links to items:"],
          code: CURL_CHECK,
        },
        {
          heading: "What to do",
          paragraphs: [
            "Render browse by date on the server. Leave the other browse indexes and search to the browser, so bots do not overload the server:",
          ],
          code: SSR_YAML,
          after: [
            "In DSpace 7.6–9 the same patterns work, and patterns may also carry a flag parameter. DSpace 10.2 dropped the flag parameter (dspace-angular #6277), so remove it when you upgrade.",
            "In DSpace 10 also set the sort direction in the backend, so the list starts with the newest items:",
          ],
        },
        {
          heading: "",
          code: BROWSE_DESC,
          after: [
            "Real pagination links need a change in the UI code. Issue dspace-angular #6628 covers a wider topic: serving crawlers SSR pages without the Angular scripts.",
          ],
        },
        {
          heading: "What I do not know",
          paragraphs: [
            "I do not know how much this changes. Googlebot also finds items through the sitemap and fetches them without errors. The Scholar guidelines do not mention sitemaps at all, so it is unclear whether Scholar uses them. Any change shows in Scholar only after weeks or months. On the dspace-tech list in 2026, repositories at Cambridge, Harvard and Kyoto, among others, reported poor Scholar coverage.",
          ],
        },
      ],
      sources: [
        ["Google Scholar inclusion guidelines, “Browse interface”", S.scholar],
        ["dspace-tech: Why is Google Scholar not indexing DSpace repositories? (March 2026)", S.techMarch],
        ["dspace-angular #6277: SSR patterns without the flag parameter", S.angular6277],
        ["dspace-angular #6628: SSR pages without scripts for crawlers", S.angular6628],
      ],
    },
    {
      id: "luki-2026-12",
      title: "17 security vulnerabilities announced on 16 December 2026",
      versions: "All versions. Fixed in 8.6, 9.5 and 10.2.",
      status: "Fixes exist for 8.x, 9.x and 10.x. None will be released for 7.x and older.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "What is at risk",
          paragraphs: ["One critical, four high, nine moderate and three low. The most important:"],
          items: [
            "Critical: with Shibboleth login enabled, an attacker can impersonate a user through the OIDC login endpoint.",
            "High: Solr query injection through search. An anonymous user can read data from other Solr cores. DSpace 7 is affected too.",
            "High: any logged-in user can change access policies of other objects through the bulk-access-control script.",
            "High (10.0 and 10.1 only): writing files anywhere on the server through the solr-core-management script.",
            "Moderate: the “request a copy” feature gives access to restricted files (9.x and 10.x).",
            "Moderate: OAI-PMH cache poisoning and unbounded cache growth. Affects every version since 1.x, including DSpace 5 and 6.",
          ],
        },
        {
          heading: "What to do",
          items: [
            "DSpace 8, 9 and 10: upgrade to 8.6, 9.5 or 10.2.",
            "DSpace 7 and older: no fixes will come. Move to a supported version.",
            "Until you upgrade, keep only the login methods you really use. If you do not use Shibboleth or OIDC, they should not be on the list:",
          ],
          code: AUTH_CFG,
        },
      ],
      sources: [
        ["DSpace security advisories (GitHub)", S.advisories],
        ["dspace-tech: SECURITY NOTICE, 16 Dec 2026", S.notice],
      ],
    },
    {
      id: "zmiana-adresu",
      title: "Moving a repository to a new hostname and Google Scholar",
      versions: "Any version",
      status: "You can prepare for it. Scholar's own timing is out of your hands.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptoms",
          items: [
            "After a move to a new hostname, Google Web Search quickly indexes the new pages, while Google Scholar keeps showing the old addresses for months and adds no new items.",
          ],
        },
        {
          heading: "Cause",
          items: [
            "Scholar itself says that updates to papers it already has usually take 6–9 months, and years for very large sites.",
            "In the logs I reviewed, Google kept fetching the old sitemap for weeks, got a redirect to the new domain and went no further. It did not know the new sitemap until it was submitted in Search Console.",
            "Old addresses from pre-DSpace 7 interfaces (/xmlui/…, /jspui/…) are easy to redirect to a URL that returns 404 on the new server.",
          ],
        },
        {
          heading: "What to do",
          items: [
            "Redirect every old address (301) to its exact counterpart: item, file, handle, including old /xmlui/ and /jspui/ paths. Do not redirect items to the home page.",
            "Add the new domain to Google Search Console, submit the new sitemap there and list it in robots.txt.",
            "Report the move in Search Console (the Change of Address tool on the old domain).",
            "Keep the redirects from the old domain for at least a year.",
            "Check in the server logs what the real Googlebot fetches (verified by reverse and forward DNS).",
          ],
          after: [
            "Scholar has no form or console for repositories and often does not answer email. Large publishers struggle with the same problem.",
          ],
        },
      ],
      sources: [
        ["Google Scholar guidelines, “Website availability” and “Troubleshooting”", S.scholar],
        ["Google: site moves with URL changes", S.siteMove],
        ["Google Search Central forum: publisher of 54 journals with the same problem (Nov 2026)", S.brieflands],
      ],
    },
    {
      id: "ogranicznik-ruchu",
      title: "Rate limiting (HTTP 429) breaks pages and blocks Googlebot",
      versions: "DSpace 7, 8, 9 and 10",
      status: "Workaround in the web server configuration",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptoms",
          items: [
            "Under heavier traffic pages load partly or show an error instead of content.",
            "Googlebot gets bursts of 429 responses in the logs, and Search Console reports crawl errors.",
          ],
        },
        {
          heading: "Cause",
          items: [
            "One page view in the Angular UI means many REST API requests. A per-IP limit runs out quickly.",
            "With server-side rendering, API requests come from the server's own address, so a shared limit for that address blocks everyone at once.",
            "The UI handles a 429 response poorly (dspace-angular #6365).",
          ],
        },
        {
          heading: "What to do",
          items: [
            "Count the limit separately for HTML pages and for the API, and exempt requests from the server's own address (rendering).",
            "Exempt verified Googlebot (reverse and forward DNS) or give it a higher limit.",
            "Send a Retry-After header so crawlers know when to come back.",
          ],
        },
      ],
      sources: [["dspace-angular #6365: UI behaviour on HTTP 429", S.angular6365]],
    },
    {
      id: "budowanie-pamiec",
      title: "Building the UI fails with “JavaScript heap out of memory”",
      versions: "DSpace 7, 8, 9 and 10",
      status: "Workaround available",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptoms",
          items: ["npm run build:prod stops after a few minutes with an out-of-memory error in Node.js."],
        },
        {
          heading: "What to do",
          paragraphs: ["Give Node.js more memory. The build machine then needs about 12 GB of free memory:"],
          code: NODE_HEAP,
          after: ["If the repository server has too little memory, build the UI on another machine and copy the finished dist directory to the server."],
        },
      ],
      sources: [["dspace-angular #2259: JavaScript heap out of memory", S.angular2259]],
    },
  ],
  ctaTitle: "Do you have one of these problems?",
  ctaText: "I will look at your repository and tell you what can be fixed on your side. The first call is free.",
  book: "Book a call",
  close: "Close",
}

// ---- German ----------------------------------------------------------------

const de: Content = {
  h1: "Bekannte DSpace-Probleme",
  lead: "Probleme aus dem Betrieb echter Repositorien, mit Symptomen, Ursache, Prüfung und Abhilfe. Jeder Eintrag nennt seine Quellen: DSpace-Tickets, Sicherheitsmeldungen oder Google-Dokumentation. Wo ich etwas nicht sicher weiß, sage ich es.",
  contentsTitle: "Auf dieser Seite",
  labels: { versions: "Versionen", status: "Stand", updated: "Aktualisiert", sources: "Quellen" },
  issues: [
    {
      id: "google-scholar",
      title: "Google Scholar findet in den Browse-Seiten keine Links zu Publikationen",
      versions: "DSpace 7.6, 8, 9 und 10 (Angular-Oberfläche)",
      status: "Abhilfe vorhanden. Keine vollständige Lösung in DSpace.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptome",
          items: [
            "Google Scholar nimmt keine neuen Publikationen aus dem Repositorium auf oder nur sehr langsam, während die normale Google-Suche sie in wenigen Tagen indexiert.",
            "Monografien erscheinen in Scholar höchstens als [ZITATION] aus Verlagsdaten, ohne Volltext aus dem Repositorium.",
          ],
        },
        {
          heading: "Ursache",
          paragraphs: [
            "Google Scholar verlangt eine Liste der Artikel nach Datum aus einfachen HTML-Links, erreichbar von der Startseite. Es schreibt auch, dass Navigation per JavaScript das Auffinden erschwert. Ein Standard-DSpace bietet Crawlern keine solche Liste:",
          ],
          items: [
            "Browse-Seiten (/browse/…) werden nicht auf dem Server gerendert. Der Crawler erhält eine leere Anwendungsseite unter 1 KB ohne Links zu Publikationen. Die Links erscheinen erst, wenn JavaScript läuft.",
            "Bereichs- und Sammlungsseiten verlinken nur auf die Browse-Seiten, nicht auf die Publikationen.",
            "In DSpace 9 beginnt das Blättern nach Datum immer mit den ältesten Einträgen: die Sortierrichtung ist fest im Code. In DSpace 10 ist sie einstellbar.",
            "Die Links zu weiteren Seiten haben eine leere Adresse (href=\"\"), daher kommt ein Crawler nicht über die erste Seite hinaus. Das gilt auch für DSpace 10.",
          ],
        },
        {
          heading: "Prüfen",
          paragraphs: ["Rufen Sie eine Browse-Seite so ab, wie ein Crawler sie sieht. Das Ergebnis 0 bedeutet: keine Links zu Publikationen:"],
          code: CURL_CHECK,
        },
        {
          heading: "Abhilfe",
          paragraphs: [
            "Rendern Sie das Blättern nach Datum auf dem Server. Die übrigen Browse-Indizes und die Suche bleiben im Browser, damit Bots den Server nicht überlasten:",
          ],
          code: SSR_YAML,
          after: [
            "In DSpace 7.6–9 funktionieren dieselben Muster, dort dürfen sie zusätzlich einen Parameter flag haben. In 10.2 gibt es flag nicht mehr (dspace-angular #6277); beim Update entfernen.",
            "In DSpace 10 setzen Sie außerdem im Backend die Sortierrichtung, damit die Liste mit den neuesten Einträgen beginnt:",
          ],
        },
        {
          heading: "",
          code: BROWSE_DESC,
          after: [
            "Echte Links zu weiteren Seiten erfordern eine Änderung im Code der Oberfläche. Das Ticket dspace-angular #6628 betrifft ein breiteres Thema: SSR-Seiten ohne Angular-Skripte für Crawler.",
          ],
        },
        {
          heading: "Was ich nicht weiß",
          paragraphs: [
            "Ich weiß nicht, wie viel das ändert. Googlebot findet Publikationen auch über die Sitemap und ruft sie fehlerfrei ab. Die Scholar-Richtlinien erwähnen Sitemaps gar nicht; ob Scholar sie nutzt, ist offen. Jede Änderung zeigt sich in Scholar erst nach Wochen oder Monaten. Auf der Liste dspace-tech meldeten 2026 unter anderem Repositorien aus Cambridge, Harvard und Kyoto eine schwache Abdeckung in Scholar.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: Richtlinien, „Browse interface“", S.scholar],
        ["dspace-tech: Why is Google Scholar not indexing DSpace repositories? (März 2026)", S.techMarch],
        ["dspace-angular #6277: SSR-Muster ohne Parameter flag", S.angular6277],
        ["dspace-angular #6628: SSR-Seiten ohne Skripte für Crawler", S.angular6628],
      ],
    },
    {
      id: "luki-2026-12",
      title: "17 Sicherheitslücken, veröffentlicht am 16. Dezember 2026",
      versions: "Alle Versionen. Behoben in 8.6, 9.5 und 10.2.",
      status: "Korrekturen für 8.x, 9.x und 10.x. Für 7.x und älter gibt es keine.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Was gefährdet ist",
          paragraphs: ["Eine kritische, vier hohe, neun mittlere und drei niedrige. Die wichtigsten:"],
          items: [
            "Kritisch: Bei aktivierter Shibboleth-Anmeldung kann man sich über den OIDC-Anmeldepunkt als anderer Benutzer ausgeben.",
            "Hoch: Solr-Query-Injection über die Suche. Anonyme Benutzer können Daten aus anderen Solr-Kernen lesen. Betrifft auch DSpace 7.",
            "Hoch: Jeder angemeldete Benutzer kann über das Skript bulk-access-control Zugriffsrechte fremder Objekte ändern.",
            "Hoch (nur 10.0 und 10.1): Schreiben von Dateien an beliebiger Stelle auf dem Server über das Skript solr-core-management.",
            "Mittel: Die Funktion „Kopie anfordern“ gibt Zugriff auf gesperrte Dateien (9.x und 10.x).",
            "Mittel: Manipulation und unbegrenztes Wachstum des OAI-PMH-Caches. Betrifft alle Versionen seit 1.x, auch DSpace 5 und 6.",
          ],
        },
        {
          heading: "Abhilfe",
          items: [
            "DSpace 8, 9 und 10: auf 8.6, 9.5 oder 10.2 aktualisieren.",
            "DSpace 7 und älter: Korrekturen kommen nicht. Wechsel auf eine unterstützte Version nötig.",
            "Bis zum Update nur die Anmeldeverfahren aktiv lassen, die Sie wirklich nutzen. Ohne Shibboleth und OIDC gehören sie nicht in die Liste:",
          ],
          code: AUTH_CFG,
        },
      ],
      sources: [
        ["DSpace: Sicherheitsmeldungen (GitHub)", S.advisories],
        ["dspace-tech: SECURITY NOTICE, 16.12.2026", S.notice],
      ],
    },
    {
      id: "zmiana-adresu",
      title: "Umzug des Repositoriums auf eine neue Adresse und Google Scholar",
      versions: "Jede Version",
      status: "Vorbereitung möglich. Auf die Dauer bei Scholar haben Sie keinen Einfluss.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptome",
          items: [
            "Nach dem Umzug indexiert die normale Google-Suche die neuen Seiten schnell, Google Scholar zeigt aber monatelang die alten Adressen und nimmt nichts Neues auf.",
          ],
        },
        {
          heading: "Ursache",
          items: [
            "Scholar schreibt selbst, dass Änderungen an bereits erfassten Arbeiten meist 6–9 Monate dauern, bei sehr großen Websites Jahre.",
            "In den Logs, die ich ausgewertet habe, rief Google wochenlang die alte Sitemap ab, erhielt eine Weiterleitung auf die neue Domain und ging nicht weiter. Die neue Sitemap kannte es erst nach der Einreichung in der Search Console.",
            "Alte Adressen der Oberflächen vor DSpace 7 (/xmlui/…, /jspui/…) landen leicht auf einer Adresse, die auf dem neuen Server 404 liefert.",
          ],
        },
        {
          heading: "Abhilfe",
          items: [
            "Jede alte Adresse (301) auf ihr genaues Gegenstück umleiten: Eintrag, Datei, Handle, auch alte Pfade /xmlui/ und /jspui/. Publikationen nicht auf die Startseite umleiten.",
            "Die neue Domain in der Google Search Console anlegen, dort die neue Sitemap einreichen und sie in robots.txt eintragen.",
            "Den Umzug in der Search Console melden (Tool „Adressänderung“ auf der alten Domain).",
            "Die Weiterleitungen der alten Domain mindestens ein Jahr behalten.",
            "In den Server-Logs prüfen, was der echte Googlebot abruft (Prüfung per Reverse- und Forward-DNS).",
          ],
          after: [
            "Scholar hat kein Formular und keine Konsole für Repositorien und beantwortet E-Mails oft nicht. Auch große Verlage haben dieses Problem.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: Richtlinien, „Website availability“ und „Troubleshooting“", S.scholar],
        ["Google: Website-Umzug mit URL-Änderungen", S.siteMove],
        ["Forum Google Search Central: Verlag mit 54 Zeitschriften, dasselbe Problem (Nov. 2026)", S.brieflands],
      ],
    },
    {
      id: "ogranicznik-ruchu",
      title: "Ratenbegrenzung (HTTP 429) zerstört Seiten und blockiert Googlebot",
      versions: "DSpace 7, 8, 9 und 10",
      status: "Abhilfe in der Webserver-Konfiguration",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptome",
          items: [
            "Bei mehr Verkehr laden Seiten nur teilweise oder zeigen einen Fehler statt Inhalt.",
            "Googlebot erhält in den Logs Serien von 429-Antworten, die Search Console meldet Crawling-Fehler.",
          ],
        },
        {
          heading: "Ursache",
          items: [
            "Ein Seitenaufruf in der Angular-Oberfläche erzeugt viele REST-API-Anfragen. Ein Limit pro IP ist schnell erschöpft.",
            "Beim Server-Rendering kommen API-Anfragen von der Adresse des Servers selbst; ein gemeinsames Limit für diese Adresse blockiert alle gleichzeitig.",
            "Die Oberfläche geht schlecht mit 429-Antworten um (dspace-angular #6365).",
          ],
        },
        {
          heading: "Abhilfe",
          items: [
            "Das Limit für HTML-Seiten und API getrennt zählen und Anfragen von der eigenen Serveradresse (Rendering) ausnehmen.",
            "Verifizierten Googlebot (Reverse- und Forward-DNS) ausnehmen oder ihm ein höheres Limit geben.",
            "Den Header Retry-After senden, damit Crawler wissen, wann sie wiederkommen sollen.",
          ],
        },
      ],
      sources: [["dspace-angular #6365: Oberfläche bei HTTP 429", S.angular6365]],
    },
    {
      id: "budowanie-pamiec",
      title: "Build der Oberfläche bricht mit „JavaScript heap out of memory“ ab",
      versions: "DSpace 7, 8, 9 und 10",
      status: "Abhilfe vorhanden",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptome",
          items: ["npm run build:prod bricht nach einigen Minuten mit einem Speicherfehler in Node.js ab."],
        },
        {
          heading: "Abhilfe",
          paragraphs: ["Node.js mehr Speicher geben. Die Build-Maschine braucht dann etwa 12 GB freien Speicher:"],
          code: NODE_HEAP,
          after: ["Hat der Repositoriumsserver zu wenig Speicher, bauen Sie die Oberfläche auf einem anderen Rechner und kopieren das fertige Verzeichnis dist auf den Server."],
        },
      ],
      sources: [["dspace-angular #2259: JavaScript heap out of memory", S.angular2259]],
    },
  ],
  ctaTitle: "Haben Sie eines dieser Probleme?",
  ctaText: "Ich sehe mir Ihr Repositorium an und sage Ihnen, was sich auf Ihrer Seite beheben lässt. Das erste Gespräch ist kostenlos.",
  book: "Gespräch vereinbaren",
  close: "Schließen",
}

// ---- French ----------------------------------------------------------------

const fr: Content = {
  h1: "Problèmes connus de DSpace",
  lead: "Des problèmes que j'ai rencontrés sur des dépôts en production, avec symptômes, cause, vérification et contournement. Chaque entrée cite ses sources : tickets DSpace, avis de sécurité ou documentation Google. Quand je ne suis pas sûr, je le dis.",
  contentsTitle: "Sur cette page",
  labels: { versions: "Versions", status: "État", updated: "Mis à jour", sources: "Sources" },
  issues: [
    {
      id: "google-scholar",
      title: "Google Scholar ne voit aucun lien vers les documents dans les pages de navigation",
      versions: "DSpace 7.6, 8, 9 et 10 (interface Angular)",
      status: "Contournement disponible. Pas de correction complète dans DSpace.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptômes",
          items: [
            "Google Scholar n'ajoute aucun nouveau document du dépôt, ou très lentement, alors que la recherche Google classique les indexe en quelques jours.",
            "Les monographies apparaissent dans Scholar au mieux comme [CITATION] issue des données de l'éditeur, sans le texte intégral du dépôt.",
          ],
        },
        {
          heading: "Cause",
          paragraphs: [
            "Google Scholar demande une liste des articles par date, faite de simples liens HTML et accessible depuis la page d'accueil. Il précise aussi que la navigation en JavaScript rend les articles difficiles à trouver. Un DSpace par défaut n'offre pas cette liste aux robots :",
          ],
          items: [
            "Les pages de navigation (/browse/…) ne sont pas rendues côté serveur. Le robot reçoit une page d'application vide, de moins de 1 Ko, sans lien vers les documents. Les liens n'apparaissent qu'après l'exécution du JavaScript.",
            "Les pages de communautés et de collections ne renvoient qu'aux pages de navigation, pas aux documents.",
            "Dans DSpace 9, la navigation par date commence toujours par les documents les plus anciens : le sens du tri est figé dans le code. Dans DSpace 10, il est configurable.",
            "Les liens de pagination ont une adresse vide (href=\"\"), le robot ne dépasse donc pas la première page. C'est encore le cas dans DSpace 10.",
          ],
        },
        {
          heading: "Vérifier",
          paragraphs: ["Récupérez une page de navigation comme la voit un robot. Le résultat 0 signifie que le robot ne reçoit aucun lien vers les documents :"],
          code: CURL_CHECK,
        },
        {
          heading: "Que faire",
          paragraphs: [
            "Rendez la navigation par date côté serveur. Laissez les autres index de navigation et la recherche au navigateur, pour que les robots ne surchargent pas le serveur :",
          ],
          code: SSR_YAML,
          after: [
            "Dans DSpace 7.6–9, les mêmes motifs fonctionnent et peuvent en plus porter un paramètre flag. DSpace 10.2 a supprimé ce paramètre (dspace-angular #6277) : retirez-le lors de la mise à jour.",
            "Dans DSpace 10, réglez aussi le sens du tri côté serveur, pour que la liste commence par les documents les plus récents :",
          ],
        },
        {
          heading: "",
          code: BROWSE_DESC,
          after: [
            "De vrais liens de pagination demandent une modification du code de l'interface. Le ticket dspace-angular #6628 porte sur un sujet plus large : servir aux robots des pages SSR sans les scripts Angular.",
          ],
        },
        {
          heading: "Ce que je ne sais pas",
          paragraphs: [
            "Je ne sais pas dans quelle mesure cela change les choses. Googlebot trouve aussi les documents par le plan du site et les récupère sans erreur. Les consignes de Scholar ne mentionnent pas du tout les plans de site ; on ignore s'il s'en sert. Tout changement ne se voit dans Scholar qu'après des semaines ou des mois. Sur la liste dspace-tech en 2026, des dépôts de Cambridge, Harvard et Kyoto, entre autres, ont signalé une faible couverture dans Scholar.",
          ],
        },
      ],
      sources: [
        ["Google Scholar : consignes d'inclusion, « Browse interface »", S.scholar],
        ["dspace-tech : Why is Google Scholar not indexing DSpace repositories? (mars 2026)", S.techMarch],
        ["dspace-angular #6277 : motifs SSR sans paramètre flag", S.angular6277],
        ["dspace-angular #6628 : pages SSR sans scripts pour les robots", S.angular6628],
      ],
    },
    {
      id: "luki-2026-12",
      title: "17 failles de sécurité annoncées le 16 décembre 2026",
      versions: "Toutes les versions. Corrigées dans 8.6, 9.5 et 10.2.",
      status: "Correctifs pour 8.x, 9.x et 10.x. Aucun ne sortira pour 7.x et les versions antérieures.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Ce qui est menacé",
          paragraphs: ["Une critique, quatre élevées, neuf moyennes et trois faibles. Les plus importantes :"],
          items: [
            "Critique : avec la connexion Shibboleth activée, on peut usurper l'identité d'un utilisateur via le point de connexion OIDC.",
            "Élevée : injection de requêtes Solr via la recherche. Un utilisateur anonyme peut lire les données d'autres cœurs Solr. DSpace 7 est aussi concerné.",
            "Élevée : tout utilisateur connecté peut modifier les droits d'accès d'autres objets via le script bulk-access-control.",
            "Élevée (10.0 et 10.1 seulement) : écriture de fichiers n'importe où sur le serveur via le script solr-core-management.",
            "Moyenne : la fonction « demander une copie » donne accès à des fichiers restreints (9.x et 10.x).",
            "Moyennes : empoisonnement et croissance illimitée du cache OAI-PMH. Concerne toutes les versions depuis 1.x, y compris DSpace 5 et 6.",
          ],
        },
        {
          heading: "Que faire",
          items: [
            "DSpace 8, 9 et 10 : mettre à jour vers 8.6, 9.5 ou 10.2.",
            "DSpace 7 et antérieurs : aucun correctif ne viendra. Il faut passer à une version maintenue.",
            "En attendant, ne gardez que les méthodes de connexion réellement utilisées. Sans Shibboleth ni OIDC, ils ne doivent pas figurer dans la liste :",
          ],
          code: AUTH_CFG,
        },
      ],
      sources: [
        ["DSpace : avis de sécurité (GitHub)", S.advisories],
        ["dspace-tech : SECURITY NOTICE, 16/12/2026", S.notice],
      ],
    },
    {
      id: "zmiana-adresu",
      title: "Changement d'adresse du dépôt et Google Scholar",
      versions: "Toutes les versions",
      status: "On peut s'y préparer. Les délais de Scholar ne dépendent pas de vous.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptômes",
          items: [
            "Après le passage à une nouvelle adresse, la recherche Google indexe vite les nouvelles pages, mais Google Scholar affiche pendant des mois les anciennes adresses et n'ajoute rien de nouveau.",
          ],
        },
        {
          heading: "Cause",
          items: [
            "Scholar indique lui-même que les mises à jour des articles déjà indexés prennent en général 6 à 9 mois, et des années pour les très grands sites.",
            "Dans les journaux que j'ai examinés, Google a récupéré pendant des semaines l'ancien plan du site, reçu une redirection vers le nouveau domaine et n'est pas allé plus loin. Il n'a connu le nouveau plan qu'après sa soumission dans la Search Console.",
            "Les anciennes adresses des interfaces d'avant DSpace 7 (/xmlui/…, /jspui/…) se redirigent facilement vers une adresse qui renvoie 404 sur le nouveau serveur.",
          ],
        },
        {
          heading: "Que faire",
          items: [
            "Redirigez chaque ancienne adresse (301) vers son équivalent exact : notice, fichier, handle, y compris les anciens chemins /xmlui/ et /jspui/. Ne redirigez pas les documents vers la page d'accueil.",
            "Ajoutez le nouveau domaine à Google Search Console, soumettez-y le nouveau plan du site et inscrivez-le dans robots.txt.",
            "Signalez le déménagement dans la Search Console (outil « Changement d'adresse » sur l'ancien domaine).",
            "Conservez les redirections de l'ancien domaine au moins un an.",
            "Vérifiez dans les journaux du serveur ce que récupère le vrai Googlebot (vérification par DNS inverse et direct).",
          ],
          after: [
            "Scholar n'a ni formulaire ni console pour les dépôts et ne répond souvent pas aux courriels. De grands éditeurs rencontrent le même problème.",
          ],
        },
      ],
      sources: [
        ["Google Scholar : consignes, « Website availability » et « Troubleshooting »", S.scholar],
        ["Google : déplacer un site avec changement d'URL", S.siteMove],
        ["Forum Google Search Central : éditeur de 54 revues, même problème (nov. 2026)", S.brieflands],
      ],
    },
    {
      id: "ogranicznik-ruchu",
      title: "La limitation du trafic (HTTP 429) casse les pages et bloque Googlebot",
      versions: "DSpace 7, 8, 9 et 10",
      status: "Contournement dans la configuration du serveur web",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptômes",
          items: [
            "Quand le trafic augmente, les pages se chargent en partie ou affichent une erreur au lieu du contenu.",
            "Googlebot reçoit des séries de réponses 429 dans les journaux et la Search Console signale des erreurs d'exploration.",
          ],
        },
        {
          heading: "Cause",
          items: [
            "Un affichage de page dans l'interface Angular, ce sont de nombreuses requêtes à l'API REST. Une limite par adresse IP s'épuise vite.",
            "Avec le rendu côté serveur, les requêtes API partent de l'adresse du serveur lui-même ; une limite commune pour cette adresse bloque tout le monde à la fois.",
            "L'interface gère mal la réponse 429 (dspace-angular #6365).",
          ],
        },
        {
          heading: "Que faire",
          items: [
            "Comptez la limite séparément pour les pages HTML et pour l'API, et exemptez les requêtes venant de l'adresse du serveur (rendu).",
            "Exemptez le Googlebot vérifié (DNS inverse et direct) ou donnez-lui une limite plus haute.",
            "Envoyez l'en-tête Retry-After pour que les robots sachent quand revenir.",
          ],
        },
      ],
      sources: [["dspace-angular #6365 : l'interface face à HTTP 429", S.angular6365]],
    },
    {
      id: "budowanie-pamiec",
      title: "La compilation de l'interface échoue avec « JavaScript heap out of memory »",
      versions: "DSpace 7, 8, 9 et 10",
      status: "Contournement disponible",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Symptômes",
          items: ["npm run build:prod s'arrête au bout de quelques minutes avec une erreur de mémoire dans Node.js."],
        },
        {
          heading: "Que faire",
          paragraphs: ["Donnez plus de mémoire à Node.js. La machine de compilation a alors besoin d'environ 12 Go de mémoire libre :"],
          code: NODE_HEAP,
          after: ["Si le serveur du dépôt manque de mémoire, compilez l'interface sur une autre machine et copiez le répertoire dist terminé sur le serveur."],
        },
      ],
      sources: [["dspace-angular #2259 : JavaScript heap out of memory", S.angular2259]],
    },
  ],
  ctaTitle: "Vous rencontrez l'un de ces problèmes ?",
  ctaText: "J'examine votre dépôt et je vous dis ce qui peut être corrigé de votre côté. Le premier échange est gratuit.",
  book: "Prendre rendez-vous",
  close: "Fermer",
}

// ---- Spanish ---------------------------------------------------------------

const es: Content = {
  h1: "Problemas conocidos de DSpace",
  lead: "Problemas que encontré en repositorios en producción, con síntomas, causa, cómo comprobarlo y una solución. Cada entrada enlaza sus fuentes: incidencias de DSpace, avisos de seguridad o documentación de Google. Cuando no estoy seguro, lo digo.",
  contentsTitle: "En esta página",
  labels: { versions: "Versiones", status: "Estado", updated: "Actualizado", sources: "Fuentes" },
  issues: [
    {
      id: "google-scholar",
      title: "Google Scholar no ve enlaces a los ítems en las páginas de navegación",
      versions: "DSpace 7.6, 8, 9 y 10 (interfaz Angular)",
      status: "Hay una solución provisional. DSpace no tiene una corrección completa.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Síntomas",
          items: [
            "Google Scholar no añade ítems nuevos del repositorio, o los añade muy despacio, mientras que la búsqueda normal de Google los indexa en pocos días.",
            "Las monografías aparecen en Scholar como mucho como [CITAS] a partir de los datos del editor, sin el texto completo del repositorio.",
          ],
        },
        {
          heading: "Causa",
          paragraphs: [
            "Google Scholar pide una lista de artículos por fecha, hecha con enlaces HTML simples y accesible desde la página principal. También dice que la navegación con JavaScript dificulta encontrar los artículos. Un DSpace por defecto no ofrece esa lista a los robots:",
          ],
          items: [
            "Las páginas de navegación (/browse/…) no se renderizan en el servidor. El robot recibe una página de aplicación vacía, de menos de 1 KB, sin enlaces a los ítems. Los enlaces aparecen solo después de ejecutar JavaScript.",
            "Las páginas de comunidades y colecciones solo enlazan a las páginas de navegación, no a los ítems.",
            "En DSpace 9, la navegación por fecha siempre empieza por los ítems más antiguos: el orden está fijado en el código. En DSpace 10 se puede configurar.",
            "Los enlaces de paginación tienen una dirección vacía (href=\"\"), así que el robot no pasa de la primera página. Sigue siendo así en DSpace 10.",
          ],
        },
        {
          heading: "Cómo comprobarlo",
          paragraphs: ["Descargue una página de navegación como la ve un robot. Un resultado de 0 significa que el robot no recibe ningún enlace a los ítems:"],
          code: CURL_CHECK,
        },
        {
          heading: "Qué hacer",
          paragraphs: [
            "Renderice en el servidor la navegación por fecha. Deje al navegador los demás índices de navegación y la búsqueda, para que los bots no sobrecarguen el servidor:",
          ],
          code: SSR_YAML,
          after: [
            "En DSpace 7.6–9 funcionan los mismos patrones, que además pueden llevar un parámetro flag. DSpace 10.2 eliminó ese parámetro (dspace-angular #6277): quítelo al actualizar.",
            "En DSpace 10 configure también el orden en el backend, para que la lista empiece por los ítems más recientes:",
          ],
        },
        {
          heading: "",
          code: BROWSE_DESC,
          after: [
            "Los enlaces reales de paginación requieren un cambio en el código de la interfaz. La incidencia dspace-angular #6628 trata un tema más amplio: servir a los robots páginas SSR sin los scripts de Angular.",
          ],
        },
        {
          heading: "Lo que no sé",
          paragraphs: [
            "No sé cuánto cambia esto. Googlebot también encuentra los ítems por el mapa del sitio y los descarga sin errores. Las directrices de Scholar no mencionan los mapas del sitio, así que no se sabe si los usa. Cualquier cambio se nota en Scholar solo tras semanas o meses. En la lista dspace-tech, en 2026, repositorios de Cambridge, Harvard y Kioto, entre otros, informaron de una cobertura pobre en Scholar.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: directrices de inclusión, «Browse interface»", S.scholar],
        ["dspace-tech: Why is Google Scholar not indexing DSpace repositories? (marzo de 2026)", S.techMarch],
        ["dspace-angular #6277: patrones SSR sin parámetro flag", S.angular6277],
        ["dspace-angular #6628: páginas SSR sin scripts para robots", S.angular6628],
      ],
    },
    {
      id: "luki-2026-12",
      title: "17 vulnerabilidades de seguridad anunciadas el 16 de diciembre de 2026",
      versions: "Todas las versiones. Corregidas en 8.6, 9.5 y 10.2.",
      status: "Hay correcciones para 8.x, 9.x y 10.x. Para 7.x y anteriores no las habrá.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Qué está en riesgo",
          paragraphs: ["Una crítica, cuatro altas, nueve medias y tres bajas. Las más importantes:"],
          items: [
            "Crítica: con el inicio de sesión Shibboleth activado, se puede suplantar a un usuario a través del punto de inicio de sesión OIDC.",
            "Alta: inyección de consultas Solr a través de la búsqueda. Un usuario anónimo puede leer datos de otros núcleos Solr. También afecta a DSpace 7.",
            "Alta: cualquier usuario con sesión iniciada puede cambiar los permisos de otros objetos con el script bulk-access-control.",
            "Alta (solo 10.0 y 10.1): escritura de archivos en cualquier lugar del servidor mediante el script solr-core-management.",
            "Media: la función «solicitar una copia» da acceso a archivos restringidos (9.x y 10.x).",
            "Medias: envenenamiento y crecimiento sin límite de la caché OAI-PMH. Afecta a todas las versiones desde 1.x, incluidas DSpace 5 y 6.",
          ],
        },
        {
          heading: "Qué hacer",
          items: [
            "DSpace 8, 9 y 10: actualice a 8.6, 9.5 o 10.2.",
            "DSpace 7 y anteriores: no habrá correcciones. Hay que pasar a una versión con soporte.",
            "Hasta actualizar, deje activos solo los métodos de inicio de sesión que realmente use. Si no usa Shibboleth ni OIDC, no deben estar en la lista:",
          ],
          code: AUTH_CFG,
        },
      ],
      sources: [
        ["DSpace: avisos de seguridad (GitHub)", S.advisories],
        ["dspace-tech: SECURITY NOTICE, 16/12/2026", S.notice],
      ],
    },
    {
      id: "zmiana-adresu",
      title: "Cambio de dirección del repositorio y Google Scholar",
      versions: "Cualquier versión",
      status: "Se puede preparar. Los plazos de Scholar no dependen de usted.",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Síntomas",
          items: [
            "Tras mover el repositorio a una dirección nueva, la búsqueda de Google indexa rápido las páginas nuevas, pero Google Scholar muestra durante meses las direcciones antiguas y no añade nada nuevo.",
          ],
        },
        {
          heading: "Causa",
          items: [
            "El propio Scholar dice que las actualizaciones de trabajos ya incluidos suelen tardar 6–9 meses, y años en sitios muy grandes.",
            "En los registros que revisé, Google descargó durante semanas el mapa del sitio antiguo, recibió una redirección al dominio nuevo y no siguió. No conoció el mapa nuevo hasta que se envió en Search Console.",
            "Las direcciones antiguas de las interfaces anteriores a DSpace 7 (/xmlui/…, /jspui/…) se redirigen fácilmente a una dirección que da 404 en el servidor nuevo.",
          ],
        },
        {
          heading: "Qué hacer",
          items: [
            "Redirija cada dirección antigua (301) a su equivalente exacto: ítem, archivo, handle, también las rutas antiguas /xmlui/ y /jspui/. No redirija los ítems a la página principal.",
            "Añada el dominio nuevo a Google Search Console, envíe allí el mapa del sitio nuevo e indíquelo en robots.txt.",
            "Comunique el traslado en Search Console (herramienta «Cambio de dirección» en el dominio antiguo).",
            "Mantenga las redirecciones del dominio antiguo al menos un año.",
            "Compruebe en los registros del servidor qué descarga el Googlebot real (verificación por DNS inverso y directo).",
          ],
          after: [
            "Scholar no tiene formulario ni consola para repositorios y a menudo no responde al correo. Grandes editoriales sufren el mismo problema.",
          ],
        },
      ],
      sources: [
        ["Google Scholar: directrices, «Website availability» y «Troubleshooting»", S.scholar],
        ["Google: traslado de un sitio con cambio de URL", S.siteMove],
        ["Foro de Google Search Central: editorial de 54 revistas con el mismo problema (nov. de 2026)", S.brieflands],
      ],
    },
    {
      id: "ogranicznik-ruchu",
      title: "La limitación de tráfico (HTTP 429) rompe páginas y bloquea a Googlebot",
      versions: "DSpace 7, 8, 9 y 10",
      status: "Solución en la configuración del servidor web",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Síntomas",
          items: [
            "Con más tráfico, las páginas cargan a medias o muestran un error en lugar del contenido.",
            "Googlebot recibe series de respuestas 429 en los registros y Search Console informa de errores de rastreo.",
          ],
        },
        {
          heading: "Causa",
          items: [
            "Cada vista de página en la interfaz Angular supone muchas peticiones a la API REST. Un límite por IP se agota rápido.",
            "Con el renderizado en el servidor, las peticiones a la API salen de la dirección del propio servidor; un límite común para esa dirección bloquea a todos a la vez.",
            "La interfaz gestiona mal la respuesta 429 (dspace-angular #6365).",
          ],
        },
        {
          heading: "Qué hacer",
          items: [
            "Cuente el límite por separado para las páginas HTML y para la API, y excluya las peticiones de la dirección del propio servidor (renderizado).",
            "Excluya al Googlebot verificado (DNS inverso y directo) o dele un límite más alto.",
            "Envíe la cabecera Retry-After para que los robots sepan cuándo volver.",
          ],
        },
      ],
      sources: [["dspace-angular #6365: la interfaz ante HTTP 429", S.angular6365]],
    },
    {
      id: "budowanie-pamiec",
      title: "La compilación de la interfaz falla con «JavaScript heap out of memory»",
      versions: "DSpace 7, 8, 9 y 10",
      status: "Hay solución",
      updated: "2026-12-18",
      parts: [
        {
          heading: "Síntomas",
          items: ["npm run build:prod se detiene a los pocos minutos con un error de memoria en Node.js."],
        },
        {
          heading: "Qué hacer",
          paragraphs: ["Dé más memoria a Node.js. La máquina de compilación necesita entonces unos 12 GB de memoria libre:"],
          code: NODE_HEAP,
          after: ["Si el servidor del repositorio tiene poca memoria, compile la interfaz en otra máquina y copie el directorio dist terminado al servidor."],
        },
      ],
      sources: [["dspace-angular #2259: JavaScript heap out of memory", S.angular2259]],
    },
  ],
  ctaTitle: "¿Tiene alguno de estos problemas?",
  ctaText: "Reviso su repositorio y le digo qué se puede corregir por su parte. La primera conversación es gratuita.",
  book: "Reservar una llamada",
  close: "Cerrar",
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, es }
