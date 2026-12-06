// "DSpace Turbo Frontend" page: the technical description of
// github.com/iplweb/dspace-turbo-frontend. Facts come from its README,
// docs/specification.md and bench/README.md (results of 6 December 2026);
// keep them in step when the project changes.
// A language without content here shows English.

import { content as de } from "./i18n/de"
import { content as fr } from "./i18n/fr"
import { content as cs } from "./i18n/cs"
import { content as sk } from "./i18n/sk"
import { content as uk } from "./i18n/uk"
import { content as lv } from "./i18n/lv"
import { content as es } from "./i18n/es"
import { content as pt } from "./i18n/pt"

export const GITHUB_URL = "https://github.com/iplweb/dspace-turbo-frontend"
export const BENCH_URL = "https://github.com/iplweb/dspace-turbo-frontend/tree/main/bench"

type Block = { title: string; text?: string; items?: string[] }

export type Content = {
  label: string
  h1: string
  lead: string
  status: string
  github: string
  book: string
  close: string
  why: { title: string; angular: Block; turbo: Block }
  arch: {
    title: string
    lead: string
    browser: string
    turbo: string
    turboNote: string
    panel: string
    panelNote: string
    stores: { name: string; note: string }[]
  }
  sections: Block[]
  bench: {
    title: string
    lead: string
    head: [string, string, string, string, string]
    rows: [string, number, number, string, string][]
    tpTitle: string
    tpHead: [string, string, string]
    tpRows: [string, string, string][]
    tpNote: string
    method: string
  }
  run: { title: string; text: string; code: string; docker: string }
  closing: {
    title: string
    text: string[]
    rewriteTitle: string
    rewrite: Block[]
    rewriteNote: string
    fasterTitle: string
    fasterLead: string
    faster: Block[]
    startTitle: string
    start: string[]
  }
}

const CODE = `uv sync
make web-configure   # ustawienia w przeglądarce, zapisuje .env
make rola            # rola PostgreSQL tylko do odczytu
make serwer          # gunicorn, 4 procesy`

const CODE_EN = `uv sync
make web-configure   # settings in the browser, writes .env
make rola            # read-only PostgreSQL role
make serwer          # gunicorn, 4 workers`

// [page, turbo ms, angular ms, turbo requests / KB, angular requests / KB]
const ROWS_PL: Content["bench"]["rows"] = [
  ["Strona główna", 27, 443, "42 / 94", "56 / 1426"],
  ["Strona pozycji", 23, 436, "4 / 62", "57 / 1278"],
  ["Osoba ze 190 publikacjami", 24, 392, "2 / 57", "86 / 1204"],
  ["Wyszukiwanie „dengue” (11 300 wyników)", 26, 1144, "2 / 56", "85 / 1227"],
  ["Wyszukiwanie, strona 40", 24, 992, "8 / 59", "86 / 1420"],
  ["Wyszukiwanie z fasetą tematu", 27, 1001, "22 / 64", "84 / 1359"],
  ["Przeglądanie wg tytułu, strona 50", 22, 938, "2 / 56", "55 / 1167"],
]
const ROWS_EN: Content["bench"]["rows"] = [
  ["Home page", 27, 443, "42 / 94", "56 / 1,426"],
  ["Item page", 23, 436, "4 / 62", "57 / 1,278"],
  ["Person with 190 publications", 24, 392, "2 / 57", "86 / 1,204"],
  ["Search “dengue” (11,300 hits)", 26, 1144, "2 / 56", "85 / 1,227"],
  ["Search, page 40", 24, 992, "8 / 59", "86 / 1,420"],
  ["Search with a subject facet", 27, 1001, "22 / 64", "84 / 1,359"],
  ["Browse by title, page 50", 22, 938, "2 / 56", "55 / 1,167"],
]

