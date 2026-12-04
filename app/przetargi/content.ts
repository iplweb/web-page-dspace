// "For contracting authorities" page. Polish only: public procurement and grant
// applications it helps with are Polish. Square brackets mark what the reader fills in.

export type Block = { title: string; items: string[] }

export const OPZ_TITLE = "Opis przedmiotu zamówienia: wdrożenie i utrzymanie repozytorium instytucjonalnego"

export const OPZ: Block[] = [
  {
    title: "1. Przedmiot zamówienia",
    items: [
      "Dostawa, instalacja, konfiguracja i uruchomienie repozytorium instytucjonalnego [nazwa Zamawiającego] opartego na oprogramowaniu o otwartym kodzie źródłowym, bez opłat licencyjnych, spełniającym wymagania z punktów 2–4.",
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
      "Interfejs zgodny z WCAG 2.1 na poziomie AA, zgodnie z ustawą z 4 kwietnia 2019 r. o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych. Deklarację dostępności publikuje Zamawiający, Wykonawca dostarcza informacje potrzebne do jej przygotowania.",
      "Połączenia szyfrowane (HTTPS). Aktualizacje bezpieczeństwa wszystkich komponentów przez cały okres utrzymania.",
      "Kopie zapasowe bazy danych i plików [codziennie / co tydzień], przechowywane poza serwerem repozytorium, z co najmniej jednym udokumentowanym testem odtworzenia.",
      "Role i uprawnienia użytkowników. [Jeśli dotyczy] Logowanie kontem instytucji (np. Microsoft Entra ID, SAML lub OpenID Connect).",
      "Przetwarzanie danych osobowych zgodnie z RODO. Umowa powierzenia przetwarzania (art. 28 RODO), jeśli Wykonawca przetwarza dane osobowe w imieniu Zamawiającego.",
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
      "Przekazanie Zamawiającemu konfiguracji oraz kodu źródłowego modyfikacji wykonanych na jego potrzeby, wraz z [przeniesieniem autorskich praw majątkowych / licencją] na polach eksploatacji określonych w umowie, tak aby Zamawiający mógł je dalej używać i zmieniać, także przy pomocy innych wykonawców. [Treść tego zapisu uzgodnijcie z prawnikiem.]",
    ],
  },
  {
    title: "10. Termin",
    items: [
      "Uruchomienie repozytorium w ciągu [6–8] tygodni od udostępnienia serwera i uzgodnienia struktury zbiorów (instalacja, testy i szkolenia). [Jeśli dotyczy] Migracja w ciągu [2–4] tygodni od przekazania kompletu danych.",
    ],
  },
]

export const PITFALLS: { title: string; text: string }[] = [
  {
    title: "Certyfikat partnera jako warunek albo kryterium",
    text: "DSpace jest otwarty i nie wymaga autoryzacji producenta. Certyfikat partnera nie mówi nic o jakości wdrożenia, a wyklucza część wykonawców. Zamiast niego w warunkach udziału można wymagać proporcjonalnego doświadczenia, np. jednego lub dwóch wdrożeń repozytorium z referencjami (art. 112 Pzp). Doświadczenia samego wykonawcy nie ocenia się w kryteriach oceny ofert (art. 241 ust. 3 Pzp). W kryteriach można ocenić doświadczenie osób skierowanych do realizacji, jeśli ma wpływ na jakość wykonania (art. 242 ust. 2 pkt 5 Pzp).",
  },
  {
    title: "Nazwa produktu w opisie",
    text: "Opis przedmiotu zamówienia powinien być neutralny. Nazwę produktu można wskazać tylko wyjątkowo, gdy nie da się opisać zamówienia wystarczająco precyzyjnie, z dopiskiem „lub równoważny” (art. 99 ust. 5 Pzp) i z kryteriami równoważności (art. 99 ust. 6 Pzp). Wzór powyżej opisuje wymagania funkcjami i nie podaje nazwy produktu.",
  },
  {
    title: "Wygórowane warunki udziału",
    text: "Warunki mają być proporcjonalne do przedmiotu zamówienia (art. 112 ust. 1 Pzp). Pięć wdrożeń za milion złotych przy repozytorium za kilkadziesiąt tysięcy zawęża konkurencję i podnosi ceny.",
  },
  {
    title: "Sama cena",
    text: "Przy usłudze utrzymania liczy się też czas reakcji, okres gwarancji i termin realizacji. Można je wpisać jako kryteria oceny albo jako wymagania w opisie. Część zamawiających publicznych może nadać cenie wagę powyżej 60% tylko wtedy, gdy opisze w zamówieniu standardy jakościowe (art. 246 Pzp).",
  },
  {
    title: "Brak praw do konfiguracji",
    text: "Bez obowiązku przekazania konfiguracji i kodu zmian kolejny wykonawca zaczyna od zera, a instytucja zostaje związana z obecnym.",
  },
  {
    title: "Migracja „w ciemno”",
    text: "Bez próbki danych wykonawcy wyceniają migrację z dużym zapasem albo pomijają trudne przypadki. Wystarczy reprezentatywna próbka ok. 100 rekordów z plikami, w miarę możliwości bez danych osobowych, udostępniona wszystkim wykonawcom.",
  },
  {
    title: "Zamówienie poniżej progu",
    text: "Wiele wdrożeń repozytorium ma wartość poniżej progu stosowania Pzp. Wtedy obowiązuje regulamin zamówień Waszej instytucji, ale neutralny opis i proporcjonalne warunki warto stosować tak samo.",
  },
]

