// "Download" page: dspace-iplweb, the Docker stack of DSpace 10
// (github.com/iplweb/dspace-iplweb, docs at iplweb.github.io/dspace-iplweb),
// then the other open source projects. Screenshots in
// public/images/dspace-iplweb/ come from the stack's docs/img/
// (scripts/docs-screenshots.py there).
// Polish and English; other languages show English until translated.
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

const CLONE = "git clone --branch v0.1.0 https://github.com/iplweb/dspace-iplweb.git\ncd dspace-iplweb"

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
    { label: "sztuczna inteligencja (MCP)", doc: "mcp/" },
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
    { label: "artificial intelligence (MCP)", doc: "mcp/" },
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

export const CONTENT: Record<string, Content> = { pl, en }