const pl: Content = {
  label: "Opis techniczny",
  h1: "DSpace Turbo Frontend",
  lead: "Szybki interfejs publicznej części DSpace 10, renderowany w całości na serwerze. Czyta bazę PostgreSQL i Solr DSpace bezpośrednio i pokazuje to, co może zobaczyć anonimowy czytelnik: strony pozycji i encji, wyszukiwanie, przeglądanie, pobieranie plików, handle i stare adresy. Wszystko inne zostaje w standardowym interfejsie Angular, który Turbo nazywa panelem.",
  status:
    "Wersja eksperymentalna. Zbudowana i przetestowana na DSpace 10.1 z oficjalnymi danymi demonstracyjnymi; jeszcze nigdzie nie działa produkcyjnie.",
  github: "Kod na GitHubie",
  book: "Umów spotkanie",
  close: "Zamknij",
  why: {
    title: "Skąd się wziął",
    angular: {
      title: "dspace-angular",
      items: [
        "Przy otwarciu strony pozycji przeglądarka pobiera ok. 1–1,6 MB w 55–90 zapytaniach.",
        "Treść pojawia się po mniej więcej sekundzie, kiedy aplikacja się uruchomi.",
        "Wyszukiwanie i przeglądanie przychodzą z serwera jako pusta skorupa (ok. 1 KB). Wyszukiwarki internetowe nie widzą wyników, dopóki nie uruchomią JavaScriptu.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Na każdy widok jedna strona HTML o wielkości kilku KB.",
        "Nie ma frameworka do uruchomienia w przeglądarce; treść jest już w HTML.",
        "Wyszukiwarki i harwestery dostają gotową treść od razu, a strona działa także bez JavaScriptu.",
      ],
    },
  },
  arch: {
    title: "Architektura",
    lead: "Turbo stoi przed tym samym DSpace co Angular i korzysta z tych samych danych. Niczego w DSpace nie trzeba zmieniać ani kopiować.",
    browser: "Czytelnik",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · strony publiczne",
    panel: "Panel (dspace-angular)",
    panelNote: "logowanie, deponowanie, administracja",
    stores: [
      { name: "PostgreSQL", note: "rola tylko do odczytu" },
      { name: "Solr", note: "rdzeń search, ta sama konfiguracja discovery" },
      { name: "REST API", note: "pliki, statystyki odsłon, Signposting" },
    ],
  },
  sections: [
    {
      title: "Stos technologiczny",
      items: [
        "Python 3.14, Django 5.2, gunicorn i psycopg 3.",
        "HTMX (ok. 14 KB po kompresji) jako jedyny skrypt: zmiana fasety albo strony wyników podmienia tylko wyniki, a ten sam adres bez HTMX zwraca całą stronę.",
        "Jeden własny plik CSS, bez Bootstrapa. Bez bundlera i bez Node w czasie działania.",
        "Ok. 3700 linii Pythona. O tym, co widzi anonimowy czytelnik, decyduje jeden moduł (widocznosc.py), więc da się go przejrzeć w całości.",
      ],
    },
    {
      title: "Dostęp do danych",
      items: [
        "Turbo łączy się z PostgreSQL jako rola tylko do odczytu, a dodatkowo sesja jest wymuszona jako read-only. W stosie Docker łączy się wyłącznie przez gniazdo Unix.",
        "Nie ma migracji ORM i nigdy nie zapisuje do bazy DSpace.",
        "Wyszukiwanie i przeglądanie odpytuje rdzeń search w Solr z tą samą konfiguracją discovery co DSpace.",
        "REST API DSpace służy tylko do pobierania plików, rejestrowania odsłon i nagłówków Signposting, nie do składania stron.",
      ],
    },
    {
      title: "Pamięć podręczna, która sama wie, kiedy się zestarzeć",
      text: "Turbo nie ma zalogowanych użytkowników, więc każda strona jest taka sama dla każdego czytelnika (różni się tylko językiem). To idealny przypadek do zapamiętania całej odpowiedzi HTTP. Wbudowana pamięć Django wygasa jednak tylko po czasie, więc Turbo buduje klucze, które dezaktualizują się same:",
      items: [
        "Strona pozycji: ścieżka, język, data ostatniej zmiany pozycji i bieżąca data (embargo kończy się o północy). Sprawdzenie to jedno zapytanie po kluczu głównym, ok. 0,1 ms.",
        "Wyszukiwanie, przeglądanie, strona główna: ścieżka, pełne zapytanie, język i „generacja”, czyli najnowsza data zmiany w całym repozytorium, liczona w tle co 30–60 s. Każda zmiana w repozytorium odświeża listy w ciągu minuty, bez żadnych haków w DSpace.",
        "Redis wspólny dla wszystkich procesów gunicorn. Fragmenty HTMX są zapamiętywane osobno (Vary: HX-Request).",
        "ETag i Last-Modified, więc powrót na stronę to odpowiedź 304 bez treści.",
        "Odsłony są zgłaszane do statystyk DSpace także wtedy, gdy strona pochodzi z pamięci podręcznej.",
      ],
    },
    {
      title: "Zgodność ze standardowym DSpace",
      items: [
        "Te same publiczne adresy co dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download i stare linki /bitstream/handle/…. Na 59 adresach z tras Angulara 56 kończy się tak samo; 3 różnią się celowo, np. Turbo zwraca prawdziwy błąd 404 tam, gdzie Angular zwraca 200 z komunikatem o błędzie.",
        "Testy porównują Turbo z REST API DSpace: metadane każdej publicznej pozycji, jej pliki, zbiory i kolekcje; wyniki wyszukiwania, ich kolejność i fasety; indeksy przeglądania; widoczność pozycji pod embargiem, z ograniczonym dostępem, wycofanych i ukrytych.",
        "Statystyki odsłon trafiają do DSpace tak jak z Angulara, z prawdziwym adresem IP czytelnika, więc DSpace dalej odfiltrowuje roboty.",
        "Meta tagi Google Scholara mapowane tak jak w Angularze i nagłówki Signposting.",
        "Opcjonalny serwer handle, którego odpowiedzi są bajt w bajt zgodne z serwerem CNRI.",
        "Wygląd z tych samych ustawień co Angular: 16 gotowych zestawów, tryb ciemny, czcionki serwowane lokalnie, układy nagłówka, strony głównej i stron pozycji. Własny CSS pisany pod znaczniki Angulara nie jest stosowany.",
        "Język angielski i polski, wybierany tak jak w dspace-angular; etykiety faset i sortowania brzmią jak w Angularze.",
      ],
    },
    {
      title: "Co zostaje w Angularze",
      text: "Wszystko, co zmienia dane: logowanie, deponowanie i edycja pozycji, workflow i administracja, prośba o kopię i formularz opinii. Turbo odpowiada na te adresy przekierowaniem pod ten sam adres w panelu (panel.<domena>). Redaktorzy pracują dalej w Angularze jak dotąd; czytelnicy zauważają tylko, że strony publiczne ładują się szybciej. Ten podział to stan obecny i może się zmienić.",
    },
  ],
  bench: {
    title: "Pomiary",
    lead: "Dane demonstracyjne DSpace 10.1 powielone 100 razy: 48 700 pozycji, 712 000 wartości metadanych, 74 100 relacji. Oba interfejsy na tym samym backendzie, Solr i PostgreSQL 17, na jednej maszynie.",
    head: ["Strona", "Turbo", "Angular", "Turbo: zapytania / KB", "Angular: zapytania / KB"],
    rows: ROWS_PL,
    tpTitle: "Przepustowość serwera, strona pozycji (8 równoczesnych klientów)",
    tpHead: ["", "zapytań/s", "mediana"],
    tpRows: [
      ["Turbo z pamięcią podręczną", "2444", "3 ms"],
      ["Turbo bez pamięci podręcznej", "294", "27 ms"],
      ["Angular SSR, zwykły czytelnik (domyślnie bez cache)", "7", "1217 ms"],
      ["Angular SSR, Googlebot (cache dla robotów)", "739", "10 ms"],
    ],
    tpNote: "Angular renderuje wyszukiwanie i przeglądanie tylko w przeglądarce (serwer wysyła pustą skorupę 1 KB), więc tych stron nie ma w tabeli przepustowości.",
    method:
      "Czas do pojawienia się treści: Chromium, za każdym razem pusta pamięć przeglądarki, mediana z 5 pomiarów; zegar staje, gdy widać tytuł pozycji, pierwszy wynik albo pierwszy wpis. Przepustowość: ApacheBench z kompresją gzip. Skrypty, SQL do powielenia danych i surowe wyniki są w repozytorium, żeby każdy mógł pomiar powtórzyć.",
  },
  run: {
    title: "Uruchomienie",
    text: "Potrzebny jest działający DSpace 10, którego baza danych, Solr i REST API są osiągalne z miejsca, gdzie działa Turbo.",
    code: CODE,
    docker:
      "W stosie dspace-iplweb Turbo dochodzi jako dodatkowa usługa Docker Compose: współdzieli gniazdo PostgreSQL i zaostrza pg_hba.conf. Domena główna trafia do Turbo, a panel.<domena> do Angulara.",
  },
  closing: {
    title: "To nie jest moje ostatnie słowo",
    text: [
      "DSpace Turbo Frontend da się kiedyś przepisać w czymś jeszcze szybszym. Nie chodzi tu o konkretną technologię.",
      "To propozycja korekty jednego założenia: publiczne strony repozytorium lepiej przygotować na serwerze, niż składać je w przeglądarce. Cała reszta zostaje tak, jak zaprojektowali ją autorzy DSpace, z pełnym szacunkiem dla ich pracy: ta sama baza danych, ten sam Solr, ten sam DSpace pod spodem.",
    ],
    rewriteTitle: "W czym można by to przepisać",
    rewrite: [
      {
        title: "Go",
        text: "Szablony kompilowane razem z programem (html/template albo templ), sterownik pgx, jeden plik wykonywalny. Wiele wątków bez ograniczeń interpretera Pythona, więc ten sam serwer obsłuży kilka razy więcej czytelników naraz. Najprostszy krok, jeśli celem jest przepustowość.",
      },
      {
        title: "Rust",
        text: "axum, szablony sprawdzane już podczas kompilacji (askama) i sqlx. Najniższe opóźnienia i zużycie pamięci, za cenę wolniejszego rozwoju i mniejszej liczby osób, które potrafią taki kod utrzymać.",
      },
      {
        title: "Python, ale z Jinja2",
        text: "Bez zmiany języka: szablony Jinja2 zamiast szablonów Django. Renderowanie jest wyraźnie szybsze, a reszta kodu zostaje. Najtańszy z tych kroków.",
      },
    ],
    rewriteNote:
      "Uczciwie: bez pamięci podręcznej strona pozycji powstaje dziś w około 11 ms. Z tego ok. 4 ms to 8 zapytań do bazy, ok. 10 ms przy 8 równoczesnych zapytaniach to pobranie nagłówków Signposting z REST API, resztę zajmuje szablon. Zmiana języka skróci głównie ten ostatni kawałek. Czytelnik zauważy niewiele, bo większość czasu, który widzi, zajmują sieć i przeglądarka. Zyskiem byłaby przede wszystkim przepustowość: mniej sprzętu na ten sam ruch.",
    fasterTitle: "Co jeszcze by przyspieszyło serwis",
    fasterLead: "Pomijając pamięć podręczną, którą Turbo już ma, widzę te kierunki:",
    faster: [
      {
        title: "Serwer",
        items: [
          "Nagłówki Signposting budowane z bazy danych zamiast z REST API: dziś to największy pojedynczy koszt strony pozycji.",
          "Zapytania do PostgreSQL i Solr wysyłane równolegle tam, gdzie strona potrzebuje obu.",
          "Strumieniowanie HTML: początek strony z odnośnikami do stylów i czcionek idzie do przeglądarki od razu, zanim skończą się zapytania.",
        ],
      },
      {
        title: "Sieć",
        items: [
          "HTTP/3, które lepiej znosi słabe sieci komórkowe.",
          "103 Early Hints: przeglądarka zaczyna pobierać style i czcionki, zanim serwer odpowie.",
          "Kompresja Brotli albo zstd zamiast gzip: mniej bajtów na każdej stronie.",
        ],
      },
      {
        title: "Przeglądarka",
        items: [
          "Speculation Rules: przeglądarka przygotowuje następną stronę już wtedy, gdy czytelnik najedzie na link. Przejście po kliknięciu jest praktycznie natychmiastowe. To największy zysk, jaki czytelnik naprawdę odczuje.",
          "Najważniejsze style wbudowane w stronę, czcionki przycięte do używanych znaków.",
          "Obrazy w formacie AVIF, mniejsze niż obecne WebP.",
        ],
      },
    ],
    startTitle: "Od czego bym zaczął",
    start: [
      "Speculation Rules: kilka linii, a najbardziej odczuwalna różnica.",
      "Signposting z bazy danych: największy koszt po stronie serwera.",
      "Early Hints i Brotli: zmiana w konfiguracji serwera WWW, bez ruszania kodu.",
      "Przepisanie w Go albo Ruście dopiero wtedy, gdy przepustowość stanie się realnym problemem.",
    ],
  },
}

