// "For contracting authorities" page. Polish only: public procurement and grant
// applications it helps with are Polish. Square brackets mark what the reader fills in.

export type Block = { title: string; items: string[] }

export const OPZ_TITLE = "Opis przedmiotu zamówienia: wdrożenie i utrzymanie repozytorium instytucjonalnego"

export const OPZ: Block[] = [
  {
    title: "1. Przedmiot zamówienia",
    items: [
      "Dostawa, instalacja, konfiguracja i uruchomienie repozytorium instytucjonalnego [nazwa Zamawiającego] opartego na oprogramowaniu o otwartym kodzie źródłowym, bez opłat licencyjnych, np. DSpace w wersji co najmniej 9 lub równoważnym.",
      "[Jeśli dotyczy] Migracja danych z obecnego systemu [nazwa systemu]: ok. [liczba] pozycji, ok. [liczba] GB plików.",
      "Szkolenia administratorów i redaktorów oraz dokumentacja w języku polskim.",
      "Utrzymanie i wsparcie techniczne przez [12] miesięcy od odbioru.",
    ],
  },
  {
    title: "2. Wymagania funkcjonalne",
    items: [
      "Deponowanie przez autorów i pracowników biblioteki, ze ścieżką akceptacji obejmującą co najmniej jeden etap weryfikacji.",
      "Konfigurowalne formularze opisu dla różnych typów zasobów (artykuł, książka, rozdział, praca dyplomowa, rozprawa doktorska, dane badawcze). Metadane w schemacie Dublin Core lub zgodnym.",
      "Struktura zbiorów i kolekcji odwzorowująca jednostki Zamawiającego.",
      "Embargo i ograniczenie dostępu do wybranych plików. Licencja (np. Creative Commons) widoczna przy pozycji.",
      "Trwałe identyfikatory pozycji (np. Handle) oraz możliwość nadawania DOI.",
      "Wyszukiwanie pełnotekstowe i fasetowe. Przeglądanie według autora, tytułu, daty i słów kluczowych.",
      "Identyfikatory ORCID autorów.",
      "Statystyki wyświetleń i pobrań dla pozycji, kolekcji i całego repozytorium.",
      "Interfejs w języku polskim i angielskim.",
      "Eksport opisów bibliograficznych (np. BibTeX, RIS).",
    ],
  },
  {
    title: "3. Interoperacyjność",
    items: [
      "Udostępnianie metadanych przez OAI-PMH, zgodnie z wytycznymi OpenAIRE dla repozytoriów literatury.",
      "Metadane dla Google Scholar (znaczniki citation_*) w kodzie strony wysyłanym do robotów wyszukiwarek. Mapa strony (sitemap).",
      "Interfejs programistyczny (REST API) do odczytu i zapisu danych.",
      "[Jeśli dotyczy] Wymiana danych z systemem [bibliografii / CRIS / PBN] Zamawiającego: [opis zakresu].",
    ],
  },
  {
    title: "4. Dostępność, bezpieczeństwo, dane osobowe",
    items: [
      "Interfejs zgodny z WCAG 2.1 na poziomie AA, zgodnie z ustawą z 4 kwietnia 2019 r. o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych. Deklaracja dostępności.",
      "Połączenia szyfrowane (HTTPS). Aktualizacje bezpieczeństwa wszystkich komponentów przez cały okres utrzymania.",
      "Kopie zapasowe bazy danych i plików [codziennie / co tydzień], przechowywane poza serwerem repozytorium, z co najmniej jednym udokumentowanym testem odtworzenia.",
      "Role i uprawnienia użytkowników. [Jeśli dotyczy] Logowanie kontem instytucji (np. Microsoft Entra ID, SAML lub OpenID Connect).",
      "Przetwarzanie danych osobowych zgodnie z RODO. Umowa powierzenia przetwarzania, jeśli Wykonawca ma dostęp do danych.",
    ],
  },
  {
    title: "5. Migracja danych",
    items: [
      "Przeniesienie wszystkich rekordów, plików, struktury kolekcji i ograniczeń dostępu.",
      "Zachowanie trwałych identyfikatorów albo przekierowanie dotychczasowych adresów na nowe.",
      "Raport z migracji z liczbą rekordów i plików przed i po przeniesieniu oraz listą wyjątków.",
      "Zamawiający udostępni próbkę danych przed złożeniem ofert: [np. 100 rekordów z plikami].",
    ],
  },
  {
    title: "6. Środowisko",
    items: [
      "[Wariant A] Zamawiający udostępnia serwer: [liczba] vCPU, [liczba] GB RAM, [liczba] GB SSD, system Linux, dostęp SSH dla Wykonawcy.",
      "[Wariant B] Wykonawca zapewnia hosting na serwerach zlokalizowanych w Unii Europejskiej.",
    ],
  },
  {
    title: "7. Szkolenia i dokumentacja",
    items: [
      "Szkolenie administratorów i redaktorów: [liczba] godzin, [online / w siedzibie Zamawiającego].",
      "Dokumentacja administratora i instrukcja dla deponujących w języku polskim.",
    ],
  },
  {
    title: "8. Utrzymanie",
    items: [
      "Czas reakcji na awarię uniemożliwiającą korzystanie z repozytorium: do [1] dnia roboczego. Pozostałe zgłoszenia: do [5] dni roboczych.",
      "Aktualizacje bezpieczeństwa i kopie zapasowe zgodnie z punktem 4.",
      "[Wariant A] Aktualizacja do nowych wersji oprogramowania w ramach wynagrodzenia. [Wariant B] Aktualizacja wyceniana osobno.",
    ],
  },
  {
    title: "9. Odbiór, gwarancja, prawa",
    items: [
      "Odbiór po testach akceptacyjnych przeprowadzonych przez Zamawiającego, protokołem odbioru.",
      "Gwarancja: [3–12] miesięcy od odbioru.",
      "Przekazanie Zamawiającemu konfiguracji oraz kodu źródłowego modyfikacji wykonanych na jego potrzeby, z prawem do ich dalszego używania i zmieniania, także przez innych wykonawców.",
    ],
  },
  {
    title: "10. Termin",
    items: [
      "Uruchomienie repozytorium w ciągu [8–12] tygodni od udostępnienia serwera. [Jeśli dotyczy] Migracja w ciągu [4] tygodni od przekazania kompletu danych.",
    ],
  },
]

