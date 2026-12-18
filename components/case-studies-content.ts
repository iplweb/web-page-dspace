// Case studies: repositories I run, and the UAFM interface. Facts from the project notes;
// keep them public-safe (no internal addresses, no people's names).
// Describe work done, not outcomes we cannot prove; no clients' security or housekeeping details.

export type CaseId = "wsbnlu" | "uafm"

type Case = {
  institution: string
  name: string
  period: string
  lead: string
  points: string[]
}

export type CaseStudiesContent = {
  title: string
  intro: string
  scope: string
  visit: string
  screenshotAlt: string
  cases: Record<CaseId, Case>
}

const pl: CaseStudiesContent = {
  title: "Realizacje",
  intro: "Repozytoria, którymi się opiekuję, i interfejs, który przygotowałem dla nowej wersji DSpace.",
  scope: "Zakres prac",
  visit: "Otwórz repozytorium",
  screenshotAlt: "Strona główna repozytorium",
  cases: {
    wsbnlu: {
      institution: "Akademia WSB-NLU, Nowy Sącz",
      name: "Repozytorium Instytucjonalne WSB-NLU",
      period: "DSpace 9.1 · opieka od kwietnia 2026",
      lead: "Stała opieka nad repozytorium uczelni: serwer, interfejs, formularze i metadane dla wyszukiwarek naukowych.",
      points: [
        "Google Scholar: metadane cytowań w kodzie strony, poprawne dane rozdziałów, prac pod redakcją i prac dyplomowych, przeniesienie na nową domenę.",
        "OpenAIRE: konfiguracja udostępniania rekordów przez OAI-PMH.",
        "Formularz zgłoszeniowy: pole bibliografii pod deponowanie referencji w Crossref, pole „Redaktor” dla książek.",
        "Interfejs: poprawione polskie tłumaczenia, eksport cytowań, widżet dostępności.",
        "Bezpieczeństwo: bieżące aktualizacje, monitoring zadań okresowych, szyfrowane kopie zapasowe poza serwerem.",
        "Utrzymanie: rotacja logów, aktualizacja Solr, zadania okresowe.",
      ],
    },
    uafm: {
      institution: "Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie",
      name: "Repozytorium eRIKA",
      period: "DSpace 7.6 → 10.1 · listopad 2026",
      lead: "Nowy interfejs repozytorium (ok. 5400 pozycji) dla DSpace 10.1, pod tym samym adresem. Migrację backendu i bazy danych wykonał dział IT uczelni.",
      points: [
        "Wygląd odtworzony na podstawie dotychczasowej strony: kolory, logo, menu, strona główna.",
        "Widok rekordu jak w starej wersji: ISSN, ISBN, tematy, klikalne słowa kluczowe, licencja z ikoną Creative Commons.",
        "Regulamin i siedem stron informacyjnych, widżet dostępności, poprawka błędu w oficjalnym polskim tłumaczeniu DSpace 10.1.",
        "Renderowanie po stronie serwera: wyszukiwarki widzą tytuły, autorów i DOI.",
        "Przełączenie produkcji z testami: rekordy i pliki, wyszukiwanie, logowanie, OAI-PMH, statystyki.",
        "Zakres: interfejs i jego konfiguracja. Backend i bazę danych prowadzi dział IT uczelni.",
      ],
    },
  },
}

const en: CaseStudiesContent = {
  title: "Case studies",
  intro: "Repositories I look after, and an interface I built for a new DSpace version.",
  scope: "Scope of work",
  visit: "Open the repository",
  screenshotAlt: "Repository home page",
  cases: {
    wsbnlu: {
      institution: "WSB-NLU Academy, Nowy Sącz, Poland",
      name: "WSB-NLU Institutional Repository",
      period: "DSpace 9.1 · maintained since April 2026",
      lead: "Ongoing care of the university's repository: server, interface, submission forms and metadata for scholarly search engines.",
      points: [
        "Google Scholar: citation metadata in the page code, correct data for chapters, edited volumes and theses, move to a new domain.",
        "OpenAIRE: configuration of record harvesting over OAI-PMH.",
        "Submission form: a bibliography field for depositing references with Crossref, an \"Editor\" field for books.",
        "Interface: corrected Polish translations, citation export, accessibility widget.",
        "Security: regular updates, monitoring of scheduled tasks, encrypted off-server backups.",
        "Maintenance: log rotation, Solr update, scheduled tasks.",
      ],
    },
    uafm: {
      institution: "Andrzej Frycz Modrzewski Kraków University, Poland",
      name: "eRIKA Repository",
      period: "DSpace 7.6 → 10.1 · November 2026",
      lead: "A new repository interface (about 5,400 items) for DSpace 10.1, at the same address. The university's IT department migrated the backend and the database.",
      points: [
        "The look recreated from the existing site: colours, logo, menu, home page.",
        "Item page as in the old version: ISSN, ISBN, subjects, clickable keywords, licence with a Creative Commons icon.",
        "Terms of use and seven information pages, accessibility widget, a fix for a bug in the official Polish translation of DSpace 10.1.",
        "Server-side rendering: search engines see titles, authors and DOIs.",
        "Production switchover with tests: items and files, search, login, OAI-PMH, statistics.",
        "Scope: the interface and its configuration. The backend and database are run by the university's IT department.",
      ],
    },
  },
}

