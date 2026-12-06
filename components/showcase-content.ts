// Home page banner "The repository of the future": four rotating slides
// (DSpace Turbo Frontend, AI deposits works, AI builds reports, appearance designer).
// Turbo figures come from the benchmark in github.com/iplweb/dspace-turbo-frontend
// (README, "Benchmark": DSpace 10.1 demo data ×100 = 48,700 items, Chromium,
// empty cache, median of 5, time until the content is visible). Keep them in step.
// A language without content here shows English.

export type Slide = {
  label: string
  title: string
  text: string
  cta: string
}

// One bar chart of the Turbo slide. `better`: which end wins; the multiplier
// shown per group is best vs worst bar.
export type Chart = {
  title: string
  unit: string
  better: "lower" | "higher"
  groups: { name: string; bars: { label: string; value: number; turbo: boolean }[] }[]
  note: string
}

export type ShowcaseContent = {
  region: string
  pause: string
  play: string
  turbo: Slide & {
    badge: string
    charts: Chart[]
    method: string
    closing: { title: string; text: string[] }
  }
  ai: Slide & {
    prompt: string
    file: string
    reply: string
    fields: string[]
    approve: string
  }
  reports: Slide & {
    points: string[]
    // Pages of the sample report (public/), first PL or EN by language.
    pages: string[]
    alt: string
  }
  design: Slide & {
    // Screenshots in public/images/dspace-iplweb/, shown one after another.
    shots: { src: string; caption: string }[]
  }
}

// README "Benchmark" (DSpace 10.1 demo data ×100 = 48,700 items; Chromium,
// empty cache, median of 5). Pairs are [Turbo, Angular].
// Time until the content is visible (ms):
const MS = { item: [23, 436], person: [24, 392], search: [26, 1144], browse: [22, 938] }
// Requests the browser makes for one page:
const REQ = { item: [4, 57], person: [2, 86], search: [2, 85] }
// Data the browser downloads (KB):
const KB = { item: [62, 1278], search: [56, 1227] }
// Server throughput on the item page, req/s (ApacheBench, 8 concurrent clients).
// Compared like with like: no cache on either side, and each side's own cache
// (Angular SSR caches only for search-engine bots).
const RPS = { plain: [294, 7], cached: [2444, 739] }

const pair = (name: string, [t, a]: number[]) => ({
  name,
  bars: [
    { label: "Turbo Frontend", value: t, turbo: true },
    { label: "Angular", value: a, turbo: false },
  ],
})

