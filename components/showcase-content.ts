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

export type ShowcaseContent = {
  region: string
  pause: string
  play: string
  turbo: Slide & {
    badge: string
    rows: { page: string; turbo: number; angular: number }[]
    note: string
  }
  ai: Slide & {
    prompt: string
    file: string
    reply: string
    fields: string[]
    approve: string
  }
  design: Slide & {
    alt: string
  }
}

const ITEM = { turbo: 23, angular: 436 }
const SEARCH = { turbo: 26, angular: 1144 }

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
    rows: [
      { page: "Strona pozycji", ...ITEM },
      { page: "Wyszukiwanie", ...SEARCH },
    ],
    note: "Czas do pojawienia się treści · DSpace 10.1 · 48 700 pozycji",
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
    alt: "Projektant wyglądu DSpace: gotowe zestawy i podgląd na żywo",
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
    rows: [
      { page: "Item page", ...ITEM },
      { page: "Search", ...SEARCH },
    ],
    note: "Time until the content is visible · DSpace 10.1 · 48,700 items",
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
    alt: "DSpace appearance designer: ready-made looks and a live preview",
  },
}

export const showcaseContent: Record<string, ShowcaseContent> = { pl, en }
