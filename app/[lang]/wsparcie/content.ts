import type { TopicContent } from "@/components/topic-page"
import { CARE_EXISTING_MARKUP_PERCENT, careMonthly, formatter, REVIEW_PRICE, TRAINING_RATE } from "../cennik/pricing"

// Scope and response times as in the care plans in cennik/content.ts; prices come from pricing.ts.
const { money } = formatter("pl", "PLN")

export const CONTENT: TopicContent = {
  h1: "Wsparcie techniczne DSpace",
  lead: "Utrzymanie i serwis repozytorium DSpace dla uczelni, instytutów i bibliotek: aktualizacje bezpieczeństwa, kopie zapasowe, usuwanie awarii i pomoc na co dzień. Także wtedy, gdy DSpace postawił ktoś inny.",
  service: "Wsparcie techniczne i utrzymanie DSpace",
  sections: [
    {
      id: "zakres",
      title: "Co obejmuje wsparcie",
      items: [
        "Aktualizacje bezpieczeństwa DSpace i oprogramowania, z którego korzysta.",
        "Szyfrowane kopie zapasowe bazy danych i plików oraz odtworzenie repozytorium po awarii.",
        "Pomoc, gdy coś przestanie działać: logowanie, wyszukiwarka, wysyłka e-maili, deponowanie prac, OAI-PMH.",
        "W opiece rozszerzonej także monitoring, instalacja nowych wersji DSpace oraz konsultacje lub szkolenia dla redaktorów i administratorów.",
      ],
    },
    {
      id: "plany",
      title: "Dwa plany wsparcia",
      table: {
        head: ["", "Opieka podstawowa", "Opieka rozszerzona"],
        rows: [
          ["Czas reakcji", "do 5 dni roboczych", "do 1 dnia roboczego"],
          ["Aktualizacje bezpieczeństwa", "tak", "tak"],
          ["Nowe wersje DSpace", "wyceniane osobno", "w cenie"],
          ["Szyfrowane kopie zapasowe", "raz w tygodniu", "codziennie"],
          ["Odtworzenie po awarii", "tak", "tak"],
          ["Monitoring", "nie", "tak"],
          ["Konsultacje lub szkolenia online", "wyceniane osobno", "4 godziny rocznie"],
          ["Cena netto, DSpace wdrożony przez nas", `${money(careMonthly("basic", "new"))} / mies.`, `${money(careMonthly("extended", "new"))} / mies.`],
          ["Cena netto, DSpace wdrożony przez kogoś innego", `${money(careMonthly("basic", "existing"))} / mies.`, `${money(careMonthly("extended", "existing"))} / mies.`],
        ],
      },
      after: ["Ceny są orientacyjne i nie stanowią oferty. Zakres i czasy reakcji ustala umowa."],
      links: [["Policz wsparcie w kalkulatorze", "/cennik#kalkulator"]],
    },
    {
      id: "przejecie",
      title: "Przejęcie działającego DSpace",
      paragraphs: ["Nie trzeba niczego stawiać od nowa. Zaczynamy od poznania instalacji:"],
      ordered: true,
      items: [
        "Dostajemy dostęp do serwera (SSH lub VPN).",
        "Robimy kopię zapasową, zanim cokolwiek zmienimy.",
        "Sprawdzamy wersję DSpace, serwer, konfigurację, kopie i wydajność.",
        "Przekazujemy listę uwag z podziałem na sprawy pilne i te, które mogą poczekać.",
        "Ustalamy plan wsparcia i osoby do kontaktu.",
      ],
      after: [
        `Przegląd kosztuje ${money(REVIEW_PRICE)} netto. Jeśli DSpace jest w wersji 7 lub starszej, najpierw potrzebna jest aktualizacja, bo te wersje nie dostają już poprawek bezpieczeństwa.`,
      ],
      links: [["Aktualizacja DSpace 5, 6 i 7 do DSpace 10", "/aktualizacja-dspace"]],
    },
    {
      id: "jednorazowo",
      title: "Pomoc jednorazowa",
      paragraphs: [
        `Masz jeden konkretny problem i nie potrzebujesz stałej umowy? Pomagamy też w ramach konsultacji online, rozliczanej godzinowo: ${money(TRAINING_RATE)} netto za godzinę.`,
      ],
      links: [["Znane problemy DSpace i ich obejścia", "/problemy"]],
    },
    {
      id: "zamowienie",
      title: "Wsparcie DSpace w zapytaniu ofertowym",
      paragraphs: ["Żeby oferty dało się porównać, w opisie przedmiotu zamówienia warto podać:"],
      items: [
        "wersję DSpace, liczbę rekordów i rozmiar plików,",
        "gdzie stoi serwer i kto nim administruje,",
        "oczekiwany czas reakcji, osobno dla awarii i dla zwykłych zgłoszeń,",
        "częstotliwość kopii zapasowych i miejsce ich przechowywania,",
        "czy nowe wersje DSpace mają być w cenie,",
        "liczbę godzin na rozbudowę, jeśli jest planowana.",
      ],
      links: [["Wzór opisu przedmiotu zamówienia na DSpace", "/przetargi"]],
    },
  ],
  faq: [
    [
      "Czy zajmiecie się repozytorium, które wdrożyła inna firma?",
      `Tak. Zaczynamy od przeglądu instalacji. Wsparcie takiego repozytorium jest o ${CARE_EXISTING_MARKUP_PERCENT}% droższe, bo utrzymujemy konfigurację, której sami nie przygotowaliśmy.`,
    ],
    [
      "Czy wsparcie obejmuje DSpace-CRIS?",
      "Tak, ale DSpace-CRIS ma szerszy zakres niż zwykły DSpace, dlatego wyceniamy je po obejrzeniu instalacji.",
    ],
    [
      "Czy musimy przenosić repozytorium na Wasz serwer?",
      "Nie. Repozytorium zostaje na serwerze uczelni albo u dostawcy, którego wybrała. Pracujemy zdalnie, przez SSH lub VPN.",
    ],
    [
      "Czy sam DSpace jest płatny?",
      "Nie. DSpace to wolne oprogramowanie bez opłat licencyjnych. Płatna jest praca: wdrożenie, utrzymanie i rozbudowa.",
    ],
  ],
  ctaTitle: "Potrzebujesz wsparcia dla DSpace?",
  ctaText: "Napisz, jaką masz wersję i co sprawia kłopot. Rozmowa o współpracy jest bezpłatna.",
}