const pl: ShowcaseContent = {
  region: "Repozytorium przyszłości",
  pause: "Zatrzymaj przewijanie",
  play: "Wznów przewijanie",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Repozytorium do 44× szybsze",
    text: "DSpace Turbo Frontend to nowy interfejs publicznej części DSpace 10. Zamiast ciężkiej aplikacji Angular wysyła gotową stronę o wielkości kilku KB: treść pojawia się w kilkadziesiąt milisekund, a wyszukiwarki widzą ją od razu. Logowanie, deponowanie i administracja zostają w standardowym interfejsie.",
    cta: "Więcej o DSpace Turbo Frontend",
    badge: "wersja eksperymentalna",
    charts: [
      {
        title: "Czas do pojawienia się treści: pozycja i osoba",
        unit: "ms",
        better: "lower",
        groups: [pair("Strona pozycji", MS.item), pair("Osoba ze 190 publikacjami", MS.person)],
        note: "Przeglądarka bez pamięci podręcznej · mediana z 5 pomiarów",
      },
      {
        title: "Czas do pojawienia się treści: wyszukiwanie i przeglądanie",
        unit: "ms",
        better: "lower",
        groups: [pair("Wyszukiwanie (11 300 wyników)", MS.search), pair("Przeglądanie wg tytułu, strona 50", MS.browse)],
        note: "Przeglądarka bez pamięci podręcznej · mediana z 5 pomiarów",
      },
      {
        title: "Ile zapytań na sekundę obsłuży serwer",
        unit: "zapytań/s",
        better: "higher",
        groups: [pair("Bez pamięci podręcznej", RPS.plain), pair("Z pamięcią podręczną", RPS.cached)],
        note: "Strona pozycji, 8 równoczesnych klientów · cache Angulara działa tylko dla robotów wyszukiwarek",
      },
      {
        title: "Ile zapytań wysyła przeglądarka",
        unit: "",
        better: "lower",
        groups: [pair("Strona pozycji", REQ.item), pair("Wyszukiwanie", REQ.search)],
        note: "Liczba zapytań HTTP potrzebnych do wyświetlenia jednej strony",
      },
      {
        title: "Ile danych pobiera przeglądarka",
        unit: "KB",
        better: "lower",
        groups: [pair("Strona pozycji", KB.item), pair("Wyszukiwanie", KB.search)],
        note: "Przeglądarka bez pamięci podręcznej",
      },
    ],
    method: "DSpace 10.1, 48 700 pozycji, wspólna baza danych i Solr · metodologia i surowe dane",
    closing: {
      title: "To nie jest moje ostatnie słowo",
      text: [
        "DSpace Turbo Frontend da się kiedyś przepisać w czymś jeszcze szybszym. Nie chodzi tu o konkretną technologię.",
        "To propozycja korekty jednego założenia: publiczne strony repozytorium lepiej przygotować na serwerze, niż składać je w przeglądarce. Cała reszta zostaje tak, jak zaprojektowali ją autorzy DSpace, z pełnym szacunkiem dla ich pracy: ta sama baza danych, ten sam Solr, ten sam DSpace pod spodem.",
      ],
    },
  },
  ai: {
    label: "AI: wprowadzanie prac",
    title: "AI doda pracę za Ciebie",
    text: "Wystarczy dać asystentowi AI, np. Claude, plik PDF i poprosić o wstawienie go do repozytorium. Asystent sam przeczyta dokument, zaproponuje tytuł, autorów, streszczenie i słowa kluczowe, a pracę zdeponuje jako zalogowany użytkownik DSpace, z jego uprawnieniami i niczym więcej. Każdą zmianę najpierw pokazuje do akceptacji.",
    cta: "Podłącz do AI",
    prompt: "Wstaw ten PDF do repozytorium",
    file: "artykul.pdf",
    reply: "Przeczytałem dokument. Proponuję opis:",
    fields: ["Tytuł", "Autorzy", "Streszczenie", "Słowa kluczowe"],
    approve: "Zatwierdź",
  },
  reports: {
    label: "AI: raporty i dane",
    title: "AI stworzy dowolny raport",
    text: "Z jednego polecenia asystent odpytuje całe repozytorium i składa raport przekrojowy. Uzupełnia też to, czego w rekordach brakuje. Każdą zmianę w repozytorium najpierw pokazuje do akceptacji.",
    cta: "Zobacz przykładowy raport",
    points: [
      "raporty przekrojowe: kolekcje, trendy w czasie, jakość metadanych",
      "sylwetka badacza na podstawie jego prac",
      "streszczenia z pełnych tekstów",
      "dopisywanie brakujących prac i danych",
    ],
    pages: ["/ai-report-pl-1.png", "/ai-report-pl-2.png"],
    alt: "Raport przekrojowy przygotowany przez AI z repozytorium DSpace",
  },
  design: {
    label: "Wygląd",
    title: "Wygląd repozytorium bez programisty",
    text: "Projektant wyglądu: 16 gotowych zestawów (uczelnia, muzeum, czasopismo, biblioteka cyfrowa i inne), osobno układ strony i kolorystyka, tryb jasny i ciemny, podgląd na komputerze, tablecie i telefonie. Publikacja jednym kliknięciem.",
    cta: "Zobacz projektanta",
    shots: [
      { src: "designer-sets", caption: "Gotowe zestawy i podgląd na żywo" },
      { src: "presets-collage", caption: "Strona główna w każdym z 16 zestawów" },
      { src: "designer-colours", caption: "Kolorystyka: 16 palet, w trybie jasnym i ciemnym" },
      { src: "designer-mobile", caption: "Podgląd na telefonie" },
      { src: "home-university-dark", caption: "Tryb ciemny" },
    ],
  },
}

