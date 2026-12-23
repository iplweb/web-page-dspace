// "Download" page: dspace-iplweb, the Docker stack of DSpace 10
// (github.com/iplweb/dspace-iplweb, docs at iplweb.github.io/dspace-iplweb),
// then the other open source projects. Screenshots in
// public/images/dspace-iplweb/ come from the stack's docs/img/
// (scripts/docs-screenshots.py there).
// Every site language; a language without content would show English.
// `plus[].doc`: the page of the stack's documentation (relative to DOCS_URL).

type Feature = { title: string; text: string }
type Step = { title: string; text?: string; code: string }
type Shot = { src: string; caption: string; width: number; height: number }

export type Content = {
  h1: string
  lead: string
  featuredLabel: string
  title: string
  intro: string
  plusLabel: string
  plus: { label: string; doc: string }[]
  aims: Feature[]
  featuresTitle: string
  features: Feature[]
  stepsTitle: string
  copy: string
  copied: string
  steps: Step[]
  requirements: string
  requirementsLink: string
  docs: string
  github: string
  galleryTitle: string
  gallery: Shot[]
  helpTitle: string
  helpText: string
  book: string
  close: string
  othersTitle: string
  othersLead: string
}

export const DOCS_URL = "https://iplweb.github.io/dspace-iplweb/"
export const GITHUB_URL = "https://github.com/iplweb/dspace-iplweb"

// The release tag in the clone command is filled in when the page is rendered
// (latest release on GitHub, see lib/dspace-iplweb-release.ts).
export const TAG_PLACEHOLDER = "{tag}"
const CLONE = `git clone --branch ${TAG_PLACEHOLDER} https://github.com/iplweb/dspace-iplweb.git\ncd dspace-iplweb`

const shot = (name: string, caption: string, width = 1600, height = 950): Shot => ({
  src: `/images/dspace-iplweb/${name}.webp`,
  caption,
  width,
  height,
})

