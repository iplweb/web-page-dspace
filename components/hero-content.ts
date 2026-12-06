// Home page hero: what this practice offers that a plain DSpace does not.
// Figures for Turbo come from the benchmark in github.com/iplweb/dspace-turbo-frontend
// (README, "Benchmark": DSpace 10.1 demo data ×100 = 48,700 items, Chromium,
// empty cache, median of 5, time until the content is visible). Keep them in step.
// A language without content here shows English.

export type HeroContent = {
  eyebrow: string
  title: string
  subtitle: string
  download: string
  turbo: {
    label: string
    badge: string
    rows: { page: string; turbo: number; angular: number }[]
    times: string
    note: string
  }
  ai: {
    label: string
    prompt: string
    reply: string
  }
  upgrade: {
    label: string
  }
  plus: {
    label: string
    lead: string
    items: string[]
    more: string
  }
}

// Shared numbers (ms); "times" is item ≈ 19×, search ≈ 44×.
const ITEM = { turbo: 23, angular: 436 }
const SEARCH = { turbo: 26, angular: 1144 }

const pl: HeroContent = {
  eyebrow: "DSpace 10 · wdrożenia · opieka · open source",
  title: "Repozytorium DSpace szybsze, mądrzejsze i zawsze aktualne",
  subtitle:
    "Aktualizuję DSpace z każdej wersji do DSpace 10, dokładam funkcje, o które proszą biblioteki, podłączam sztuczną inteligencję i przyspieszam stronę publiczną od kilkunastu do kilkudziesięciu razy. Wszystko na otwartych licencjach.",
  download: "Pobierz DSpace 10 +",
  turbo: {
    label: "Turbo kontra Angular",
    badge: "eksperymentalny",
    rows: [
      { page: "Strona pozycji", ...ITEM },
      { page: "Wyszukiwanie", ...SEARCH },
    ],
    times: "do 44× szybciej",
    note: "Czas do pojawienia się treści, 48 700 pozycji",
  },
  ai: {
    label: "Sztuczna inteligencja (MCP)",
    prompt: "wstaw ten PDF do repozytorium",
    reply: "tytuł, autorzy, streszczenie i słowa kluczowe gotowe do akceptacji",
  },
  upgrade: {
    label: "Aktualizacja wersji",
  },
  plus: {
    label: "DSpace 10 +",
    lead: "Czego nie ma w standardowym DSpace, a jest u mnie:",
    items: [
      "projektant wyglądu, 16 gotowych zestawów",
      "tryb jasny i ciemny",
      "szybkie wyszukiwanie w trakcie pisania",
      "cytowanie: APA, BibTeX, RIS…",
      "obserwowanie kolekcji (e-mail, RSS)",
      "konfigurator w przeglądarce",
      "przejęcie istniejącego DSpace 7–9",
    ],
    more: "Wszystkie funkcje",
  },
}

const en: HeroContent = {
  eyebrow: "DSpace 10 · deployment · support · open source",
  title: "A DSpace repository that is faster, smarter and always up to date",
  subtitle:
    "I upgrade DSpace from any version to DSpace 10, add the features libraries ask for, connect artificial intelligence and make the public site load many times faster. All under open licences.",
  download: "Download DSpace 10 +",
  turbo: {
    label: "Turbo versus Angular",
    badge: "experimental",
    rows: [
      { page: "Item page", ...ITEM },
      { page: "Search", ...SEARCH },
    ],
    times: "up to 44× faster",
    note: "Time until the content is visible, 48,700 items",
  },
  ai: {
    label: "Artificial intelligence (MCP)",
    prompt: "put this PDF in the repository",
    reply: "title, authors, abstract and keywords ready for approval",
  },
  upgrade: {
    label: "Version upgrade",
  },
  plus: {
    label: "DSpace 10 +",
    lead: "What standard DSpace lacks and mine has:",
    items: [
      "appearance designer, 16 ready-made looks",
      "light and dark mode",
      "search as you type",
      "citations: APA, BibTeX, RIS…",
      "follow collections (e-mail, RSS)",
      "configurator in the browser",
      "takeover of an existing DSpace 7–9",
    ],
    more: "All features",
  },
}

export const heroContent: Record<string, HeroContent> = { pl, en }
