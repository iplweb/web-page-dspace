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

const cs: CaseStudiesContent = {
  title: "Realizované projekty",
  intro: "Repozitáře, o které se starám, a rozhraní, které jsem připravil pro novou verzi DSpace.",
  scope: "Rozsah prací",
  visit: "Otevřít repozitář",
  screenshotAlt: "Úvodní stránka repozitáře",
  cases: {
    wsbnlu: {
      institution: "Akademie WSB-NLU, Nowy Sącz, Polsko",
      name: "Institucionální repozitář WSB-NLU",
      period: "DSpace 9.1 · správa od dubna 2026",
      lead: "Průběžná správa repozitáře vysoké školy: server, rozhraní, formuláře pro vkládání a metadata pro vědecké vyhledávače.",
      points: [
        "Google Scholar: citační metadata v kódu stránky, správné údaje kapitol, sborníků a závěrečných prací, přesun na novou doménu.",
        "OpenAIRE: nastavení sklízení záznamů přes OAI-PMH.",
        "Formulář pro vkládání: pole pro bibliografii k ukládání referencí do Crossref, pole „Editor“ pro knihy.",
        "Rozhraní: opravené polské překlady, export citací, widget přístupnosti.",
        "Bezpečnost: průběžné aktualizace, sledování plánovaných úloh, šifrované zálohy mimo server.",
        "Údržba: rotace logů, aktualizace Solr, plánované úlohy.",
      ],
    },
    uafm: {
      institution: "Univerzita Andrzeje Frycze Modrzewského v Krakově, Polsko",
      name: "Repozitář eRIKA",
      period: "DSpace 7.6 → 10.1 · listopad 2026",
      lead: "Nové rozhraní repozitáře (cca 5 400 záznamů) pro DSpace 10.1, na stejné adrese. Migraci backendu a databáze provedlo IT oddělení univerzity.",
      points: [
        "Vzhled obnovený podle dosavadního webu: barvy, logo, menu, úvodní stránka.",
        "Zobrazení záznamu jako ve staré verzi: ISSN, ISBN, témata, klikatelná klíčová slova, licence s ikonou Creative Commons.",
        "Podmínky užívání a sedm informačních stránek, widget přístupnosti, oprava chyby v oficiálním polském překladu DSpace 10.1.",
        "Vykreslování na serveru: vyhledávače vidí názvy, autory a DOI.",
        "Přepnutí produkce s testy: záznamy a soubory, vyhledávání, přihlášení, OAI-PMH, statistiky.",
        "Rozsah: rozhraní a jeho konfigurace. Backend a databázi spravuje IT oddělení univerzity.",
      ],
    },
  },
}