const pl: Content = {
  h1: "Pobierz",
  lead: "Narzędzia, które tworzę przy wdrożeniach DSpace, udostępniam za darmo, na otwartych licencjach. Możesz z nich skorzystać samodzielnie albo zlecić mi wdrożenie i opiekę.",
  featuredLabel: "Główny projekt",
  title: "Kompletny DSpace 10, gotowy do uruchomienia",
  intro:
    "dspace-iplweb to najprostszy sposób, żeby uruchomić gotowy, kompletny DSpace 10. Interfejs, API, wyszukiwarka, statystyki, HTTPS, kopie zapasowe i zadania okresowe startują razem, z gotowych obrazów Dockera. Niczego nie trzeba kompilować, a AI jest w zestawie.",
  plusLabel: "DSpace 10 +",
  plus: [
    { label: "projektant wyglądu", doc: "appearance/" },
    { label: "tryb jasny i ciemny", doc: "features/#2-light-and-dark-mode" },
    { label: "szybkie globalne wyszukiwanie", doc: "quick-search/" },
    { label: "cytowanie rekordów", doc: "citation/" },
    { label: "udostępnianie", doc: "share/" },
    { label: "obserwowanie kolekcji (e-mail, RSS)", doc: "follow/" },
    { label: "aktualności", doc: "news/" },
    { label: "pobrania plików za okres (Excel)", doc: "statistics-downloads/" },
    { label: "sztuczna inteligencja (MCP)", doc: "mcp/" },
    { label: "logowanie dwuskładnikowe", doc: "two-factor/" },
    { label: "konfigurator w przeglądarce", doc: "configurator/" },
    { label: "HTTPS, kopie zapasowe, zadania okresowe", doc: "operations/" },
    { label: "przejęcie istniejącego DSpace", doc: "adopt/" },
  ],
  aims: [
    {
      title: "Zgodny ze standardowym DSpace",
      text: "Zbudowany z oficjalnych wydań DSpace. Ta sama baza danych, REST API i OAI-PMH, więc harwestery i OpenAIRE widzą zwykły DSpace. Bez forka i bez uzależnienia: dane można w każdej chwili przenieść do standardowego DSpace.",
    },
    {
      title: "Proste, wygodne funkcje",
      text: "Dodaje to, o co instytucje prowadzące repozytorium proszą na co dzień. Bez programisty i bez przebudowy obrazów.",
    },
    {
      title: "AI w zestawie",
      text: "Z serwerem MCP: asystent AI (np. Claude) wyszukuje, poprawia metadane i deponuje pliki jako zalogowany użytkownik DSpace, z jego uprawnieniami i niczym więcej. Każdą zmianę najpierw pokazuje do akceptacji. Wystarczy podłączyć AI i poprosić: „wstaw ten PDF do repozytorium”, a asystent sam przeczyta dokument i zaproponuje tytuł, autorów, streszczenie i słowa kluczowe.",
    },
  ],
  featuresTitle: "Co dodaje do DSpace",
  features: [
    {
      title: "Szybki interfejs albo Angular",
      text: "Do wyboru w konfiguratorze: lekki interfejs dspace-plain (domyślny; strony renderowane na serwerze, kilkukrotnie szybszy) albo standardowy Angular. Zmiana w dowolnym momencie, na tych samych danych.",
    },
    {
      title: "Pobrania plików za dowolny okres, do Excela",
      text: "Standardowy DSpace pokazuje pobrania plików tylko jednej pozycji i tylko łącznie, od początku działania repozytorium, bez eksportu. Tu administrator wybiera dowolny okres (np. rok), całe repozytorium, zbiór albo kolekcję i dostaje listę wszystkich plików z liczbą pobrań, bez robotów wyszukiwarek, do pobrania jako XLSX lub CSV. W obu interfejsach.",
    },
    {
      title: "Logowanie dwuskładnikowe",
      text: "Samo hasło nie wystarczy: przy logowaniu trzeba jeszcze podać kod z aplikacji uwierzytelniającej w telefonie (np. Google Authenticator, Microsoft Authenticator) albo dotknąć klucza bezpieczeństwa (np. YubiKey, FIDO2). Każdy użytkownik włącza je sam w swoim profilu, a kody zapasowe pomagają po zgubieniu telefonu. W obu interfejsach.",
    },
    {
      title: "Projektant wyglądu",
      text: "16 gotowych zestawów (uczelnia, muzeum, czasopismo, biblioteka cyfrowa i inne), osobno układ strony i kolorystyka, podgląd na komputerze, tablecie i telefonie, historia zmian. Publikacja jednym kliknięciem.",
    },
    {
      title: "Tryb jasny i ciemny",
      text: "Przełącznik w nagłówku dla odwiedzających. Każda paleta przechodzi testy kontrastu WCAG AA w obu trybach.",
    },
    {
      title: "Szybkie wyszukiwanie",
      text: "Klawisz / albo lupa na każdej stronie; wyniki pojawiają się w trakcie pisania, pogrupowane na publikacje, autorów, zbiory i tematy.",
    },
    {
      title: "Wyszukiwanie bez polskich znaków",
      text: "Wpisz „lodz”, a znajdziesz „Łódź”: wyszukiwanie w filtrach, podpowiedzi i przeglądanie od litery pomijają znaki diakrytyczne, także ł, ø i ß. Wyświetlane nazwy zostają bez zmian.",
    },
    {
      title: "DOI, czasopismo i rekord w BPP",
      text: "Formularz zgłoszenia ma pola na DOI pracy, czasopismo i adres jej rekordu w systemie BPP (bibliografia publikacji pracowników).",
    },
    {
      title: "Deskryptory Biblioteki Narodowej",
      text: "Pole na deskryptory DBN, jak w katalogu biblioteki, obok dowolnych słów kluczowych autorów. Cały słownik (ok. 103 tys. haseł) podpowiada najlepsze dopasowania już podczas pisania, także bez polskich znaków.",
    },
    {
      title: "Cytuj",
      text: "Gotowy opis bibliograficzny w stylu APA, MLA, Chicago, Harvard, IEEE, Vancouver lub ISO 690 oraz pliki BibTeX i RIS dla Zotero, Mendeleya i EndNote.",
    },
    {
      title: "Udostępnij i Obserwuj",
      text: "Udostępnianie bez zewnętrznych skryptów i śledzenia; powiadomienia e-mail o nowych pozycjach w kolekcji i kanał RSS.",
    },
    {
      title: "Aktualności",
      text: "Komunikaty na stronie głównej i w archiwum, z własnymi podglądami w mediach społecznościowych, pisane w edytorze wizualnym.",
    },
    {
      title: "Konfigurator",
      text: "Setki ustawień DSpace w przeglądarce, pogrupowane tematycznie, w 9 językach, z historią zmian i przywracaniem.",
    },
    {
      title: "Przejęcie istniejącego DSpace",
      text: "Instalację DSpace 7, 8 lub 9 przenosi razem z plikami i statystykami odwiedzin, a potem sprawdza wynik.",
    },
  ],
  stepsTitle: "Uruchomienie w 3 krokach",
  copy: "Kopiuj",
  copied: "Skopiowano",
  steps: [
    { title: "Pobierz", code: CLONE },
    {
      title: "Skonfiguruj w przeglądarce",
      text: "Adres repozytorium, e-mail administratora i serwer poczty. Logo, kolory i teksty mogą poczekać.",
      code: "make web-configure",
    },
    { title: "Uruchom", text: "Potem otwórz adres repozytorium i zaloguj się.", code: "make up\nmake create-admin" },
  ],
  requirements: "Potrzebny jest serwer z Linuksem, Dockerem i co najmniej 8 GB RAM.",
  requirementsLink: "Wymagania serwera",
  docs: "Dokumentacja",
  github: "Kod na GitHubie",
  galleryTitle: "Jak to wygląda",
  gallery: [
    shot("designer-sets", "Projektant wyglądu: gotowe zestawy i podgląd na żywo"),
    shot("presets-collage", "Strona główna w każdym z 16 gotowych zestawów", 2000, 1416),
    shot("designer-mobile", "Podgląd na telefonie"),
    shot("designer-colours", "Kolorystyka: 16 palet, w trybie jasnym i ciemnym"),
    shot("quick-search", "Szybkie wyszukiwanie", 1440, 900),
    shot("downloads-report", "Pobrania plików za wybrany okres, z eksportem do Excela (XLSX) i CSV", 1440, 876),
    shot("downloads-report-angular-dark", "Ten sam raport w interfejsie Angular, w trybie ciemnym", 1468, 1170),
    shot("follow", "Obserwuj: powiadomienia e-mail i RSS", 1440, 900),
    shot("home-university-dark", "Tryb ciemny", 1440, 900),
    shot("configurator", "Konfigurator w przeglądarce", 1440, 900),
  ],
  helpTitle: "Wolisz, żeby ktoś zrobił to za Ciebie?",
  helpText:
    "Instaluję repozytorium na Waszym serwerze, przenoszę dane ze starego systemu, ustawiam wygląd uczelni i opiekuję się repozytorium na stałe.",
  book: "Umów spotkanie",
  close: "Zamknij",
  othersTitle: "Pozostałe projekty",
  othersLead: "Serwery MCP i umiejętności, przez które asystenci AI pracują z repozytoriami, katalogami bibliotek i czasopismami.",
}