const en: Content = {
  label: "Technical overview",
  h1: "DSpace Turbo Frontend",
  lead: "A fast interface for the public part of DSpace 10, rendered entirely on the server. It reads DSpace's PostgreSQL database and Solr directly and shows what an anonymous reader may see: item and entity pages, search, browse, file downloads, handles and legacy URLs. Everything else stays in the standard Angular interface, which Turbo calls the panel.",
  status:
    "Experimental. Built and tested against DSpace 10.1 with the official demo data; it does not run in production anywhere yet.",
  github: "Code on GitHub",
  book: "Schedule a meeting",
  close: "Close",
  why: {
    title: "Why it exists",
    angular: {
      title: "dspace-angular",
      items: [
        "Opening an item page, the browser downloads about 1–1.6 MB in 55–90 requests.",
        "The content appears after about a second, once the application has started.",
        "Search and browse pages come from the server as an empty shell (about 1 KB). Search engines see no results until they run JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "One HTML page of a few KB per view.",
        "No framework to boot in the browser; the content is already in the HTML.",
        "Search engines and harvesters get the content at once, and the site works without JavaScript too.",
      ],
    },
  },
  arch: {
    title: "Architecture",
    lead: "Turbo sits in front of the same DSpace as Angular and uses the same data. Nothing in DSpace has to be changed or copied.",
    browser: "Reader",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · public pages",
    panel: "Panel (dspace-angular)",
    panelNote: "login, deposit, administration",
    stores: [
      { name: "PostgreSQL", note: "read-only role" },
      { name: "Solr", note: "search core, same discovery configuration" },
      { name: "REST API", note: "files, view statistics, Signposting" },
    ],
  },
  sections: [
    {
      title: "Stack",
      items: [
        "Python 3.14, Django 5.2, gunicorn and psycopg 3.",
        "HTMX (about 14 KB gzipped) is the only script: changing a facet or a results page swaps only the results, and the same URL without HTMX returns the whole page.",
        "One stylesheet of its own, no Bootstrap. No bundler and no Node at runtime.",
        "About 3,700 lines of Python. One module (widocznosc.py) decides what an anonymous reader may see, so it can be audited in full.",
      ],
    },
    {
      title: "Data access",
      items: [
        "Turbo connects to PostgreSQL as a read-only role, and the session is forced read-only as well. In the Docker stack it connects over a Unix socket only.",
        "It has no ORM migrations and never writes to DSpace's database.",
        "Search and browse query Solr's search core with the same discovery configuration as DSpace.",
        "DSpace's REST API is used only for file downloads, view statistics and Signposting headers, never to render a page.",
      ],
    },
    {
      title: "A cache that knows when it is stale",
      text: "Turbo has no logged-in users, so every page is the same for every reader (only the language differs). That is the ideal case for caching the whole HTTP response. Django's built-in cache only expires by time, so Turbo builds keys that go stale by themselves:",
      items: [
        "Item page: path, language, the item's last-modified date and today's date (an embargo ends at midnight). Checking it is one primary-key query, about 0.1 ms.",
        "Search, browse, home page: path, full query string, language and a “generation”, the latest change date in the whole repository, recomputed in the background every 30–60 s. Any change in the repository refreshes the lists within a minute, with no hooks in DSpace.",
        "Redis shared by all gunicorn workers. HTMX fragments are cached separately (Vary: HX-Request).",
        "ETag and Last-Modified, so coming back to a page is a 304 without a body.",
        "Page views are reported to DSpace statistics even when the page comes from the cache.",
      ],
    },
    {
      title: "Compatibility with standard DSpace",
      items: [
        "The same public URLs as dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download and legacy /bitstream/handle/… links. Of 59 URLs taken from Angular's routes, 56 end the same way; 3 differ on purpose, for example Turbo returns a real 404 where Angular returns 200 with an error message.",
        "Tests compare Turbo with DSpace's REST API: metadata of every public item, its files, communities and collections; search results, their order and facets; browse indexes; visibility of embargoed, restricted, withdrawn and non-discoverable items.",
        "Page views reach DSpace's statistics as they do from Angular, with the reader's real IP, so DSpace still filters out bots.",
        "Google Scholar meta tags mapped as in Angular, and Signposting headers.",
        "An optional handle server whose responses match CNRI's byte for byte.",
        "Appearance from the same settings as Angular: 16 presets, dark mode, self-hosted fonts, header, home page and item page layouts. Custom CSS written for Angular's markup is not applied.",
        "English and Polish, chosen as in dspace-angular; facet and sort labels match Angular's wording.",
      ],
    },
    {
      title: "What stays in Angular",
      text: "Everything that changes data: logging in, depositing and editing items, workflow and administration, request-a-copy and the feedback form. Turbo answers these URLs with a redirect to the same path on the panel (panel.<domain>). Editors keep working in Angular as before; readers only notice that public pages load faster. This split is how it works today and may change.",
    },
  ],
  bench: {
    title: "Measurements",
    lead: "DSpace 10.1 demo data multiplied ×100: 48,700 items, 712,000 metadata values, 74,100 relationships. Both interfaces on the same backend, Solr and PostgreSQL 17, on one machine.",
    head: ["Page", "Turbo", "Angular", "Turbo: requests / KB", "Angular: requests / KB"],
    rows: ROWS_EN,
    tpTitle: "Server throughput, item page (8 concurrent clients)",
    tpHead: ["", "req/s", "median"],
    tpRows: [
      ["Turbo with page cache", "2,444", "3 ms"],
      ["Turbo without cache", "294", "27 ms"],
      ["Angular SSR, regular reader (no cache by default)", "7", "1,217 ms"],
      ["Angular SSR, Googlebot (bot cache)", "739", "10 ms"],
    ],
    tpNote: "Angular renders search and browse pages in the browser only (the server sends an empty 1 KB shell), so they are not in the throughput table.",
    method:
      "Time to content: Chromium with an empty browser cache for every load, median of 5; the clock stops when the item title, the first result or the first entry is visible. Throughput: ApacheBench with gzip. The scripts, the SQL that scales the data and the raw results are in the repository, so anyone can repeat the measurement.",
  },
  run: {
    title: "Running it",
    text: "You need a running DSpace 10 whose database, Solr and REST API can be reached from where Turbo runs.",
    code: CODE_EN,
    docker:
      "In the dspace-iplweb stack Turbo is added as an extra Docker Compose service: it shares PostgreSQL's socket and tightens pg_hba.conf. The main domain goes to Turbo and panel.<domain> to Angular.",
  },
  closing: {
    title: "This is not my final word",
    text: [
      "DSpace Turbo Frontend could one day be rewritten in something faster still. It is not about a particular technology.",
      "It proposes a correction to one assumption: the public pages of a repository are better prepared on the server than assembled in the browser. Everything else stays as the DSpace authors designed it, with full respect for their work: the same database, the same Solr, the same DSpace underneath.",
    ],
    rewriteTitle: "What it could be rewritten in",
    rewrite: [
      {
        title: "Go",
        text: "Templates compiled into the program (html/template or templ), the pgx driver, one executable. Many threads without Python's interpreter limits, so the same server handles several times more readers at once. The simplest step if throughput is the goal.",
      },
      {
        title: "Rust",
        text: "axum, templates checked at compile time (askama) and sqlx. The lowest latency and memory use, at the cost of slower development and fewer people who can maintain the code.",
      },
      {
        title: "Python, with Jinja2",
        text: "No change of language: Jinja2 templates instead of Django's. Rendering is clearly faster and the rest of the code stays. The cheapest of these steps.",
      },
    ],
    rewriteNote:
      "To be fair: without the cache an item page is built in about 11 ms today. About 4 ms of that is 8 database queries, about 10 ms with 8 concurrent requests is fetching the Signposting headers from the REST API, and the template takes the rest. A new language would shorten mainly that last part. A reader would notice little, because most of the time they see is the network and the browser. The gain would be throughput: less hardware for the same traffic.",
    fasterTitle: "What else would make the site faster",
    fasterLead: "Leaving aside the cache, which Turbo already has, I see these directions:",
    faster: [
      {
        title: "Server",
        items: [
          "Signposting headers built from the database instead of the REST API: today the largest single cost of an item page.",
          "Queries to PostgreSQL and Solr sent in parallel where a page needs both.",
          "Streaming HTML: the start of the page, with links to styles and fonts, goes to the browser at once, before the queries finish.",
        ],
      },
      {
        title: "Network",
        items: [
          "HTTP/3, which copes better with weak mobile networks.",
          "103 Early Hints: the browser starts fetching styles and fonts before the server answers.",
          "Brotli or zstd compression instead of gzip: fewer bytes on every page.",
        ],
      },
      {
        title: "Browser",
        items: [
          "Speculation Rules: the browser prepares the next page as soon as the reader hovers over a link. The page after the click appears practically at once. The biggest gain a reader will actually feel.",
          "The most important styles inlined in the page, fonts subset to the characters used.",
          "Images in AVIF, smaller than the current WebP.",
        ],
      },
    ],
    startTitle: "Where I would start",
    start: [
      "Speculation Rules: a few lines, and the most noticeable difference.",
      "Signposting from the database: the largest cost on the server side.",
      "Early Hints and Brotli: a web server configuration change, no code touched.",
      "A rewrite in Go or Rust only when throughput becomes a real problem.",
    ],
  },
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
