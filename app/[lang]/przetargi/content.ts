// "For contracting authorities" page. Polish only: public procurement and grant
// applications it helps with are Polish.

// The model description of the contract is a template the reader fills in on the
// page. `{id}` in a text is replaced with the value of field `id`; an empty field
// prints as "[hint]", so the copied text shows what is still missing.
// `when` keeps an item or block only if a yes/no field is on ("migration") or a
// choice field has a given value ("server=own").

export type OpzField = {
  id: string
  label: string
  kind: "text" | "choice" | "toggle"
  hint?: string
  options?: string[]
  initial?: string | boolean
  when?: string
}

export type OpzItem = { text: string; when?: string }
export type OpzBlock = { title: string; items: OpzItem[]; when?: string }

export const OPZ_TITLE = "Opis przedmiotu zamówienia: wdrożenie i utrzymanie repozytorium instytucjonalnego"

// Initial values follow the site: /wymagania (suggested server), the price list
// (response times, timeline). Everything institution-specific starts empty.
export const OPZ_FIELD_GROUPS: { title: string; fields: OpzField[] }[] = [
  {
    title: "Zamawiający i zakres",
    fields: [
      { id: "buyer", label: "Nazwa Zamawiającego", kind: "text", hint: "nazwa Zamawiającego" },
      { id: "integration", label: "Wymiana danych z innym systemem uczelni", kind: "toggle", initial: false },
      { id: "integrationSystem", label: "Z jakim systemem", kind: "text", hint: "np. bibliografia, CRIS, PBN", when: "integration" },
      { id: "integrationScope", label: "Zakres wymiany", kind: "text", hint: "opis zakresu", when: "integration" },
      { id: "sso", label: "Logowanie kontem instytucji", kind: "toggle", initial: true },
    ],
  },
  {
    title: "Migracja",
    fields: [
      { id: "migration", label: "Migracja danych ze starego systemu", kind: "toggle", initial: true },
      { id: "oldSystem", label: "Obecny system", kind: "text", hint: "nazwa systemu", when: "migration" },
      { id: "items", label: "Liczba pozycji", kind: "text", hint: "liczba", when: "migration" },
      { id: "filesGb", label: "Objętość plików (GB)", kind: "text", hint: "liczba", when: "migration" },
      { id: "sample", label: "Próbka danych dla wykonawców", kind: "text", initial: "ok. 100 rekordów z plikami", when: "migration" },
      { id: "migrationWeeks", label: "Termin migracji (tygodnie)", kind: "text", initial: "2–4", when: "migration" },
    ],
  },
  {
    title: "Serwer i kopie zapasowe",
    fields: [
      {
        id: "server",
        label: "Kto zapewnia serwer",
        kind: "choice",
        options: ["Zamawiający", "Wykonawca (hosting)"],
        initial: "Zamawiający",
      },
      { id: "vcpu", label: "vCPU", kind: "text", initial: "4", when: "server=Zamawiający" },
      { id: "ram", label: "RAM (GB)", kind: "text", initial: "16", when: "server=Zamawiający" },
      { id: "disk", label: "Dysk SSD (GB)", kind: "text", initial: "100", when: "server=Zamawiający" },
      { id: "backups", label: "Kopie zapasowe", kind: "choice", options: ["codziennie", "co tydzień"], initial: "codziennie" },
    ],
  },
  {
    title: "Szkolenia, utrzymanie, gwarancja",
    fields: [
      { id: "trainingHours", label: "Szkolenia (godziny)", kind: "text", hint: "liczba" },
      {
        id: "trainingMode",
        label: "Forma szkoleń",
        kind: "choice",
        options: ["online", "w siedzibie Zamawiającego", "online i w siedzibie Zamawiającego"],
        initial: "online",
      },
      { id: "careMonths", label: "Utrzymanie (miesiące)", kind: "text", initial: "12" },
      { id: "responseCritical", label: "Reakcja na awarię (dni robocze)", kind: "text", initial: "1" },
      { id: "responseOther", label: "Reakcja na inne zgłoszenia (dni robocze)", kind: "text", initial: "5" },
      {
        id: "upgrades",
        label: "Nowe wersje oprogramowania",
        kind: "choice",
        options: ["w ramach wynagrodzenia", "wyceniane osobno"],
        initial: "w ramach wynagrodzenia",
      },
      { id: "warrantyMonths", label: "Gwarancja (miesiące)", kind: "text", hint: "3–12" },
      {
        id: "rights",
        label: "Prawa do konfiguracji i kodu zmian",
        kind: "choice",
        options: ["przeniesieniem autorskich praw majątkowych", "licencją"],
        initial: "licencją",
      },
      { id: "launchWeeks", label: "Termin uruchomienia (tygodnie)", kind: "text", initial: "6–8" },
    ],
  },
]