const en: Content = {
  h1: "Download",
  lead: "The tools I build while deploying DSpace are free, under open licences. Use them yourself, or have me deploy and look after your repository.",
  featuredLabel: "Main project",
  title: "A complete DSpace 10, ready to run",
  intro:
    "dspace-iplweb is the simplest way to run a complete, ready-made DSpace 10. The user interface, REST API, search, statistics, HTTPS, backups and scheduled tasks come up together, from ready-made Docker images. Nothing to compile, and it comes with AI included.",
  plusLabel: "DSpace 10 +",
  plus: [
    { label: "appearance designer", doc: "appearance/" },
    { label: "light and dark mode", doc: "features/#2-light-and-dark-mode" },
    { label: "quick global search", doc: "quick-search/" },
    { label: "record citations", doc: "citation/" },
    { label: "sharing", doc: "share/" },
    { label: "follow collections (e-mail, RSS)", doc: "follow/" },
    { label: "news", doc: "news/" },
    { label: "file downloads per period (Excel)", doc: "statistics-downloads/" },
    { label: "artificial intelligence (MCP)", doc: "mcp/" },
    { label: "two-factor login", doc: "two-factor/" },
    { label: "configurator in the browser", doc: "configurator/" },
    { label: "HTTPS, backups, scheduled tasks", doc: "operations/" },
    { label: "takeover of an existing DSpace", doc: "adopt/" },
  ],
  aims: [
    {
      title: "Compatible with standard DSpace",
      text: "Built from the official DSpace releases. The same database, REST API and OAI-PMH, so harvesters and OpenAIRE see a normal DSpace. No fork and no lock-in: the data can move to a standard DSpace at any time.",
    },
    {
      title: "Simple, convenient features",
      text: "It adds what institutions running a repository ask for every day. No programmer, no image rebuilds.",
    },
    {
      title: "Comes with AI included",
      text: "An MCP server is part of the stack: an AI assistant (such as Claude) searches, fixes metadata and deposits files as the logged-in DSpace user, with that user's permissions and nothing more. Every change is shown for approval first. Just connect the AI and ask: “put this PDF in the repository”; the assistant reads the document itself and proposes the title, authors, abstract and keywords.",
    },
  ],
  featuresTitle: "What it adds to DSpace",
  features: [
    {
      title: "Fast interface or Angular",
      text: "Chosen in the configurator: the lightweight dspace-plain interface (the default; pages rendered on the server, several times faster) or the standard Angular one. Switch at any time, on the same data.",
    },
    {
      title: "File downloads for any period, to Excel",
      text: "Standard DSpace shows the file downloads of one item at a time, and only in total since the repository started, with no export. Here an administrator picks any period (a year, say), the whole repository, a community or a collection, and gets every file with its downloads, without search engine robots, ready to download as XLSX or CSV. In both interfaces.",
    },
    {
      title: "Two-factor login",
      text: "A password alone is not enough: logging in also takes a code from an authenticator app on the phone (such as Google Authenticator or Microsoft Authenticator) or a touch of a security key (such as a YubiKey, FIDO2). Users turn it on themselves in their profile, and recovery codes help when a phone is lost. In both interfaces.",
    },
    {
      title: "Appearance designer",
      text: "16 ready-made looks (university, museum, journal, digital library and more), page layout and colours chosen separately, preview on desktop, tablet and phone, history of changes. Published with one click.",
    },
    {
      title: "Light and dark mode",
      text: "A switch in the header for visitors. Every palette passes the WCAG AA contrast checks in both modes.",
    },
    {
      title: "Quick search",
      text: "The / key or the magnifier on any page; results appear as you type, grouped into publications, authors, collections and subjects.",
    },
    {
      title: "Search that ignores diacritics",
      text: "Type “lodz” and find “Łódź”: filter search, suggestions and browsing by first letter ignore diacritics, including letters such as ł, ø and ß. Displayed names stay unchanged.",
    },
    {
      title: "DOI, journal and BPP record",
      text: "The submission form takes a work's DOI, its journal and the address of its record in BPP, the publication bibliography system.",
    },
    {
      title: "Descriptors of the National Library of Poland",
      text: "A field for the DBN descriptors used by Polish library catalogues, next to the authors' free keywords. The whole vocabulary (about 103,000 headings) suggests the best matches as you type, also without Polish letters.",
    },
    {
      title: "Cite",
      text: "A ready reference in APA, MLA, Chicago, Harvard, IEEE, Vancouver or ISO 690, and BibTeX and RIS files for Zotero, Mendeley and EndNote.",
    },
    {
      title: "Share and Follow",
      text: "Sharing without third-party scripts or tracking; e-mail notifications of new items in a collection and an RSS feed.",
    },
    {
      title: "News",
      text: "Announcements on the home page and in an archive, with their own social media previews, written in a visual editor.",
    },
    {
      title: "Configurator",
      text: "Hundreds of DSpace settings in the browser, grouped by topic, in 9 languages, with a history of changes and restore.",
    },
    {
      title: "Takeover of an existing DSpace",
      text: "Moves a DSpace 7, 8 or 9 installation with its files and usage statistics, then checks the result.",
    },
  ],
  stepsTitle: "Up and running in 3 steps",
  copy: "Copy",
  copied: "Copied",
  steps: [
    { title: "Download", code: CLONE },
    {
      title: "Configure in the browser",
      text: "The repository's address, the administrator's e-mail and the mail server. Logo, colours and texts can wait.",
      code: "make web-configure",
    },
    { title: "Start", text: "Then open the repository's address and log in.", code: "make up\nmake create-admin" },
  ],
  requirements: "You need a Linux server with Docker and at least 8 GB of RAM.",
  requirementsLink: "Server requirements",
  docs: "Documentation",
  github: "Code on GitHub",
  galleryTitle: "What it looks like",
  gallery: [
    shot("designer-sets", "Appearance designer: ready-made looks and a live preview"),
    shot("presets-collage", "The home page in each of the 16 ready-made looks", 2000, 1416),
    shot("designer-mobile", "Phone preview"),
    shot("designer-colours", "Colours: 16 palettes, in light and dark mode"),
    shot("quick-search", "Quick search", 1440, 900),
    shot("downloads-report", "File downloads in a chosen period, with export to Excel (XLSX) and CSV", 1440, 876),
    shot("downloads-report-angular-dark", "The same report in the Angular interface, in dark mode", 1468, 1170),
    shot("follow", "Follow: e-mail notifications and RSS", 1440, 900),
    shot("home-university-dark", "Dark mode", 1440, 900),
    shot("configurator", "The configurator in the browser", 1440, 900),
  ],
  helpTitle: "Rather have someone do it for you?",
  helpText:
    "I install the repository on your server, move the data from your old system, set up your institution's look and look after the repository for the long term.",
  book: "Book a meeting",
  close: "Close",
  othersTitle: "Other projects",
  othersLead: "MCP servers and skills through which AI assistants work with repositories, library catalogues and journals.",
}

