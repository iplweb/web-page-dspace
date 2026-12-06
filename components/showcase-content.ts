// Home page banner: three rotating slides (Turbo, AI, appearance designer).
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
  }
  ai: Slide & {
    prompt: string
    file: string
    reply: string
    fields: string[]
    approve: string
  }
  design: Slide & {
    // Screenshots in public/images/dspace-iplweb/, shown one after another.
    shots: { src: string; caption: string }[]
  }
}

// README "Benchmark": time until content visible (ms), server throughput on the
// item page (ApacheBench, 8 concurrent clients; Angular SSR as a regular
// visitor gets it, i.e. without its bot-only cache), and bytes the browser loads.
const MS = { item: [23, 436], search: [26, 1144] }
const RPS = { turboCache: 2444, turbo: 294, angular: 7 }
const KB = { item: [62, 1278], search: [56, 1227] }

const pair = (name: string, [t, a]: number[]) => ({
  name,
  bars: [
    { label: "Turbo", value: t, turbo: true },
    { label: "Angular", value: a, turbo: false },
  ],
})

const pl: ShowcaseContent = {
  region: "Możliwości",
  pause: "Zatrzymaj przewijanie",
  play: "Wznów przewijanie",
  turbo: {
    label: "Turbo",
    title: "Repozytorium do 44× szybsze",
    text: "Turbo to nowy interfejs publicznej części DSpace 10. Zamiast ciężkiej aplikacji Angular wysyła gotową stronę o wielkości kilku KB: treść pojawia się w kilkadziesiąt milisekund, a wyszukiwarki widzą ją od razu. Logowanie, deponowanie i administracja zostają w standardowym interfejsie.",
    cta: "Więcej o Turbo",
    badge: "wersja eksperymentalna",
    charts: [
      {
        title: "Czas do pojawienia się treści",
        unit: "ms",
        better: "lower",
        groups: [pair("Strona pozycji", MS.item), pair("Wyszukiwanie", MS.search)],
        note: "Przeglądarka bez pamięci podręcznej · DSpace 10.1 · 48 700 pozycji",
      },
      {
        title: "Ile zapytań na sekundę obsłuży serwer",
        unit: "zapytań/s",
        better: "higher",
        groups: [
          {
            name: "Strona pozycji",
            bars: [
              { label: "Turbo z cache", value: RPS.turboCache, turbo: true },
              { label: "Turbo", value: RPS.turbo, turbo: true },
              { label: "Angular", value: RPS.angular, turbo: false },
            ],
          },
        ],
        note: "8 równoczesnych klientów, jeden serwer · Angular dla zwykłego odwiedzającego (SSR, domyślnie bez cache)",
      },
      {
        title: "Ile pobiera przeglądarka",
        unit: "KB",
        better: "lower",
        groups: [pair("Strona pozycji", KB.item), pair("Wyszukiwanie", KB.search)],
        note: "Turbo: 2–4 zapytania na stronę · Angular: 55–85 zapytań",
      },
    ],
  },
  ai: {
    label: "Sztuczna inteligencja",
    title: "Repozytorium podłączone do sztucznej inteligencji",
    text: "Asystent AI, np. Claude, wyszukuje, poprawia metadane i deponuje pliki jako zalogowany użytkownik DSpace, z jego uprawnieniami i niczym więcej. Każdą zmianę najpierw pokazuje do akceptacji.",
    cta: "Podłącz do AI",
    prompt: "Wstaw ten PDF do repozytorium",
    file: "artykul.pdf",
    reply: "Przeczytałem dokument. Proponuję opis:",
    fields: ["Tytuł", "Autorzy", "Streszczenie", "Słowa kluczowe"],
    approve: "Zatwierdź",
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
  region: "Features",
  pause: "Pause rotation",
  play: "Resume rotation",
  turbo: {
    label: "Turbo",
    title: "A repository up to 44× faster",
    text: "Turbo is a new interface for the public part of DSpace 10. Instead of a heavy Angular application it sends a ready page of a few KB: content appears in tens of milliseconds, and search engines see it at once. Logging in, depositing and administration stay in the standard interface.",
    cta: "More about Turbo",
    badge: "experimental",
    charts: [
      {
        title: "Time until the content is visible",
        unit: "ms",
        better: "lower",
        groups: [pair("Item page", MS.item), pair("Search", MS.search)],
        note: "Empty browser cache · DSpace 10.1 · 48,700 items",
      },
      {
        title: "Requests per second the server handles",
        unit: "req/s",
        better: "higher",
        groups: [
          {
            name: "Item page",
            bars: [
              { label: "Turbo, cached", value: RPS.turboCache, turbo: true },
              { label: "Turbo", value: RPS.turbo, turbo: true },
              { label: "Angular", value: RPS.angular, turbo: false },
            ],
          },
        ],
        note: "8 concurrent clients, one server · Angular for a regular visitor (SSR, no cache by default)",
      },
      {
        title: "What the browser downloads",
        unit: "KB",
        better: "lower",
        groups: [pair("Item page", KB.item), pair("Search", KB.search)],
        note: "Turbo: 2–4 requests per page · Angular: 55–85 requests",
      },
    ],
  },
  ai: {
    label: "Artificial intelligence",
    title: "A repository connected to artificial intelligence",
    text: "An AI assistant such as Claude searches, fixes metadata and deposits files as the logged-in DSpace user, with that user's permissions and nothing more. Every change is shown for approval first.",
    cta: "Connect to AI",
    prompt: "Put this PDF in the repository",
    file: "article.pdf",
    reply: "I have read the document. Proposed description:",
    fields: ["Title", "Authors", "Abstract", "Keywords"],
    approve: "Approve",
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