const de: CaseStudiesContent = {
  title: "Projektbeispiele",
  intro: "Repositorien, die ich betreue, und eine Oberfläche, die ich für eine neue DSpace-Version gebaut habe.",
  scope: "Leistungsumfang",
  visit: "Repositorium öffnen",
  screenshotAlt: "Startseite des Repositoriums",
  cases: {
    wsbnlu: {
      institution: "Akademie WSB-NLU, Nowy Sącz, Polen",
      name: "Institutionelles Repositorium der WSB-NLU",
      period: "DSpace 9.1 · Betreuung seit April 2026",
      lead: "Laufende Betreuung des Hochschulrepositoriums: Server, Oberfläche, Einreichungsformulare und Metadaten für wissenschaftliche Suchmaschinen.",
      points: [
        "Google Scholar: Zitations-Metadaten im Seitencode, korrekte Daten für Kapitel, Sammelbände und Abschlussarbeiten, Umzug auf eine neue Domain.",
        "OpenAIRE: Konfiguration des Harvestings über OAI-PMH.",
        "Einreichungsformular: Feld für das Literaturverzeichnis zur Hinterlegung der Referenzen bei Crossref, Feld „Herausgeber“ für Bücher.",
        "Oberfläche: korrigierte polnische Übersetzungen, Zitationsexport, Barrierefreiheits-Widget.",
        "Sicherheit: laufende Updates, Überwachung geplanter Aufgaben, verschlüsselte Backups außerhalb des Servers.",
        "Wartung: Log-Rotation, Solr-Update, geplante Aufgaben.",
      ],
    },
    uafm: {
      institution: "Andrzej-Frycz-Modrzewski-Universität Krakau, Polen",
      name: "Repositorium eRIKA",
      period: "DSpace 7.6 → 10.1 · November 2026",
      lead: "Eine neue Repositoriumsoberfläche (ca. 5.400 Einträge) für DSpace 10.1, unter derselben Adresse. Backend und Datenbank hat die IT-Abteilung der Hochschule migriert.",
      points: [
        "Das Erscheinungsbild nach der bisherigen Website nachgebaut: Farben, Logo, Menü, Startseite.",
        "Datensatzansicht wie in der alten Version: ISSN, ISBN, Themen, anklickbare Schlagwörter, Lizenz mit Creative-Commons-Symbol.",
        "Nutzungsbedingungen und sieben Informationsseiten, Barrierefreiheits-Widget, Korrektur eines Fehlers in der offiziellen polnischen Übersetzung von DSpace 10.1.",
        "Serverseitiges Rendering: Suchmaschinen sehen Titel, Autoren und DOIs.",
        "Umschaltung der Produktion mit Tests: Datensätze und Dateien, Suche, Anmeldung, OAI-PMH, Statistiken.",
        "Umfang: die Oberfläche und ihre Konfiguration. Backend und Datenbank betreibt die IT-Abteilung der Universität.",
      ],
    },
  },
}