const de: Content = {
  h1: "Download",
  lead: "Die Werkzeuge, die ich bei DSpace-Einführungen entwickle, stelle ich kostenlos unter offenen Lizenzen bereit. Nutzen Sie sie selbst, oder lassen Sie mich Ihr Repository einrichten und betreuen.",
  featuredLabel: "Hauptprojekt",
  title: "Ein komplettes DSpace 10, startbereit",
  intro: "dspace-iplweb ist der einfachste Weg, ein komplettes, fertiges DSpace 10 zu betreiben. Benutzeroberfläche, REST API, Suche, Statistiken, HTTPS, Backups und geplante Aufgaben starten gemeinsam aus fertigen Docker-Images. Nichts zu kompilieren, und KI ist inklusive.",
  plusLabel: "DSpace 10 +",
  plus: [
    { label: "Design-Editor", doc: "appearance/" },
    { label: "heller und dunkler Modus", doc: "features/#2-light-and-dark-mode" },
    { label: "schnelle globale Suche", doc: "quick-search/" },
    { label: "Zitieren von Datensätzen", doc: "citation/" },
    { label: "Teilen", doc: "share/" },
    { label: "Sammlungen folgen (E-Mail, RSS)", doc: "follow/" },
    { label: "Neuigkeiten", doc: "news/" },
    { label: "Datei-Downloads pro Zeitraum (Excel)", doc: "statistics-downloads/" },
    { label: "künstliche Intelligenz (MCP)", doc: "mcp/" },
    { label: "Zwei-Faktor-Anmeldung", doc: "two-factor/" },
    { label: "Konfigurator im Browser", doc: "configurator/" },
    { label: "HTTPS, Backups, geplante Aufgaben", doc: "operations/" },
    { label: "Übernahme eines bestehenden DSpace", doc: "adopt/" },
  ],
  aims: [
    { title: "Kompatibel mit Standard-DSpace", text: "Gebaut aus den offiziellen DSpace-Releases. Dieselbe Datenbank, dieselbe REST API und dasselbe OAI-PMH, sodass Harvester und OpenAIRE ein normales DSpace sehen. Kein Fork und keine Abhängigkeit: Die Daten lassen sich jederzeit in ein Standard-DSpace übertragen." },
    { title: "Einfache, praktische Funktionen", text: "Es ergänzt, was Einrichtungen mit einem Repository im Alltag brauchen. Ohne Programmierer, ohne Neubau der Images." },
    { title: "KI inklusive", text: "Ein MCP-Server gehört zum Paket: Ein KI-Assistent (zum Beispiel Claude) sucht, korrigiert Metadaten und reicht Dateien ein, und zwar als angemeldeter DSpace-Benutzer, mit dessen Rechten und keinen weiteren. Jede Änderung wird zuerst zur Freigabe angezeigt. Verbinden Sie einfach die KI und bitten Sie: „Stell dieses PDF ins Repository“; der Assistent liest das Dokument selbst und schlägt Titel, Autoren, Abstract und Schlagwörter vor." },
  ],
  featuresTitle: "Was es DSpace hinzufügt",
  features: [
    { title: "Schnelle Oberfläche oder Angular", text: "Wählbar im Konfigurator: die schlanke Oberfläche dspace-plain (Standard; serverseitig gerenderte Seiten, um ein Mehrfaches schneller) oder das Standard-Angular. Jederzeit umschaltbar, mit denselben Daten." },
    { title: "Datei-Downloads für jeden Zeitraum, nach Excel", text: "Standard-DSpace zeigt die Downloads der Dateien nur eines Eintrags und nur insgesamt seit dem Start des Repositoriums, ohne Export. Hier wählt ein Administrator einen beliebigen Zeitraum (z. B. ein Jahr), das ganze Repositorium, eine Community oder eine Sammlung und erhält alle Dateien mit ihren Downloads, ohne Suchmaschinen-Bots, als XLSX oder CSV. In beiden Oberflächen." },
    { title: "Zwei-Faktor-Anmeldung", text: "Das Passwort allein genügt nicht: Zur Anmeldung gehört auch ein Code aus einer Authenticator-App auf dem Smartphone (z. B. Google Authenticator, Microsoft Authenticator) oder die Berührung eines Sicherheitsschlüssels (z. B. YubiKey, FIDO2). Benutzer schalten sie selbst in ihrem Profil ein, und Wiederherstellungscodes helfen, wenn das Smartphone verloren geht. In beiden Oberflächen." },
    { title: "Design-Editor", text: "16 fertige Designs (Hochschule, Museum, Zeitschrift, digitale Bibliothek und weitere), Seitenlayout und Farben getrennt wählbar, Vorschau auf Desktop, Tablet und Smartphone, Änderungsverlauf. Veröffentlicht mit einem Klick." },
    { title: "Heller und dunkler Modus", text: "Ein Umschalter im Seitenkopf für Besucher. Jede Farbpalette besteht die WCAG AA-Kontrastprüfungen in beiden Modi." },
    { title: "Schnellsuche", text: "Die Taste / oder die Lupe auf jeder Seite; Ergebnisse erscheinen schon beim Tippen, gruppiert nach Publikationen, Autoren, Sammlungen und Themen." },
    { title: "Suche ohne diakritische Zeichen", text: "Wer „lodz“ tippt, findet „Łódź“: Filtersuche, Vorschläge und das Blättern nach Anfangsbuchstaben ignorieren diakritische Zeichen, auch Buchstaben wie ł, ø und ß. Angezeigte Namen bleiben unverändert." },
    { title: "DOI, Zeitschrift und BPP-Datensatz", text: "Das Einreichungsformular nimmt die DOI einer Arbeit, ihre Zeitschrift und die Adresse ihres Datensatzes in BPP, dem Publikationsbibliografie-System, auf." },
    { title: "Deskriptoren der Polnischen Nationalbibliothek", text: "Ein Feld für die DBN-Deskriptoren polnischer Bibliothekskataloge, neben den freien Schlagwörtern der Autoren. Das ganze Vokabular (etwa 103.000 Schlagwörter) schlägt beim Tippen die besten Treffer vor." },
    { title: "Zitieren", text: "Eine fertige Literaturangabe in APA, MLA, Chicago, Harvard, IEEE, Vancouver oder ISO 690 sowie BibTeX- und RIS-Dateien für Zotero, Mendeley und EndNote." },
    { title: "Teilen und Folgen", text: "Teilen ohne Skripte von Drittanbietern und ohne Tracking; E-Mail-Benachrichtigungen über neue Einträge in einer Sammlung und ein RSS-Feed." },
    { title: "Neuigkeiten", text: "Mitteilungen auf der Startseite und in einem Archiv, mit eigenen Vorschauen für soziale Medien, verfasst in einem visuellen Editor." },
    { title: "Konfigurator", text: "Hunderte DSpace-Einstellungen im Browser, nach Themen gruppiert, in 9 Sprachen, mit Änderungsverlauf und Wiederherstellung." },
    { title: "Übernahme eines bestehenden DSpace", text: "Überträgt eine DSpace-7-, 8- oder 9-Installation samt Dateien und Nutzungsstatistiken und prüft anschließend das Ergebnis." },
  ],
  stepsTitle: "In 3 Schritten startklar",
  copy: "Kopieren",
  copied: "Kopiert",
  steps: [
    { title: "Herunterladen", code: CLONE },
    { title: "Im Browser konfigurieren", text: "Adresse des Repositorys, E-Mail-Adresse des Administrators und Mailserver. Logo, Farben und Texte können warten.", code: "make web-configure" },
    { title: "Starten", text: "Öffnen Sie dann die Adresse des Repositorys und melden Sie sich an.", code: "make up\nmake create-admin" },
  ],
  requirements: "Sie benötigen einen Linux-Server mit Docker und mindestens 8 GB RAM.",
  requirementsLink: "Serveranforderungen",
  docs: "Dokumentation",
  github: "Code auf GitHub",
  galleryTitle: "So sieht es aus",
  gallery: [
    shot("designer-sets", "Design-Editor: fertige Designs und Live-Vorschau"),
    shot("presets-collage", "Die Startseite in jedem der 16 fertigen Designs", 2000, 1416),
    shot("designer-mobile", "Vorschau auf dem Smartphone"),
    shot("designer-colours", "Farben: 16 Paletten, im hellen und dunklen Modus"),
    shot("quick-search", "Schnellsuche", 1440, 900),
    shot("downloads-report", "Datei-Downloads im gewählten Zeitraum, mit Export nach Excel (XLSX) und CSV", 1440, 876),
    shot("downloads-report-angular-dark", "Derselbe Bericht in der Angular-Oberfläche, im dunklen Modus", 1468, 1170),
    shot("follow", "Folgen: E-Mail-Benachrichtigungen und RSS", 1440, 900),
    shot("home-university-dark", "Dunkler Modus", 1440, 900),
    shot("configurator", "Der Konfigurator im Browser", 1440, 900),
  ],
  helpTitle: "Lieber jemanden, der es für Sie erledigt?",
  helpText: "Ich installiere das Repository auf Ihrem Server, übertrage die Daten aus Ihrem alten System, richte das Erscheinungsbild Ihrer Einrichtung ein und betreue das Repository langfristig.",
  book: "Termin buchen",
  close: "Schließen",
  othersTitle: "Weitere Projekte",
  othersLead: "MCP-Server und Skills, über die KI-Assistenten mit Repositorys, Bibliothekskatalogen und Zeitschriften arbeiten.",
}

