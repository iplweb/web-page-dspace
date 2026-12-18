// Home page banner "The repository of the future": rotating slides
// (in Polish first the repository test, then AI deposits works, AI builds
// reports, appearance designer). The test is Polish only, like its page.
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
  test?: Slide & {
    formLabel: string
    placeholder: string
    button: string
    points: string[]
    note: string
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

import { showcase as de } from "./showcase-i18n/de"
import { showcase as fr } from "./showcase-i18n/fr"
import { showcase as cs } from "./showcase-i18n/cs"
import { showcase as sk } from "./showcase-i18n/sk"
import { showcase as uk } from "./showcase-i18n/uk"
import { showcase as lv } from "./showcase-i18n/lv"
import { showcase as es } from "./showcase-i18n/es"
import { showcase as pt } from "./showcase-i18n/pt"

const pl: ShowcaseContent = {
  region: "Repozytorium przyszłości",
  pause: "Zatrzymaj przewijanie",
  play: "Wznów przewijanie",
  test: {
    label: "Test repozytorium",
    title: "Czy Google Scholar widzi Twoje publikacje?",
    text: "Wpisz adres repozytorium DSpace, a w minutę sprawdzimy to, z czego korzysta robot Google Scholar, i to, czy Twoja wersja DSpace ma znane luki bezpieczeństwa. Dostaniesz raport z listą poprawek i odnośnikami do dokumentacji Google.",
    cta: "Więcej o teście",
    formLabel: "Adres repozytorium",
    placeholder: "https://repozytorium.uczelnia.pl",
    button: "Przetestuj",
    points: [
      "widoczność w wyszukiwarce: robots.txt i mapa strony",
      "znaczniki citation_* na stronach rekordów",
      "dostęp do plików PDF",
      "poprawki bezpieczeństwa: znane podatności Twojej wersji",
    ],
    note: "Bezpłatnie, bez rejestracji. Test ma charakter informacyjny.",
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

export const showcaseContent: Record<string, ShowcaseContent> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