export const OPZ: OpzBlock[] = [
  {
    title: "Przedmiot zamówienia",
    items: [
      { text: "Dostawa, instalacja, konfiguracja i uruchomienie repozytorium instytucjonalnego Zamawiającego ({buyer}), opartego na oprogramowaniu o otwartym kodzie źródłowym, bez opłat licencyjnych, spełniającym wymagania z punktów 2–4." },
      { text: "Migracja danych z obecnego systemu {oldSystem}: ok. {items} pozycji, ok. {filesGb} GB plików.", when: "migration" },
      { text: "Szkolenia administratorów i redaktorów oraz dokumentacja w języku polskim." },
      { text: "Utrzymanie i wsparcie techniczne przez {careMonths} mies. od odbioru." },
    ],
  },
  {
    title: "Wymagania funkcjonalne",
    items: [
      { text: "Deponowanie przez autorów i pracowników biblioteki, ze ścieżką akceptacji obejmującą co najmniej jeden etap weryfikacji." },
      { text: "Konfigurowalne formularze opisu dla różnych typów zasobów (artykuł, książka, rozdział, praca dyplomowa, rozprawa doktorska, dane badawcze). Metadane w schemacie Dublin Core lub zgodnym." },
      { text: "Struktura zbiorów i kolekcji odwzorowująca jednostki Zamawiającego." },
      { text: "Embargo i ograniczenie dostępu do wybranych plików. Licencja (np. Creative Commons) widoczna przy pozycji." },
      { text: "Trwałe identyfikatory pozycji (np. Handle) oraz możliwość nadawania DOI." },
      { text: "Wyszukiwanie pełnotekstowe i fasetowe. Przeglądanie według autora, tytułu, daty i słów kluczowych." },
      { text: "Identyfikatory ORCID autorów." },
      { text: "Statystyki wyświetleń i pobrań dla pozycji, kolekcji i całego repozytorium." },
      { text: "Interfejs w języku polskim i angielskim." },
      { text: "Eksport opisów bibliograficznych (np. BibTeX, RIS)." },
    ],
  },
  {
    title: "Interoperacyjność",
    items: [
      { text: "Udostępnianie metadanych przez OAI-PMH, zgodnie z wytycznymi OpenAIRE dla repozytoriów literatury." },
      { text: "Metadane dla Google Scholar (znaczniki citation_*) w kodzie strony wysyłanym do robotów wyszukiwarek. Mapa strony (sitemap)." },
      { text: "Interfejs programistyczny (REST API) do odczytu i zapisu danych." },
      { text: "Wymiana danych z systemem Zamawiającego ({integrationSystem}): {integrationScope}.", when: "integration" },
    ],
  },
  {
    title: "Dostępność, bezpieczeństwo, dane osobowe",
    items: [
      { text: "Interfejs zgodny z WCAG 2.1 na poziomie AA, zgodnie z ustawą z 4 kwietnia 2019 r. o dostępności cyfrowej stron internetowych i aplikacji mobilnych podmiotów publicznych. Deklarację dostępności publikuje Zamawiający, Wykonawca dostarcza informacje potrzebne do jej przygotowania." },
      { text: "Oprogramowanie bezpieczne, w wersji objętej poprawkami bezpieczeństwa. Połączenia szyfrowane (HTTPS). Aktualizacje bezpieczeństwa wszystkich komponentów przez cały okres utrzymania." },
      { text: "Kopie zapasowe bazy danych i plików wykonywane {backups}, przechowywane poza serwerem repozytorium, z co najmniej jednym udokumentowanym testem odtworzenia." },
      { text: "Role i uprawnienia użytkowników." },
      { text: "Logowanie dwuskładnikowe: oprócz hasła kod z aplikacji uwierzytelniającej (TOTP, np. Google Authenticator, Microsoft Authenticator lub równoważna) albo klucz bezpieczeństwa (FIDO2/WebAuthn). Drugi składnik sprawdza serwer, także przy logowaniu przez interfejs programistyczny (REST API)." },
      { text: "Logowanie kontem instytucji (np. Microsoft Entra ID, SAML lub OpenID Connect). Przy tym logowaniu drugi składnik może zapewniać system logowania Zamawiającego.", when: "sso" },
      { text: "Przetwarzanie danych osobowych zgodnie z RODO. Umowa powierzenia przetwarzania (art. 28 RODO), jeśli Wykonawca przetwarza dane osobowe w imieniu Zamawiającego." },
    ],
  },
  {
    title: "Migracja danych",
    when: "migration",
    items: [
      { text: "Przeniesienie wszystkich rekordów, plików, struktury kolekcji i ograniczeń dostępu." },
      { text: "Zachowanie trwałych identyfikatorów albo przekierowanie dotychczasowych adresów na nowe." },
      { text: "Raport z migracji z liczbą rekordów i plików przed i po przeniesieniu oraz listą wyjątków." },
      { text: "Zamawiający udostępni wszystkim wykonawcom próbkę danych przed złożeniem ofert: {sample}, w miarę możliwości bez danych osobowych." },
    ],
  },
  {
    title: "Środowisko",
    items: [
      { text: "Zamawiający udostępnia serwer: {vcpu} vCPU, {ram} GB RAM, {disk} GB SSD, system Linux, dostęp SSH dla Wykonawcy.", when: "server=Zamawiający" },
      { text: "Wykonawca zapewnia hosting na serwerach zlokalizowanych w Unii Europejskiej.", when: "server=Wykonawca (hosting)" },
    ],
  },
  {
    title: "Szkolenia i dokumentacja",
    items: [
      { text: "Szkolenie administratorów i redaktorów: {trainingHours} godz., {trainingMode}." },
      { text: "Dokumentacja administratora i instrukcja dla deponujących w języku polskim." },
    ],
  },
  {
    title: "Utrzymanie",
    items: [
      { text: "Maksymalny czas reakcji w dniach roboczych: na awarię uniemożliwiającą korzystanie z repozytorium {responseCritical}, na pozostałe zgłoszenia {responseOther}." },
      { text: "Aktualizacje bezpieczeństwa i kopie zapasowe zgodnie z punktem 4." },
      { text: "Aktualizacja do nowych wersji oprogramowania w ramach wynagrodzenia.", when: "upgrades=w ramach wynagrodzenia" },
      { text: "Aktualizacja do nowych wersji oprogramowania wyceniana osobno.", when: "upgrades=wyceniane osobno" },
    ],
  },
  {
    title: "Odbiór, gwarancja, prawa",
    items: [
      { text: "Odbiór po testach akceptacyjnych przeprowadzonych przez Zamawiającego, protokołem odbioru." },
      { text: "Gwarancja: {warrantyMonths} mies. od odbioru." },
      { text: "Przekazanie Zamawiającemu konfiguracji oraz kodu źródłowego modyfikacji wykonanych na jego potrzeby, wraz z {rights} na polach eksploatacji określonych w umowie, tak aby Zamawiający mógł je dalej używać i zmieniać, także przy pomocy innych wykonawców. [Treść tego zapisu uzgodnijcie z prawnikiem.]" },
    ],
  },
  {
    title: "Termin",
    items: [
      { text: "Uruchomienie repozytorium w ciągu {launchWeeks} tyg. od udostępnienia serwera i uzgodnienia struktury zbiorów (instalacja, testy i szkolenia)." },
      { text: "Migracja w ciągu {migrationWeeks} tyg. od przekazania kompletu danych.", when: "migration" },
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
    text: "Repozytorium zostanie zbudowane na otwartym oprogramowaniu do repozytoriów instytucjonalnych (np. DSpace, z którego według projektu DSpace korzysta ponad 2000 instytucji). Oprogramowanie jest bezpłatne i rozwijane przez społeczność uczelni i bibliotek. Repozytorium udostępni publikacje i dane z trwałymi identyfikatorami, opisami w standardzie Dublin Core i interfejsem dostosowanym do WCAG 2.1 AA [jeśli audyt dostępności jest w zakresie projektu]. Konta użytkowników będzie chronić logowanie dwuskładnikowe: kodem z aplikacji uwierzytelniającej albo kluczem bezpieczeństwa.",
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
    text: "Utrata danych: regularne kopie zapasowe przechowywane poza serwerem i okresowy test odtworzenia. Przejęcie konta: logowanie dwuskładnikowe (aplikacja uwierzytelniająca albo klucz bezpieczeństwa) i bieżące aktualizacje bezpieczeństwa. Uzależnienie od dostawcy: otwarte oprogramowanie, przekazanie konfiguracji i kodu zmian. Opóźnienie migracji: próbka danych analizowana przed rozpoczęciem prac, raport z liczbą rekordów przed i po migracji. Niska liczba depozytów: szkolenia dla autorów i redaktorów, prosty formularz zgłoszeniowy.",
  },
]
