// "DSpace Turbo Frontend" page: the technical description of
// github.com/iplweb/dspace-turbo-frontend. Facts come from its README,
// docs/specification.md and bench/README.md (results of 7 December 2026);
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
  closing: { title: string; text: string[] }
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
  ["Strona główna", 43, 396, "13 / 74", "56 / 1348"],
  ["Strona pozycji", 47, 399, "4 / 73", "58 / 1169"],
  ["Osoba ze 190 publikacjami", 43, 476, "2 / 68", "86 / 1349"],
  ["Wyszukiwanie „dengue” (11 300 wyników)", 52, 1042, "2 / 70", "85 / 1392"],
  ["Wyszukiwanie, strona 40", 52, 924, "8 / 73", "86 / 1214"],
  ["Wyszukiwanie z fasetą tematu", 56, 955, "22 / 76", "84 / 1408"],
  ["Przeglądanie wg tytułu, strona 50", 47, 914, "2 / 67", "55 / 1124"],
]
const ROWS_EN: Content["bench"]["rows"] = [
  ["Home page", 43, 396, "13 / 74", "56 / 1,348"],
  ["Item page", 47, 399, "4 / 73", "58 / 1,169"],
  ["Person with 190 publications", 43, 476, "2 / 68", "86 / 1,349"],
  ["Search “dengue” (11,300 hits)", 52, 1042, "2 / 70", "85 / 1,392"],
  ["Search, page 40", 52, 924, "8 / 73", "86 / 1,214"],
  ["Search with a subject facet", 56, 955, "22 / 76", "84 / 1,408"],
  ["Browse by title, page 50", 47, 914, "2 / 67", "55 / 1,124"],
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
    lead: "Dane demonstracyjne DSpace 10.1 powielone 100 razy: 48 700 pozycji, 712 000 wartości metadanych, 74 100 relacji. Oba interfejsy na tym samym backendzie, Solr i PostgreSQL 17, na jednej maszynie. Pomiar z 7 grudnia 2026.",
    head: ["Strona", "Turbo", "Angular", "Turbo: zapytania / KB", "Angular: zapytania / KB"],
    rows: ROWS_PL,
    tpTitle: "Przepustowość serwera, strona pozycji (8 równoczesnych klientów, o ile nie podano inaczej)",
    tpHead: ["", "zapytań/s", "mediana"],
    tpRows: [
      ["Turbo z pamięcią podręczną (osobną w każdym procesie)", "8450", "1 ms"],
      ["Turbo z pamięcią podręczną w memcached (wspólną dla procesów)", "6074", "1 ms"],
      ["Turbo + silnik w Ruście, pamięć podręczna w memcached", "39 760", "< 1 ms"],
      ["Turbo + silnik w Ruście, memcached, 32 klientów", "40 068", "1 ms"],
      ["Turbo z pamięcią podręczną, 32 procesy i 32 klientów", "17 300", "2 ms"],
      ["Turbo bez pamięci podręcznej", "1209", "7 ms"],
      ["Turbo bez pamięci podręcznej, 32 procesy i 32 klientów", "4328", "7 ms"],
      ["Angular SSR, zwykły czytelnik (domyślnie bez cache)", "7", "1052 ms"],
      ["Angular SSR, Googlebot (cache dla robotów)", "769", "10 ms"],
      ["Jak robot: Turbo, każda z 48 700 pozycji raz, pusta pamięć podręczna", "721", "11 ms"],
      ["Jak robot: Turbo + silnik w Ruście, każda z 48 700 pozycji raz, pusta pamięć podręczna", "794", "10 ms"],
      ["Jak robot: Turbo, 32 procesy i 32 klientów", "1159", "27 ms"],
      ["Jak robot: Turbo + silnik w Ruście, 32 procesy i 32 klientów (95. percentyl: 153 ms)", "861", "11 ms"],
      ["Jak robot: Angular SSR, 2000 losowych pozycji, każda raz (Googlebot)", "4,5", "1807 ms"],
    ],
    tpNote: "Angular renderuje wyszukiwanie i przeglądanie tylko w przeglądarce (serwer wysyła pustą skorupę 1 KB), więc tych stron nie ma w tabeli przepustowości. Silnik w Ruście jest opcjonalny i stoi przed Pythonem: strony pozycji z pamięci podręcznej (Redis lub memcached) podaje sam, a resztę i każde chybienie przekazuje do Turbo. Ma swoją cenę: strony, których sam nie podaje (strona główna, wyszukiwanie), są przez niego o 6–26% wolniejsze, chybienie kosztuje ok. 0,2 ms, a robot przy 32 klientach dostaje o 29–38% mniej stron na sekundę i długi ogon opóźnień (przyczyna jeszcze nieznana).",
    method:
      "Czas do pojawienia się treści: Chromium, za każdym razem pusta pamięć przeglądarki, mediana z 5 pomiarów; zegar staje, gdy widać tytuł pozycji, pierwszy wynik albo pierwszy wpis. Turbo wypada tu wolniej niż w pomiarze z 6 grudnia (22–27 ms): wersja z 6 grudnia zmierzona dziś tą samą przeglądarką daje 35–36 ms, więc większość różnicy to środowisko testu, a reszta to cięższa strona (CSS motywu wizualnego wpisany w stronę). Przepustowość: ApacheBench z kompresją gzip; Turbo 5000 zapytań, średnia z dwóch przebiegów, Angular 400 zapytań; Turbo działa pod gunicornem z 4 procesami, chyba że podano 32. „Jak robot”: każda pozycja raz, w losowej kolejności, z pustą pamięcią podręczną i nagłówkiem User-Agent Googlebota. Obciążenie maszyny (32 wątki) na starcie pomiarów: 1,2–7,6. Skrypty, SQL do powielenia danych i surowe wyniki są w repozytorium, żeby każdy mógł pomiar powtórzyć.",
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
    lead: "DSpace 10.1 demo data multiplied ×100: 48,700 items, 712,000 metadata values, 74,100 relationships. Both interfaces on the same backend, Solr and PostgreSQL 17, on one machine. Measured on 7 December 2026.",
    head: ["Page", "Turbo", "Angular", "Turbo: requests / KB", "Angular: requests / KB"],
    rows: ROWS_EN,
    tpTitle: "Server throughput, item page (8 concurrent clients unless stated otherwise)",
    tpHead: ["", "req/s", "median"],
    tpRows: [
      ["Turbo with page cache (per process)", "8,450", "1 ms"],
      ["Turbo with page cache in memcached (shared by processes)", "6,074", "1 ms"],
      ["Turbo + Rust engine, page cache in memcached", "39,760", "< 1 ms"],
      ["Turbo + Rust engine, memcached, 32 clients", "40,068", "1 ms"],
      ["Turbo with page cache, 32 processes and 32 clients", "17,300", "2 ms"],
      ["Turbo without cache", "1,209", "7 ms"],
      ["Turbo without cache, 32 processes and 32 clients", "4,328", "7 ms"],
      ["Angular SSR, regular reader (no cache by default)", "7", "1,052 ms"],
      ["Angular SSR, Googlebot (bot cache)", "769", "10 ms"],
      ["Like a crawler: Turbo, each of the 48,700 items once, empty cache", "721", "11 ms"],
      ["Like a crawler: Turbo + Rust engine, each of the 48,700 items once, empty cache", "794", "10 ms"],
      ["Like a crawler: Turbo, 32 processes and 32 clients", "1,159", "27 ms"],
      ["Like a crawler: Turbo + Rust engine, 32 processes and 32 clients (95th percentile: 153 ms)", "861", "11 ms"],
      ["Like a crawler: Angular SSR, 2,000 random items, each once (Googlebot)", "4.5", "1,807 ms"],
    ],
    tpNote: "Angular renders search and browse pages in the browser only (the server sends an empty 1 KB shell), so they are not in the throughput table. The Rust engine is optional and sits in front of Python: it serves item pages from the page cache (Redis or memcached) itself and passes everything else, and every cache miss, to Turbo. It has a cost: pages it does not serve itself (home, search) are 6–26% slower through it, a miss costs about 0.2 ms, and a crawler at 32 clients gets 29–38% fewer pages per second with a long latency tail (cause not known yet).",
    method:
      "Time to content: Chromium with an empty browser cache for every load, median of 5; the clock stops when the item title, the first result or the first entry is visible. Turbo is slower here than in the 6 December run (22–27 ms): the 6 December version measured today in the same browser gives 35–36 ms, so most of the difference is the test environment and the rest is the heavier page (the visual theme's CSS inside the page). Throughput: ApacheBench with gzip; Turbo 5,000 requests, mean of two runs, Angular 400 requests; Turbo runs under gunicorn with 4 processes unless 32 is stated. “Like a crawler”: every item once, in random order, with an empty cache and Googlebot's User-Agent. Machine load (32 threads) at the start of the runs: 1.2–7.6. The scripts, the SQL that scales the data and the raw results are in the repository, so anyone can repeat the measurement.",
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
  },
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