const fr: Content = {
  h1: "Télécharger",
  lead: "Les outils que je développe lors de mes déploiements de DSpace sont gratuits, sous licences libres. Utilisez-les vous-même, ou confiez-moi le déploiement et le suivi de votre dépôt.",
  featuredLabel: "Projet principal",
  title: "Un DSpace 10 complet, prêt à l'emploi",
  intro: "dspace-iplweb est le moyen le plus simple de faire tourner un DSpace 10 complet et prêt à l'emploi. L'interface utilisateur, la REST API, la recherche, les statistiques, HTTPS, les sauvegardes et les tâches planifiées démarrent ensemble, à partir d'images Docker prêtes à l'emploi. Rien à compiler, et l'IA est incluse.",
  plusLabel: "DSpace 10 +",
  plus: [
    { label: "éditeur d'apparence", doc: "appearance/" },
    { label: "mode clair et sombre", doc: "features/#2-light-and-dark-mode" },
    { label: "recherche globale rapide", doc: "quick-search/" },
    { label: "citation des notices", doc: "citation/" },
    { label: "partage", doc: "share/" },
    { label: "suivi des collections (e-mail, RSS)", doc: "follow/" },
    { label: "actualités", doc: "news/" },
    { label: "téléchargements par période (Excel)", doc: "statistics-downloads/" },
    { label: "intelligence artificielle (MCP)", doc: "mcp/" },
    { label: "connexion à deux facteurs", doc: "two-factor/" },
    { label: "configurateur dans le navigateur", doc: "configurator/" },
    { label: "HTTPS, sauvegardes, tâches planifiées", doc: "operations/" },
    { label: "reprise d'un DSpace existant", doc: "adopt/" },
  ],
  aims: [
    { title: "Compatible avec DSpace standard", text: "Construit à partir des versions officielles de DSpace. La même base de données, la même REST API et le même OAI-PMH : les moissonneurs et OpenAIRE voient un DSpace ordinaire. Pas de fork, pas de dépendance : les données peuvent passer à tout moment vers un DSpace standard." },
    { title: "Des fonctions simples et pratiques", text: "Il ajoute ce que les établissements qui gèrent un dépôt demandent au quotidien. Sans développeur, sans reconstruire les images." },
    { title: "IA incluse", text: "Un serveur MCP fait partie de l'ensemble : un assistant IA (par exemple Claude) recherche, corrige les métadonnées et dépose des fichiers en tant qu'utilisateur DSpace connecté, avec ses droits et rien de plus. Chaque modification est d'abord présentée pour validation. Il suffit de connecter l'IA et de demander : « mets ce PDF dans le dépôt » ; l'assistant lit lui-même le document et propose le titre, les auteurs, le résumé et les mots-clés." },
  ],
  featuresTitle: "Ce qu'il ajoute à DSpace",
  features: [
    { title: "Interface rapide ou Angular", text: "Au choix dans le configurateur : l’interface légère dspace-plain (par défaut ; pages rendues côté serveur, plusieurs fois plus rapide) ou l’Angular standard. Changement possible à tout moment, sur les mêmes données." },
    { title: "Téléchargements de fichiers sur toute période, vers Excel", text: "DSpace standard montre les téléchargements des fichiers d’un seul document à la fois, et seulement au total depuis l’ouverture du dépôt, sans export. Ici, un administrateur choisit n’importe quelle période (une année, par exemple), tout le dépôt, une communauté ou une collection, et obtient tous les fichiers avec leurs téléchargements, sans les robots des moteurs de recherche, en XLSX ou CSV. Dans les deux interfaces." },
    { title: "Connexion à deux facteurs", text: "Le mot de passe seul ne suffit pas : pour se connecter, il faut aussi saisir un code d'une application d'authentification sur le téléphone (par exemple Google Authenticator ou Microsoft Authenticator) ou toucher une clé de sécurité (par exemple YubiKey, FIDO2). Chaque utilisateur l'active lui-même dans son profil, et des codes de secours servent en cas de perte du téléphone. Dans les deux interfaces." },
    { title: "Éditeur d'apparence", text: "16 apparences prêtes à l'emploi (université, musée, revue, bibliothèque numérique et autres), mise en page et couleurs choisies séparément, aperçu sur ordinateur, tablette et téléphone, historique des modifications. Publication en un clic." },
    { title: "Mode clair et sombre", text: "Un bouton dans l'en-tête pour les visiteurs. Chaque palette réussit les contrôles de contraste WCAG AA dans les deux modes." },
    { title: "Recherche rapide", text: "La touche / ou la loupe sur n'importe quelle page ; les résultats s'affichent pendant la saisie, regroupés en publications, auteurs, collections et sujets." },
    { title: "Recherche insensible aux diacritiques", text: "Tapez « lodz » et trouvez « Łódź » : la recherche dans les filtres, les suggestions et la navigation par initiale ignorent les diacritiques, y compris des lettres comme ł, ø et ß. Les noms affichés restent inchangés." },
    { title: "DOI, revue et notice BPP", text: "Le formulaire de dépôt accepte le DOI d'un travail, sa revue et l'adresse de sa notice dans BPP, le système de bibliographie des publications." },
    { title: "Descripteurs de la Bibliothèque nationale de Pologne", text: "Un champ pour les descripteurs DBN des catalogues polonais, à côté des mots-clés libres des auteurs. Tout le vocabulaire (environ 103 000 vedettes) propose les meilleures correspondances pendant la saisie." },
    { title: "Citer", text: "Une référence prête à l'emploi en APA, MLA, Chicago, Harvard, IEEE, Vancouver ou ISO 690, ainsi que des fichiers BibTeX et RIS pour Zotero, Mendeley et EndNote." },
    { title: "Partager et Suivre", text: "Partage sans scripts tiers ni pistage ; notifications par e-mail des nouveaux documents d'une collection et flux RSS." },
    { title: "Actualités", text: "Annonces sur la page d'accueil et dans des archives, avec leurs propres aperçus pour les réseaux sociaux, rédigées dans un éditeur visuel." },
    { title: "Configurateur", text: "Des centaines de paramètres DSpace dans le navigateur, regroupés par thème, en 9 langues, avec historique des modifications et restauration." },
    { title: "Reprise d'un DSpace existant", text: "Transfère une installation DSpace 7, 8 ou 9 avec ses fichiers et ses statistiques de consultation, puis vérifie le résultat." },
  ],
  stepsTitle: "Opérationnel en 3 étapes",
  copy: "Copier",
  copied: "Copié",
  steps: [
    { title: "Télécharger", code: CLONE },
    { title: "Configurer dans le navigateur", text: "L'adresse du dépôt, l'e-mail de l'administrateur et le serveur de messagerie. Le logo, les couleurs et les textes peuvent attendre.", code: "make web-configure" },
    { title: "Démarrer", text: "Ouvrez ensuite l'adresse du dépôt et connectez-vous.", code: "make up\nmake create-admin" },
  ],
  requirements: "Il vous faut un serveur Linux avec Docker et au moins 8 Go de RAM.",
  requirementsLink: "Prérequis serveur",
  docs: "Documentation",
  github: "Code sur GitHub",
  galleryTitle: "À quoi cela ressemble",
  gallery: [
    shot("designer-sets", "Éditeur d'apparence : apparences prêtes à l'emploi et aperçu en direct"),
    shot("presets-collage", "La page d'accueil dans chacune des 16 apparences prêtes à l'emploi", 2000, 1416),
    shot("designer-mobile", "Aperçu sur téléphone"),
    shot("designer-colours", "Couleurs : 16 palettes, en mode clair et sombre"),
    shot("quick-search", "Recherche rapide", 1440, 900),
    shot("downloads-report", "Téléchargements de fichiers sur la période choisie, avec export vers Excel (XLSX) et CSV", 1440, 876),
    shot("downloads-report-angular-dark", "Le même rapport dans l’interface Angular, en mode sombre", 1468, 1170),
    shot("follow", "Suivre : notifications par e-mail et RSS", 1440, 900),
    shot("home-university-dark", "Mode sombre", 1440, 900),
    shot("configurator", "Le configurateur dans le navigateur", 1440, 900),
  ],
  helpTitle: "Vous préférez que quelqu'un s'en charge ?",
  helpText: "J'installe le dépôt sur votre serveur, je transfère les données de votre ancien système, je mets en place l'apparence de votre établissement et j'assure le suivi du dépôt sur le long terme.",
  book: "Réserver une réunion",
  close: "Fermer",
  othersTitle: "Autres projets",
  othersLead: "Des serveurs MCP et des skills grâce auxquels les assistants IA travaillent avec les dépôts, les catalogues de bibliothèques et les revues.",
}