export type Fragment = { title: string; text: string }

// {basic} and {extended} are replaced with yearly prices of care from the price list.
export const FRAGMENTS: Fragment[] = [
  {
    title: "Opis rozwiązania",
    text: "Repozytorium zostanie zbudowane na otwartym oprogramowaniu do repozytoriów instytucjonalnych (np. DSpace, z którego według projektu DSpace korzysta ponad 2000 instytucji). Oprogramowanie jest bezpłatne i rozwijane przez społeczność uczelni i bibliotek. Repozytorium udostępni publikacje i dane z trwałymi identyfikatorami, opisami w standardzie Dublin Core i interfejsem dostosowanym do WCAG 2.1 AA [jeśli audyt dostępności jest w zakresie projektu].",
  },
  {
    title: "Otwarta nauka i zasady FAIR",
    text: "Repozytorium umożliwi spełnienie obowiązków otwartego dostępu wynikających z umowy o finansowanie. W Horyzoncie Europa publikacje recenzowane trzeba udostępnić w otwartym dostępie natychmiast, zwykle na licencji CC BY. Wymagania innych programów, np. NCN, sprawdźcie w regulaminie konkursu i umowie. Zasoby będą łatwe do znalezienia (OAI-PMH, OpenAIRE, Google Scholar, trwałe identyfikatory), dostępne (otwarte pliki; embargo tylko tam, gdzie pozwalają na nie warunki finansowania), interoperacyjne (Dublin Core, standardowe protokoły) i gotowe do ponownego użycia (licencja przy każdej pozycji).",
  },
  {
    title: "Wskaźniki",
    text: "Proponowane wskaźniki produktu i rezultatu: liczba pozycji udostępnionych w otwartym dostępie [liczba] w ciągu [okres]; liczba pobrań plików rocznie [liczba]; liczba przeszkolonych redaktorów [liczba]; [jeśli audyt jest w zakresie projektu] zgodność z WCAG 2.1 AA potwierdzona audytem; rejestracja repozytorium w OpenAIRE i OpenDOAR.",
  },
  {
    title: "Trwałość projektu",
    text: "Po zakończeniu projektu repozytorium będzie utrzymywane przez [nazwa instytucji] ze środków własnych, w ramach umowy serwisowej. Szacowany koszt: ok. {basic} netto rocznie przy podstawowym zakresie (aktualizacje bezpieczeństwa, kopie zapasowe raz w tygodniu, reakcja do 5 dni roboczych) albo ok. {extended} netto rocznie przy rozszerzonym (codzienne kopie, monitoring, nowe wersje oprogramowania, reakcja do 1 dnia roboczego). Do tego koszt serwera lub hostingu. Oprogramowanie nie wymaga opłat licencyjnych, a konfiguracja i kod zmian będą przekazane instytucji, więc utrzymanie można powierzyć dowolnemu wykonawcy.",
  },
  {
    title: "Ryzyka i ich ograniczenie",
    text: "Utrata danych: regularne kopie zapasowe przechowywane poza serwerem i okresowy test odtworzenia. Uzależnienie od dostawcy: otwarte oprogramowanie, przekazanie konfiguracji i kodu zmian. Opóźnienie migracji: próbka danych analizowana przed rozpoczęciem prac, raport z liczbą rekordów przed i po migracji. Niska liczba depozytów: szkolenia dla autorów i redaktorów, prosty formularz zgłoszeniowy.",
  },
]