const sk: CaseStudiesContent = {
  title: "Realizované projekty",
  intro: "Repozitáre, o ktoré sa starám, a rozhranie, ktoré som pripravil pre novú verziu DSpace.",
  scope: "Rozsah prác",
  visit: "Otvoriť repozitár",
  screenshotAlt: "Úvodná stránka repozitára",
  cases: {
    wsbnlu: {
      institution: "Akadémia WSB-NLU, Nowy Sącz, Poľsko",
      name: "Inštitucionálny repozitár WSB-NLU",
      period: "DSpace 9.1 · správa od apríla 2026",
      lead: "Priebežná správa repozitára vysokej školy: server, rozhranie, formuláre na vkladanie a metadáta pre vedecké vyhľadávače.",
      points: [
        "Google Scholar: citačné metadáta v kóde stránky, správne údaje kapitol, zborníkov a záverečných prác, presun na novú doménu.",
        "OpenAIRE: nastavenie zberu záznamov cez OAI-PMH.",
        "Formulár na vkladanie: pole pre bibliografiu na ukladanie referencií do Crossref, pole „Editor“ pre knihy.",
        "Rozhranie: opravené poľské preklady, export citácií, widget prístupnosti.",
        "Bezpečnosť: priebežné aktualizácie, sledovanie plánovaných úloh, šifrované zálohy mimo servera.",
        "Údržba: rotácia logov, aktualizácia Solr, plánované úlohy.",
      ],
    },
    uafm: {
      institution: "Univerzita Andrzeja Frycza Modrzewského v Krakove, Poľsko",
      name: "Repozitár eRIKA",
      period: "DSpace 7.6 → 10.1 · november 2026",
      lead: "Nové rozhranie repozitára (cca 5 400 záznamov) pre DSpace 10.1, na tej istej adrese. Migráciu backendu a databázy vykonalo IT oddelenie univerzity.",
      points: [
        "Vzhľad obnovený podľa doterajšieho webu: farby, logo, menu, úvodná stránka.",
        "Zobrazenie záznamu ako v starej verzii: ISSN, ISBN, témy, klikateľné kľúčové slová, licencia s ikonou Creative Commons.",
        "Podmienky používania a sedem informačných stránok, widget prístupnosti, oprava chyby v oficiálnom poľskom preklade DSpace 10.1.",
        "Vykresľovanie na serveri: vyhľadávače vidia názvy, autorov a DOI.",
        "Prepnutie produkcie s testami: záznamy a súbory, vyhľadávanie, prihlásenie, OAI-PMH, štatistiky.",
        "Rozsah: rozhranie a jeho konfigurácia. Backend a databázu spravuje IT oddelenie univerzity.",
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

const lv: CaseStudiesContent = {
  title: "Īstenotie projekti",
  intro: "Repozitoriji, kurus uzturu, un saskarne, ko izveidoju jaunai DSpace versijai.",
  scope: "Darbu apjoms",
  visit: "Atvērt repozitoriju",
  screenshotAlt: "Repozitorija sākumlapa",
  cases: {
    wsbnlu: {
      institution: "WSB-NLU akadēmija, Novi Sonča, Polija",
      name: "WSB-NLU institucionālais repozitorijs",
      period: "DSpace 9.1 · uzturēšana kopš 2026. gada aprīļa",
      lead: "Pastāvīga augstskolas repozitorija uzturēšana: serveris, saskarne, iesniegšanas veidlapas un metadati zinātniskajām meklētājprogrammām.",
      points: [
        "Google Scholar: citēšanas metadati lapas kodā, pareizi dati nodaļām, rakstu krājumiem un noslēguma darbiem, pāreja uz jaunu domēnu.",
        "OpenAIRE: ierakstu ievākšanas konfigurācija caur OAI-PMH.",
        "Iesniegšanas veidlapa: bibliogrāfijas lauks atsauču deponēšanai Crossref, lauks „Redaktors” grāmatām.",
        "Saskarne: laboti poļu tulkojumi, citātu eksports, pieejamības logrīks.",
        "Drošība: regulāri atjauninājumi, plānoto uzdevumu uzraudzība, šifrētas rezerves kopijas ārpus servera.",
        "Uzturēšana: žurnālu rotācija, Solr atjaunināšana, plānotie uzdevumi.",
      ],
    },
    uafm: {
      institution: "Andžeja Friča Modževska Krakovas universitāte, Polija",
      name: "Repozitorijs eRIKA",
      period: "DSpace 7.6 → 10.1 · 2026. gada novembris",
      lead: "Jauna repozitorija saskarne (ap 5400 ierakstu) DSpace 10.1, tajā pašā adresē. Aizmugursistēmu un datubāzi migrēja augstskolas IT nodaļa.",
      points: [
        "Izskats atjaunots pēc līdzšinējās vietnes: krāsas, logo, izvēlne, sākumlapa.",
        "Ieraksta skats kā vecajā versijā: ISSN, ISBN, tēmas, klikšķināmi atslēgvārdi, licence ar Creative Commons ikonu.",
        "Lietošanas noteikumi un septiņas informatīvās lapas, pieejamības logrīks, kļūdas labojums oficiālajā DSpace 10.1 poļu tulkojumā.",
        "Renderēšana serverī: meklētājprogrammas redz nosaukumus, autorus un DOI.",
        "Ražošanas pārslēgšana ar testiem: ieraksti un faili, meklēšana, pieteikšanās, OAI-PMH, statistika.",
        "Apjoms: saskarne un tās konfigurācija. Aizmugursistēmu un datubāzi uztur universitātes IT nodaļa.",
      ],
    },
  },
}

const es: CaseStudiesContent = {
  title: "Proyectos",
  intro: "Repositorios que mantengo y una interfaz que preparé para una nueva versión de DSpace.",
  scope: "Alcance del trabajo",
  visit: "Abrir el repositorio",
  screenshotAlt: "Página de inicio del repositorio",
  cases: {
    wsbnlu: {
      institution: "Academia WSB-NLU, Nowy Sącz, Polonia",
      name: "Repositorio institucional de la WSB-NLU",
      period: "DSpace 9.1 · mantenimiento desde abril de 2026",
      lead: "Mantenimiento continuo del repositorio de la universidad: servidor, interfaz, formularios de envío y metadatos para buscadores académicos.",
      points: [
        "Google Scholar: metadatos de citación en el código de la página, datos correctos de capítulos, obras colectivas y trabajos de fin de estudios, traslado a un nuevo dominio.",
        "OpenAIRE: configuración de la recolección de registros por OAI-PMH.",
        "Formulario de envío: campo de bibliografía para depositar referencias en Crossref, campo «Editor» para libros.",
        "Interfaz: traducciones al polaco corregidas, exportación de citas, widget de accesibilidad.",
        "Seguridad: actualizaciones periódicas, supervisión de tareas programadas, copias de seguridad cifradas fuera del servidor.",
        "Mantenimiento: rotación de registros, actualización de Solr, tareas programadas.",
      ],
    },
    uafm: {
      institution: "Universidad Andrzej Frycz Modrzewski de Cracovia, Polonia",
      name: "Repositorio eRIKA",
      period: "DSpace 7.6 → 10.1 · noviembre de 2026",
      lead: "Una nueva interfaz del repositorio (unos 5400 ítems) para DSpace 10.1, en la misma dirección. El departamento de TI de la universidad migró el backend y la base de datos.",
      points: [
        "Aspecto recreado a partir del sitio anterior: colores, logotipo, menú, página de inicio.",
        "Vista del ítem como en la versión anterior: ISSN, ISBN, materias, palabras clave con enlace, licencia con icono de Creative Commons.",
        "Condiciones de uso y siete páginas informativas, widget de accesibilidad, corrección de un error en la traducción oficial al polaco de DSpace 10.1.",
        "Renderizado en el servidor: los buscadores ven títulos, autores y DOI.",
        "Cambio de producción con pruebas: ítems y archivos, búsqueda, inicio de sesión, OAI-PMH, estadísticas.",
        "Alcance: la interfaz y su configuración. El backend y la base de datos los gestiona el departamento de TI de la universidad.",
      ],
    },
  },
}

const pt: CaseStudiesContent = {
  title: "Projetos",
  intro: "Repositórios que mantenho e uma interface que preparei para uma nova versão do DSpace.",
  scope: "Âmbito do trabalho",
  visit: "Abrir o repositório",
  screenshotAlt: "Página inicial do repositório",
  cases: {
    wsbnlu: {
      institution: "Academia WSB-NLU, Nowy Sącz, Polónia",
      name: "Repositório institucional da WSB-NLU",
      period: "DSpace 9.1 · manutenção desde abril de 2026",
      lead: "Manutenção contínua do repositório da universidade: servidor, interface, formulários de submissão e metadados para motores de pesquisa académicos.",
      points: [
        "Google Scholar: metadados de citação no código da página, dados corretos de capítulos, obras coletivas e trabalhos finais, mudança para um novo domínio.",
        "OpenAIRE: configuração da recolha de registos por OAI-PMH.",
        "Formulário de submissão: campo de bibliografia para depositar referências na Crossref, campo «Editor» para livros.",
        "Interface: traduções polacas corrigidas, exportação de citações, widget de acessibilidade.",
        "Segurança: atualizações regulares, monitorização de tarefas agendadas, cópias de segurança cifradas fora do servidor.",
        "Manutenção: rotação de registos, atualização do Solr, tarefas agendadas.",
      ],
    },
    uafm: {
      institution: "Universidade Andrzej Frycz Modrzewski de Cracóvia, Polónia",
      name: "Repositório eRIKA",
      period: "DSpace 7.6 → 10.1 · novembro de 2026",
      lead: "Uma nova interface do repositório (cerca de 5400 itens) para o DSpace 10.1, no mesmo endereço. O departamento de TI da universidade migrou o backend e a base de dados.",
      points: [
        "Aspeto recriado a partir do site anterior: cores, logótipo, menu, página inicial.",
        "Página do item como na versão antiga: ISSN, ISBN, assuntos, palavras-chave com ligação, licença com ícone Creative Commons.",
        "Termos de utilização e sete páginas informativas, widget de acessibilidade, correção de um erro na tradução oficial para polaco do DSpace 10.1.",
        "Renderização no servidor: os motores de pesquisa veem títulos, autores e DOI.",
        "Passagem à produção com testes: itens e ficheiros, pesquisa, início de sessão, OAI-PMH, estatísticas.",
        "Âmbito: a interface e a sua configuração. O backend e a base de dados são geridos pelo departamento de TI da universidade.",
      ],
    },
  },
}

export const CASE_STUDIES: Record<string, CaseStudiesContent> = { pl, en, de, fr, cs, sk, uk, lv, es, pt }