const uk: Content = {
  h1: "Завантажити",
  lead: "Інструменти, які я створюю під час впроваджень DSpace, доступні безкоштовно, на відкритих ліцензіях. Ви можете скористатися ними самостійно або доручити мені впровадження та супровід вашого репозиторію.",
  featuredLabel: "Головний проєкт",
  title: "Повний DSpace 10, готовий до запуску",
  intro: "dspace-iplweb — найпростіший спосіб запустити повний, готовий DSpace 10. Інтерфейс користувача, REST API, пошук, статистика, HTTPS, резервні копії та планові завдання запускаються разом, із готових образів Docker. Нічого не треба компілювати, а ШІ входить до комплекту.",
  plusLabel: "DSpace 10 +",
  plus: [
    { label: "конструктор вигляду", doc: "appearance/" },
    { label: "світлий і темний режим", doc: "features/#2-light-and-dark-mode" },
    { label: "швидкий глобальний пошук", doc: "quick-search/" },
    { label: "цитування записів", doc: "citation/" },
    { label: "поширення", doc: "share/" },
    { label: "стеження за колекціями (e-mail, RSS)", doc: "follow/" },
    { label: "новини", doc: "news/" },
    { label: "завантаження файлів за період (Excel)", doc: "statistics-downloads/" },
    { label: "штучний інтелект (MCP)", doc: "mcp/" },
    { label: "двофакторний вхід", doc: "two-factor/" },
    { label: "конфігуратор у браузері", doc: "configurator/" },
    { label: "HTTPS, резервні копії, планові завдання", doc: "operations/" },
    { label: "перенесення наявного DSpace", doc: "adopt/" },
  ],
  aims: [
    { title: "Сумісний зі стандартним DSpace", text: "Побудований з офіційних випусків DSpace. Та сама база даних, REST API та OAI-PMH, тож збирачі метаданих і OpenAIRE бачать звичайний DSpace. Без форку й без прив'язки: дані можна будь-коли перенести до стандартного DSpace." },
    { title: "Прості, зручні функції", text: "Додає те, про що щодня просять установи, які ведуть репозиторій. Без програміста й без перезбирання образів." },
    { title: "ШІ в комплекті", text: "Сервер MCP входить до складу: асистент ШІ (наприклад, Claude) шукає, виправляє метадані й депонує файли як користувач DSpace, що увійшов у систему, — з його правами і нічим більше. Кожну зміну спершу показує для підтвердження. Досить підключити ШІ й попросити: «додай цей PDF до репозиторію», — асистент сам прочитає документ і запропонує назву, авторів, анотацію та ключові слова." },
  ],
  featuresTitle: "Що додає до DSpace",
  features: [
    { title: "Швидкий інтерфейс або Angular", text: "Вибір у конфігураторі: легкий інтерфейс dspace-plain (типовий; сторінки рендеряться на сервері, у кілька разів швидший) або стандартний Angular. Перемкнути можна будь-коли, на тих самих даних." },
    { title: "Завантаження файлів за будь-який період, до Excel", text: "Стандартний DSpace показує завантаження файлів лише одного запису й лише загалом від початку роботи репозитарію, без експорту. Тут адміністратор обирає будь-який період (наприклад, рік), увесь репозитарій, спільноту або колекцію й отримує всі файли з кількістю завантажень, без пошукових роботів, у форматі XLSX або CSV. В обох інтерфейсах." },
    { title: "Двофакторний вхід", text: "Самого пароля недостатньо: під час входу потрібно ще ввести код із застосунку автентифікації в телефоні (наприклад, Google Authenticator або Microsoft Authenticator) чи торкнутися ключа безпеки (наприклад, YubiKey, FIDO2). Кожен користувач вмикає його сам у своєму профілі, а резервні коди допоможуть, якщо телефон загублено. В обох інтерфейсах." },
    { title: "Конструктор вигляду", text: "16 готових варіантів оформлення (університет, музей, журнал, цифрова бібліотека та інші), окремо макет сторінки й кольори, попередній перегляд на комп'ютері, планшеті й телефоні, історія змін. Публікація одним кліком." },
    { title: "Світлий і темний режим", text: "Перемикач у шапці сторінки для відвідувачів. Кожна палітра проходить перевірку контрасту WCAG AA в обох режимах." },
    { title: "Швидкий пошук", text: "Клавіша / або лупа на будь-якій сторінці; результати з'являються під час введення, згруповані за публікаціями, авторами, колекціями й темами." },
    { title: "Пошук без діакритичних знаків", text: "Введіть «lodz» і знайдете «Łódź»: пошук у фільтрах, підказки та перегляд за першою літерою ігнорують діакритичні знаки, зокрема літери ł, ø і ß. Показані назви не змінюються." },
    { title: "DOI, журнал і запис у BPP", text: "Форма подання приймає DOI роботи, її журнал і адресу її запису в BPP, системі бібліографії публікацій." },
    { title: "Дескриптори Національної бібліотеки Польщі", text: "Поле для дескрипторів DBN польських бібліотечних каталогів поруч із вільними ключовими словами авторів. Увесь словник (близько 103 000 рубрик) пропонує найкращі збіги під час введення." },
    { title: "Цитувати", text: "Готовий бібліографічний опис у стилі APA, MLA, Chicago, Harvard, IEEE, Vancouver або ISO 690, а також файли BibTeX і RIS для Zotero, Mendeley та EndNote." },
    { title: "Поширити й Стежити", text: "Поширення без сторонніх скриптів і відстеження; сповіщення e-mail про нові записи в колекції та стрічка RSS." },
    { title: "Новини", text: "Оголошення на головній сторінці та в архіві, з власним попереднім переглядом у соцмережах, написані у візуальному редакторі." },
    { title: "Конфігуратор", text: "Сотні налаштувань DSpace у браузері, згруповані за темами, 9 мовами, з історією змін і відновленням." },
    { title: "Перенесення наявного DSpace", text: "Переносить інсталяцію DSpace 7, 8 або 9 разом із файлами та статистикою відвідувань, а потім перевіряє результат." },
  ],
  stepsTitle: "Запуск у 3 кроки",
  copy: "Копіювати",
  copied: "Скопійовано",
  steps: [
    { title: "Завантажте", code: CLONE },
    { title: "Налаштуйте в браузері", text: "Адреса репозиторію, e-mail адміністратора та поштовий сервер. Логотип, кольори й тексти можуть зачекати.", code: "make web-configure" },
    { title: "Запустіть", text: "Потім відкрийте адресу репозиторію та увійдіть.", code: "make up\nmake create-admin" },
  ],
  requirements: "Потрібен сервер Linux із Docker і щонайменше 8 ГБ RAM.",
  requirementsLink: "Вимоги до сервера",
  docs: "Документація",
  github: "Код на GitHub",
  galleryTitle: "Як це виглядає",
  gallery: [
    shot("designer-sets", "Конструктор вигляду: готові варіанти оформлення й попередній перегляд наживо"),
    shot("presets-collage", "Головна сторінка в кожному з 16 готових варіантів оформлення", 2000, 1416),
    shot("designer-mobile", "Попередній перегляд на телефоні"),
    shot("designer-colours", "Кольори: 16 палітр, у світлому й темному режимі"),
    shot("quick-search", "Швидкий пошук", 1440, 900),
    shot("downloads-report", "Завантаження файлів за обраний період з експортом до Excel (XLSX) і CSV", 1440, 876),
    shot("downloads-report-angular-dark", "Той самий звіт в інтерфейсі Angular, у темному режимі", 1468, 1170),
    shot("follow", "Стежити: сповіщення e-mail і RSS", 1440, 900),
    shot("home-university-dark", "Темний режим", 1440, 900),
    shot("configurator", "Конфігуратор у браузері", 1440, 900),
  ],
  helpTitle: "Бажаєте, щоб це зробили за вас?",
  helpText: "Я встановлю репозиторій на вашому сервері, перенесу дані зі старої системи, налаштую оформлення вашої установи й подбаю про репозиторій у довгостроковій перспективі.",
  book: "Забронювати зустріч",
  close: "Закрити",
  othersTitle: "Інші проєкти",
  othersLead: "Сервери MCP і навички, за допомогою яких асистенти ШІ працюють із репозиторіями, бібліотечними каталогами та журналами.",
}

