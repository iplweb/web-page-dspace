import type { TopicContent } from "@/components/topic-page"
import { BASE_PRICE, formatter, MIGRATIONS, REVIEW_PRICE } from "../cennik/pricing"

const { money, range } = formatter("pl", "PLN")
const migration = (id: "upgrade" | "dspace") => range(MIGRATIONS.find((m) => m.id === id)!)

// Releases checked on github.com/DSpace/DSpace/releases on 24 December 2026.
export const CONTENT: TopicContent = {
  h1: "Aktualizacja DSpace 5, 6 i 7 do DSpace 10",
  lead: "DSpace 7 i starsze wersje nie dostają już poprawek bezpieczeństwa. Przenosimy repozytorium do DSpace 10 razem z rekordami, plikami i kontami, a stare linki do prac dalej działają.",
  service: "Aktualizacja i migracja DSpace do wersji 10",
  sections: [
    {
      id: "wersje",
      title: "Które wersje DSpace są wspierane",
      table: {
        head: ["Wersja", "Poprawki bezpieczeństwa", "Co zrobić"],
        rows: [
          ["DSpace 10", "tak, najnowsza to 10.2 (grudzień 2026)", "instalować kolejne poprawki"],
          ["DSpace 9", "tak, najnowsza to 9.5 (grudzień 2026)", "zaktualizować do 9.5, przejście na 10 zaplanować"],
          ["DSpace 8", "tak, najnowsza to 8.6 (grudzień 2026)", "zaktualizować do 8.6, przejście na 10 zaplanować"],
          ["DSpace 7", "nie, ostatnia to 7.6.7 (maj 2026)", "przejść na DSpace 10"],
          ["DSpace 6, 5 i starsze", "nie, od 2023 roku lub dłużej", "przejść na DSpace 10"],
        ],
      },
      after: [
        "16 grudnia 2026 ogłoszono 17 luk bezpieczeństwa w DSpace. Poprawki wydano tylko dla wersji 8, 9 i 10, choć część luk dotyczy też starszych.",
      ],
      links: [
        ["Luki z grudnia 2026: co jest zagrożone i co zrobić", "/problemy#luki-2026-12"],
        ["Wydania DSpace na GitHubie", "https://github.com/DSpace/DSpace/releases"],
      ],
    },
    {
      id: "z-5-i-6",
      title: "Z DSpace 5 lub 6: nowy interfejs, te same dane",
      paragraphs: [
        "W DSpace 7 zniknęły oba dawne interfejsy, XMLUI i JSPUI. Dlatego przejście z wersji 5 lub 6 to coś więcej niż zwykła aktualizacja:",
      ],
      items: [
        "Rekordy, pliki, kolekcje, konta i uprawnienia przechodzą do nowej wersji. DSpace sam przebudowuje bazę danych.",
        "Wygląd trzeba przygotować od nowa, bo stare motywy XMLUI i JSPUI nie działają.",
        "Formularze zgłoszeniowe i konfigurację przepisuje się do nowego formatu.",
        "Statystyki wyświetleń i pobrań przenosi się osobno, bo leżą w wyszukiwarce Solr, a nie w bazie danych.",
        "Własne zmiany w kodzie trzeba przejrzeć. Część z nich DSpace 10 ma już w standardzie.",
      ],
    },
    {
      id: "z-7-8-9",
      title: "Z DSpace 7, 8 lub 9: prostsza droga",
      paragraphs: [
        "Interfejs i sposób działania są już te same. Aktualizujemy DSpace oraz to, czego wymaga: Javę, Solr i Node.js. Własne zmiany w interfejsie trzeba przenieść na nową wersję i sprawdzić.",
      ],
      links: [["Wymagania serwera dla DSpace 10", "/wymagania"]],
    },
    {
      id: "przebieg",
      title: "Jak przebiega aktualizacja",
      ordered: true,
      items: [
        "Przegląd obecnej instalacji: wersja, dane, własne zmiany, integracje.",
        "Kopia zapasowa i próbna aktualizacja obok działającego repozytorium.",
        "Sprawdzenie na kopii: liczba rekordów i plików, wyszukiwanie, logowanie, deponowanie, OAI-PMH.",
        "Wygląd, formularze i integracje w nowej wersji. Uczelnia testuje i zgłasza uwagi.",
        "Przełączenie w ustalonym terminie. Na ten czas wstrzymuje się dodawanie prac.",
        "Przekierowania starych adresów i kontrola po uruchomieniu.",
      ],
    },
    {
      id: "linki",
      title: "Co z linkami i widocznością w Google",
      paragraphs: [
        "Adresy Handle zostają bez zmian. Dawne adresy /xmlui/ i /jspui/ przekierowujemy na odpowiednie rekordy, a nie na stronę główną. Dzięki temu działają linki z publikacji i katalogów, a Google nie traci zaindeksowanych stron.",
      ],
      links: [
        ["Zmiana adresu repozytorium a Google Scholar", "/problemy#zmiana-adresu"],
        ["Sprawdź swoje repozytorium pod kątem Google Scholar", "/google-scholar"],
      ],
    },
    {
      id: "cena",
      title: "Ile to kosztuje",
      items: [
        `DSpace 7, 8 lub 9: aktualizacja ${migration("upgrade")} netto oraz przegląd instalacji ${money(REVIEW_PRICE)} netto.`,
        `DSpace 5, 6 i starsze: zwykle nowa instalacja DSpace 10 (${money(BASE_PRICE)} netto, z wyglądem uczelni) i przeniesienie danych (${migration("dspace")} netto). Cenę potwierdzamy po obejrzeniu repozytorium.`,
      ],
      after: ["Ceny są orientacyjne i nie stanowią oferty."],
      links: [["Policz w kalkulatorze", "/cennik#kalkulator"]],
    },
  ],
  faq: [
    [
      "Czy z DSpace 5 lub 6 trzeba przechodzić przez wszystkie wersje po kolei?",
      "Nie. Baza danych może przejść od razu do DSpace 10. Osobno przenosi się statystyki, wygląd i konfigurację.",
    ],
    [
      "Czy repozytorium będzie niedostępne?",
      "Pracujemy na kopii, więc przez większość czasu repozytorium działa normalnie. Przerwa przypada na samo przełączenie, w terminie uzgodnionym z uczelnią.",
    ],
    [
      "Czy możemy zostać przy DSpace 7?",
      "Technicznie tak, ale nowo odkryte luki nie będą już naprawiane. Jeśli aktualizacja musi poczekać, warto przynajmniej ograniczyć metody logowania do tych, których naprawdę używacie.",
    ],
    [
      "Czy można przejść na DSpace-CRIS?",
      "Tak. Jeśli repozytorium ma też obsługiwać profile naukowców i projekty, wybór między DSpace 10 a DSpace-CRIS warto omówić przed aktualizacją.",
    ],
  ],
  ctaTitle: "Masz starą wersję DSpace?",
  ctaText: "Podaj adres repozytorium. Sprawdzimy wersję i powiemy, jak wyglądałaby aktualizacja. Rozmowa jest bezpłatna.",
}