export const PITFALLS: { title: string; text: string }[] = [
  {
    title: "Certyfikat partnera jako kryterium",
    text: "DSpace jest otwarty i nie wymaga autoryzacji producenta. Kryterium typu „certyfikat partnera organizacji X” nie mówi nic o jakości wdrożenia, a wyklucza część wykonawców. Lepiej oceniać doświadczenie: wdrożenia z referencjami i adresami działających repozytoriów.",
  },
  {
    title: "Nazwa produktu bez „lub równoważny”",
    text: "Jeśli opis wskazuje konkretny produkt, potrzebny jest dopisek „lub równoważny” i kryteria równoważności (art. 99 ust. 5 Pzp). Wzór powyżej opisuje wymagania funkcjami, a DSpace podaje tylko jako przykład.",
  },
  {
    title: "Wygórowane warunki udziału",
    text: "Warunki mają być proporcjonalne do przedmiotu zamówienia (art. 112 ust. 1 Pzp). Pięć wdrożeń za milion złotych przy repozytorium za kilkadziesiąt tysięcy zawęża konkurencję i podnosi ceny.",
  },
  {
    title: "Sama cena",
    text: "Przy usłudze utrzymania liczy się też czas reakcji, okres gwarancji i termin realizacji. Warto wpisać je jako kryteria albo opisać je wprost w wymaganiach.",
  },
  {
    title: "Brak praw do konfiguracji",
    text: "Bez obowiązku przekazania konfiguracji i kodu zmian kolejny wykonawca zaczyna od zera, a instytucja zostaje związana z obecnym.",
  },
  {
    title: "Migracja „w ciemno”",
    text: "Bez próbki danych wykonawcy wyceniają migrację z dużym zapasem albo pomijają trudne przypadki. Próbka ok. 100 rekordów z plikami wystarczy, żeby ceny były realne.",
  },
]

export type Fragment = { title: string; text: string }

// {care} is replaced with the yearly price of basic care from the price list.
export const FRAGMENTS: Fragment[] = [
  {
    title: "Opis rozwiązania",
    text: "Repozytorium zostanie zbudowane na oprogramowaniu DSpace, najczęściej używanym na świecie otwartym systemie repozytoriów instytucjonalnych, z którego korzysta ponad 2000 instytucji. Oprogramowanie jest bezpłatne i rozwijane przez społeczność uczelni i bibliotek. Repozytorium udostępni publikacje i dane w otwartym dostępie, z trwałymi identyfikatorami, opisami w standardzie Dublin Core i interfejsem zgodnym z WCAG 2.1 AA.",
  },
  {
    title: "Otwarta nauka i zasady FAIR",
    text: "Repozytorium spełni wymóg deponowania publikacji w otwartym repozytorium, stawiany m.in. w projektach Horyzontu Europa i w polityce otwartego dostępu NCN. Zasoby będą łatwe do znalezienia (OAI-PMH, OpenAIRE, Google Scholar, trwałe identyfikatory, DOI), dostępne (otwarte pliki, embargo tam, gdzie wymaga go wydawca), interoperacyjne (Dublin Core, standardowe protokoły) i gotowe do ponownego użycia (licencje Creative Commons przy każdej pozycji).",
  },
  {
    title: "Wskaźniki",
    text: "Proponowane wskaźniki produktu i rezultatu: liczba pozycji udostępnionych w otwartym dostępie [liczba] w ciągu [okres]; liczba pobrań plików rocznie [liczba]; liczba przeszkolonych redaktorów [liczba]; zgodność z WCAG 2.1 AA potwierdzona audytem; rejestracja repozytorium w OpenAIRE i OpenDOAR.",
  },
  {
    title: "Trwałość projektu",
    text: "Po zakończeniu projektu repozytorium będzie utrzymywane przez [nazwa instytucji] ze środków własnych, w ramach umowy serwisowej obejmującej aktualizacje bezpieczeństwa, kopie zapasowe poza serwerem i wsparcie techniczne. Szacowany koszt utrzymania wynosi ok. {care} netto rocznie. Oprogramowanie nie wymaga opłat licencyjnych, a konfiguracja i kod zmian należą do instytucji, więc utrzymanie można powierzyć dowolnemu wykonawcy.",
  },
  {
    title: "Ryzyka i ich ograniczenie",
    text: "Utrata danych: codzienne kopie zapasowe przechowywane poza serwerem i okresowy test odtworzenia. Uzależnienie od dostawcy: otwarte oprogramowanie, przekazanie konfiguracji i kodu zmian. Opóźnienie migracji: próbka danych analizowana przed rozpoczęciem prac, raport z liczbą rekordów przed i po migracji. Niska liczba depozytów: szkolenia dla autorów i redaktorów, prosty formularz zgłoszeniowy.",
  },
]