const fr: CaseStudiesContent = {
  title: "Réalisations",
  intro: "Des dépôts dont je m'occupe, et une interface réalisée pour une nouvelle version de DSpace.",
  scope: "Périmètre des travaux",
  visit: "Ouvrir le dépôt",
  screenshotAlt: "Page d'accueil du dépôt",
  cases: {
    wsbnlu: {
      institution: "Académie WSB-NLU, Nowy Sącz, Pologne",
      name: "Dépôt institutionnel de la WSB-NLU",
      period: "DSpace 9.1 · maintenance depuis avril 2026",
      lead: "Maintenance continue du dépôt de l'université : serveur, interface, formulaires de dépôt et métadonnées pour les moteurs de recherche scientifiques.",
      points: [
        "Google Scholar : métadonnées de citation dans le code des pages, données correctes pour les chapitres, ouvrages collectifs et mémoires, passage à un nouveau domaine.",
        "OpenAIRE : configuration du moissonnage des notices via OAI-PMH.",
        "Formulaire de dépôt : champ bibliographie pour le dépôt des références chez Crossref, champ « Éditeur scientifique » pour les livres.",
        "Interface : traductions polonaises corrigées, export des citations, widget d'accessibilité.",
        "Sécurité : mises à jour régulières, surveillance des tâches planifiées, sauvegardes chiffrées hors du serveur.",
        "Maintenance : rotation des journaux, mise à jour de Solr, tâches planifiées.",
      ],
    },
    uafm: {
      institution: "Université Andrzej Frycz Modrzewski de Cracovie, Pologne",
      name: "Dépôt eRIKA",
      period: "DSpace 7.6 → 10.1 · novembre 2026",
      lead: "Une nouvelle interface du dépôt (environ 5 400 notices) pour DSpace 10.1, à la même adresse. Le service informatique de l'université a migré le backend et la base de données.",
      points: [
        "Apparence reconstituée à partir du site existant : couleurs, logo, menu, page d'accueil.",
        "Page de notice comme dans l'ancienne version : ISSN, ISBN, sujets, mots-clés cliquables, licence avec icône Creative Commons.",
        "Conditions d'utilisation et sept pages d'information, widget d'accessibilité, correction d'une erreur de la traduction polonaise officielle de DSpace 10.1.",
        "Rendu côté serveur : les moteurs de recherche voient titres, auteurs et DOI.",
        "Bascule de la production avec tests : notices et fichiers, recherche, connexion, OAI-PMH, statistiques.",
        "Périmètre : l'interface et sa configuration. Le backend et la base de données sont gérés par le service informatique de l'université.",
      ],
    },
  },
}

const uk: CaseStudiesContent = {
  title: "Реалізації",
  intro: "Репозитарії, які я супроводжую, і інтерфейс, який я підготував для нової версії DSpace.",
  scope: "Обсяг робіт",
  visit: "Відкрити репозитарій",
  screenshotAlt: "Головна сторінка репозитарію",
  cases: {
    wsbnlu: {
      institution: "Академія WSB-NLU, Новий Сонч, Польща",
      name: "Інституційний репозитарій WSB-NLU",
      period: "DSpace 9.1 · супровід з квітня 2026",
      lead: "Постійний супровід репозитарію університету: сервер, інтерфейс, форми подання й метадані для наукових пошукових систем.",
      points: [
        "Google Scholar: метадані цитування в коді сторінки, правильні дані розділів, колективних видань і дипломних робіт, перенесення на новий домен.",
        "OpenAIRE: налаштування збирання записів через OAI-PMH.",
        "Форма подання: поле бібліографії для депонування посилань у Crossref, поле «Редактор» для книг.",
        "Інтерфейс: виправлені польські переклади, експорт цитувань, віджет доступності.",
        "Безпека: поточні оновлення, моніторинг планових завдань, зашифровані резервні копії поза сервером.",
        "Обслуговування: ротація журналів, оновлення Solr, планові завдання.",
      ],
    },
    uafm: {
      institution: "Університет Анджея Фрича Моджевського в Кракові, Польща",
      name: "Репозитарій eRIKA",
      period: "DSpace 7.6 → 10.1 · листопад 2026",
      lead: "Новий інтерфейс репозитарію (близько 5400 записів) для DSpace 10.1, за тією самою адресою. Міграцію бекенду й бази даних виконав ІТ-відділ університету.",
      points: [
        "Вигляд відтворено за попереднім сайтом: кольори, логотип, меню, головна сторінка.",
        "Сторінка запису як у старій версії: ISSN, ISBN, теми, клікабельні ключові слова, ліцензія з іконкою Creative Commons.",
        "Правила користування і сім інформаційних сторінок, віджет доступності, виправлення помилки в офіційному польському перекладі DSpace 10.1.",
        "Рендеринг на сервері: пошукові системи бачать назви, авторів і DOI.",
        "Перемикання продуктивної версії з тестами: записи й файли, пошук, вхід, OAI-PMH, статистика.",
        "Обсяг: інтерфейс і його налаштування. Бекенд і базу даних веде ІТ-відділ університету.",
      ],
    },
  },
}

export const CASE_STUDIES: Record<string, CaseStudiesContent> = { pl, en, de, fr, uk }