const en: ShowcaseContent = {
  region: "The repository of the future",
  pause: "Pause rotation",
  play: "Resume rotation",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "A repository up to 44× faster",
    text: "DSpace Turbo Frontend is a new interface for the public part of DSpace 10. Instead of a heavy Angular application it sends a ready page of a few KB: content appears in tens of milliseconds, and search engines see it at once. Logging in, depositing and administration stay in the standard interface.",
    cta: "More about DSpace Turbo Frontend",
    badge: "experimental",
    charts: [
      {
        title: "Time until content is visible: item and person",
        unit: "ms",
        better: "lower",
        groups: [pair("Item page", MS.item), pair("Person with 190 publications", MS.person)],
        note: "Empty browser cache · median of 5 runs",
      },
      {
        title: "Time until content is visible: search and browse",
        unit: "ms",
        better: "lower",
        groups: [pair("Search (11,300 hits)", MS.search), pair("Browse by title, page 50", MS.browse)],
        note: "Empty browser cache · median of 5 runs",
      },
      {
        title: "Requests per second the server handles",
        unit: "req/s",
        better: "higher",
        groups: [pair("No cache", RPS.plain), pair("With cache", RPS.cached)],
        note: "Item page, 8 concurrent clients · Angular's cache serves search-engine bots only",
      },
      {
        title: "Requests the browser makes",
        unit: "",
        better: "lower",
        groups: [pair("Item page", REQ.item), pair("Search", REQ.search)],
        note: "HTTP requests needed to show one page",
      },
      {
        title: "Data the browser downloads",
        unit: "KB",
        better: "lower",
        groups: [pair("Item page", KB.item), pair("Search", KB.search)],
        note: "Empty browser cache",
      },
    ],
    method: "DSpace 10.1, 48,700 items, shared database and Solr · method and raw data",
    closing: {
      title: "This is not my final word",
      text: [
        "DSpace Turbo Frontend could one day be rewritten in something faster still. It is not about a particular technology.",
        "It proposes a correction to one assumption: the public pages of a repository are better prepared on the server than assembled in the browser. Everything else stays as the DSpace authors designed it, with full respect for their work: the same database, the same Solr, the same DSpace underneath.",
      ],
    },
  },
  ai: {
    label: "AI: depositing works",
    title: "AI adds the work for you",
    text: "Give an AI assistant such as Claude a PDF and ask it to put the file in the repository. The assistant reads the document itself, proposes the title, authors, abstract and keywords, and deposits the work as the logged-in DSpace user, with that user's permissions and nothing more. Every change is shown for approval first.",
    cta: "Connect to AI",
    prompt: "Put this PDF in the repository",
    file: "article.pdf",
    reply: "I have read the document. Proposed description:",
    fields: ["Title", "Authors", "Abstract", "Keywords"],
    approve: "Approve",
  },
  reports: {
    label: "AI: reports and data",
    title: "AI builds any report you need",
    text: "From one prompt the assistant queries the whole repository and puts together a cross-cutting report. It also fills in what the records lack. Every change to the repository is shown for approval first.",
    cta: "See a sample report",
    points: [
      "cross-cutting reports: collections, trends over time, metadata quality",
      "a researcher profile built from their works",
      "abstracts from full texts",
      "adding missing works and data",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "A cross-cutting report prepared by AI from a DSpace repository",
  },
  design: {
    label: "Appearance",
    title: "The repository's look, without a programmer",
    text: "Appearance designer: 16 ready-made looks (university, museum, journal, digital library and more), page layout and colours chosen separately, light and dark mode, preview on desktop, tablet and phone. Published with one click.",
    cta: "See the designer",
    shots: [
      { src: "designer-sets", caption: "Ready-made looks and a live preview" },
      { src: "presets-collage", caption: "The home page in each of the 16 looks" },
      { src: "designer-colours", caption: "Colours: 16 palettes, in light and dark mode" },
      { src: "designer-mobile", caption: "Preview on a phone" },
      { src: "home-university-dark", caption: "Dark mode" },
    ],
  },
}

export const showcaseContent: Record<string, ShowcaseContent> = { pl, en }