export const CONTENT: Record<string, Content> = { pl, en, de, fr, uk }

// Audyt bezpieczeństwa: czwarty z głównych punktów dspace-iplweb (obok „aims”),
// z linkiem do raportu (PDF z pdf-src/audyt-bezpieczenstwa, `make` tam).
// Raport jest po polsku i po angielsku; pozostałe języki linkują angielski.
export type Security = { title: string; text: string; pdf: string; button: string }

export const SECURITY: Record<string, Security> = {
  pl: {
    title: "Sprawdzony pod kątem bezpieczeństwa",
    text: "Cały kod przeszedł w grudniu 2026 audyt bezpieczeństwa za pomocą Codex Daybreak, bez podatności krytycznych ani wysokich. Osoba z zewnątrz nie zaloguje się bez hasła, nie obejdzie uprawnień i nie pobierze plików pod embargiem, a baza danych i wyszukiwarka nie są dostępne z internetu.",
    pdf: "Raport z audytu (PDF)",
    button: "Raport z audytu",
  },
  en: {
    title: "Checked for security",
    text: "The whole code passed a security audit with Codex Daybreak in December 2026, with no critical or high-severity vulnerabilities. An outsider cannot log in without a password, bypass permissions or download embargoed files, and the database and search engine are not reachable from the internet.",
    pdf: "Audit report (PDF)",
    button: "Audit report",
  },
  de: {
    title: "Auf Sicherheit geprüft",
    text: "Der gesamte Code hat im Dezember 2026 ein Sicherheitsaudit mit Codex Daybreak ohne kritische oder hohe Schwachstellen bestanden. Ein Außenstehender kann sich nicht ohne Passwort anmelden, keine Berechtigungen umgehen und keine gesperrten Dateien herunterladen; Datenbank und Suchmaschine sind aus dem Internet nicht erreichbar.",
    pdf: "Auditbericht (PDF, Englisch)",
    button: "Auditbericht",
  },
  fr: {
    title: "Vérifié pour la sécurité",
    text: "Tout le code a passé un audit de sécurité réalisé avec Codex Daybreak en décembre 2026, sans vulnérabilité critique ni élevée. Une personne extérieure ne peut pas se connecter sans mot de passe, contourner les droits ni télécharger des fichiers sous embargo, et la base de données comme le moteur de recherche ne sont pas accessibles depuis Internet.",
    pdf: "Rapport d’audit (PDF, en anglais)",
    button: "Rapport d’audit",
  },
  uk: {
    title: "Перевірений на безпеку",
    text: "Весь код пройшов аудит безпеки за допомогою Codex Daybreak у грудні 2026 року без критичних чи серйозних вразливостей. Сторонній не увійде без пароля, не обійде права доступу й не завантажить файли під ембарго, а база даних і пошукова система недоступні з інтернету.",
    pdf: "Звіт про аудит (PDF, англійською)",
    button: "Звіт про аудит",
  },
}
