// Case studies: repositories I run or have migrated. Facts from the project notes;
// keep them public-safe (no internal addresses, no people's names).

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
  intro: "Repozytoria, którymi się opiekuję albo które przeniosłem na nową wersję DSpace.",
  scope: "Zakres prac",
  visit: "Otwórz repozytorium",
  screenshotAlt: "Strona główna repozytorium",
  cases: {
    wsbnlu: {
      institution: "Akademia WSB-NLU, Nowy Sącz",
      name: "Repozytorium Instytucjonalne WSB-NLU",
      period: "DSpace 9.1 · opieka od kwietnia 2026",
      lead: "Stała opieka nad repozytorium uczelni: serwer, interfejs, formularze i widoczność w wyszukiwarkach naukowych.",
      points: [
        "Widoczność w Google Scholar: metadane cytowań w kodzie strony, poprawne dane rozdziałów, prac pod redakcją i prac dyplomowych, przeniesienie na nową domenę.",
        "OpenAIRE: przywrócone pobieranie rekordów przez OAI-PMH.",
        "Formularz zgłoszeniowy: pole bibliografii pod deponowanie referencji w Crossref, pole „Redaktor” dla książek.",
        "Interfejs: poprawione polskie tłumaczenia, eksport cytowań, widżet dostępności, szybsze ładowanie stron.",
        "Bezpieczeństwo: szybkie łatanie krytycznych luk (Java, nginx), monitoring zadań okresowych, szyfrowane kopie zapasowe poza serwerem.",
        "Porządki: rotacja logów (ze 103 GB do 7 GB), aktualizacja Solr, naprawione zadania okresowe.",
      ],
    },
    uafm: {
      institution: "Uniwersytet Andrzeja Frycza Modrzewskiego w Krakowie",
      name: "Repozytorium eRIKA",
      period: "DSpace 7.6 → 10.1 · listopad 2026",
      lead: "Przeniesienie interfejsu repozytorium (ok. 5400 pozycji) na nowy serwer z DSpace 10.1, pod tym samym adresem i bez utraty danych.",
      points: [
        "Kod źródłowy starego wyglądu się nie zachował. Odtworzyłem motyw z gotowej, skompilowanej wersji strony: kolory, logo, menu, strona główna.",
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
  intro: "Repositories I look after or have moved to a new DSpace version.",
  scope: "Scope of work",
  visit: "Open the repository",
  screenshotAlt: "Repository home page",
  cases: {
    wsbnlu: {
      institution: "WSB-NLU Academy, Nowy Sącz, Poland",
      name: "WSB-NLU Institutional Repository",
      period: "DSpace 9.1 · maintained since April 2026",
      lead: "Ongoing care of the university's repository: server, interface, submission forms and visibility in scholarly search engines.",
      points: [
        "Google Scholar visibility: citation metadata in the page source, correct data for book chapters, edited volumes and theses, move to a new domain.",
        "OpenAIRE: record harvesting over OAI-PMH working again.",
        "Submission form: a bibliography field for depositing references with Crossref, an \"Editor\" field for books.",
        "Interface: corrected Polish translations, citation export, accessibility widget, faster page loads.",
        "Security: fast patching of critical vulnerabilities (Java, nginx), monitoring of scheduled tasks, encrypted off-server backups.",
        "Housekeeping: log rotation (from 103 GB down to 7 GB), Solr update, scheduled tasks fixed.",
      ],
    },
    uafm: {
      institution: "Andrzej Frycz Modrzewski Kraków University, Poland",
      name: "eRIKA Repository",
      period: "DSpace 7.6 → 10.1 · November 2026",
      lead: "Moving the repository interface (about 5,400 items) to a new server with DSpace 10.1, at the same address and with no data lost.",
      points: [
        "The source code of the old look had not survived. I rebuilt the theme from the compiled production build: colours, logo, menu, home page.",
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
  title: "Referenzen",
  intro: "Repositorien, die ich betreue oder auf eine neue DSpace-Version gebracht habe.",
  scope: "Leistungsumfang",
  visit: "Repositorium öffnen",
  screenshotAlt: "Startseite des Repositoriums",
  cases: {
    wsbnlu: {
      institution: "Akademie WSB-NLU, Nowy Sącz, Polen",
      name: "Institutionelles Repositorium der WSB-NLU",
      period: "DSpace 9.1 · Betreuung seit April 2026",
      lead: "Laufende Betreuung des Hochschulrepositoriums: Server, Oberfläche, Einreichungsformulare und Sichtbarkeit in wissenschaftlichen Suchmaschinen.",
      points: [
        "Sichtbarkeit in Google Scholar: Zitationsmetadaten im Seitenquelltext, korrekte Daten für Buchkapitel, Sammelbände und Abschlussarbeiten, Umzug auf eine neue Domain.",
        "OpenAIRE: Abruf der Datensätze über OAI-PMH funktioniert wieder.",
        "Einreichungsformular: Feld für das Literaturverzeichnis zur Hinterlegung der Referenzen bei Crossref, Feld „Herausgeber“ für Bücher.",
        "Oberfläche: korrigierte polnische Übersetzungen, Zitationsexport, Barrierefreiheits-Widget, schnellere Ladezeiten.",
        "Sicherheit: schnelles Schließen kritischer Lücken (Java, nginx), Überwachung geplanter Aufgaben, verschlüsselte Backups außerhalb des Servers.",
        "Aufräumen: Logrotation (von 103 GB auf 7 GB), Solr-Update, reparierte geplante Aufgaben.",
      ],
    },
    uafm: {
      institution: "Andrzej-Frycz-Modrzewski-Universität Krakau, Polen",
      name: "Repositorium eRIKA",
      period: "DSpace 7.6 → 10.1 · November 2026",
      lead: "Umzug der Repositoriumsoberfläche (ca. 5.400 Einträge) auf einen neuen Server mit DSpace 10.1, unter derselben Adresse und ohne Datenverlust.",
      points: [
        "Der Quellcode des alten Designs war nicht mehr vorhanden. Ich habe das Theme aus dem kompilierten Produktions-Build rekonstruiert: Farben, Logo, Menü, Startseite.",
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
  intro: "Des dépôts dont je m'occupe ou que j'ai migrés vers une nouvelle version de DSpace.",
  scope: "Périmètre des travaux",
  visit: "Ouvrir le dépôt",
  screenshotAlt: "Page d'accueil du dépôt",
  cases: {
    wsbnlu: {
      institution: "Académie WSB-NLU, Nowy Sącz, Pologne",
      name: "Dépôt institutionnel de la WSB-NLU",
      period: "DSpace 9.1 · maintenance depuis avril 2026",
      lead: "Maintenance continue du dépôt de l'université : serveur, interface, formulaires de dépôt et visibilité dans les moteurs de recherche académiques.",
      points: [
        "Visibilité dans Google Scholar : métadonnées de citation dans le code des pages, données correctes pour les chapitres, ouvrages collectifs et mémoires, passage à un nouveau domaine.",
        "OpenAIRE : moissonnage des notices via OAI-PMH rétabli.",
        "Formulaire de dépôt : champ bibliographie pour le dépôt des références chez Crossref, champ « Éditeur scientifique » pour les livres.",
        "Interface : traductions polonaises corrigées, export de citations, widget d'accessibilité, pages plus rapides.",
        "Sécurité : correction rapide des failles critiques (Java, nginx), surveillance des tâches planifiées, sauvegardes chiffrées hors du serveur.",
        "Remise en ordre : rotation des journaux (de 103 Go à 7 Go), mise à jour de Solr, tâches planifiées réparées.",
      ],
    },
    uafm: {
      institution: "Université Andrzej Frycz Modrzewski de Cracovie, Pologne",
      name: "Dépôt eRIKA",
      period: "DSpace 7.6 → 10.1 · novembre 2026",
      lead: "Migration de l'interface du dépôt (environ 5 400 notices) vers un nouveau serveur sous DSpace 10.1, à la même adresse et sans perte de données.",
      points: [
        "Le code source de l'ancien thème n'existait plus. J'ai reconstruit le thème à partir de la version compilée en production : couleurs, logo, menu, page d'accueil.",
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
  title: "Reference",
  intro: "Repozitáře, o které se starám nebo které jsem převedl na novou verzi DSpace.",
  scope: "Rozsah prací",
  visit: "Otevřít repozitář",
  screenshotAlt: "Úvodní stránka repozitáře",
  cases: {
    wsbnlu: {
      institution: "Akademie WSB-NLU, Nowy Sącz, Polsko",
      name: "Institucionální repozitář WSB-NLU",
      period: "DSpace 9.1 · správa od dubna 2026",
      lead: "Průběžná správa repozitáře vysoké školy: server, rozhraní, formuláře pro vkládání a viditelnost ve vědeckých vyhledávačích.",
      points: [
        "Viditelnost v Google Scholar: citační metadata ve zdrojovém kódu stránky, správné údaje pro kapitoly, editované svazky a závěrečné práce, přechod na novou doménu.",
        "OpenAIRE: obnovené stahování záznamů přes OAI-PMH.",
        "Formulář pro vkládání: pole pro bibliografii k ukládání referencí do Crossref, pole „Editor“ pro knihy.",
        "Rozhraní: opravené polské překlady, export citací, widget přístupnosti, rychlejší načítání stránek.",
        "Bezpečnost: rychlé záplatování kritických zranitelností (Java, nginx), monitoring plánovaných úloh, šifrované zálohy mimo server.",
        "Úklid: rotace logů (ze 103 GB na 7 GB), aktualizace Solr, opravené plánované úlohy.",
      ],
    },
    uafm: {
      institution: "Univerzita Andrzeje Frycze Modrzewského v Krakově, Polsko",
      name: "Repozitář eRIKA",
      period: "DSpace 7.6 → 10.1 · listopad 2026",
      lead: "Převod rozhraní repozitáře (cca 5 400 záznamů) na nový server s DSpace 10.1, na stejné adrese a bez ztráty dat.",
      points: [
        "Zdrojový kód starého vzhledu se nedochoval. Motiv jsem obnovil z hotové, zkompilované verze webu: barvy, logo, menu, úvodní stránka.",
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
  title: "Referencie",
  intro: "Repozitáre, o ktoré sa starám alebo ktoré som previedol na novú verziu DSpace.",
  scope: "Rozsah prác",
  visit: "Otvoriť repozitár",
  screenshotAlt: "Úvodná stránka repozitára",
  cases: {
    wsbnlu: {
      institution: "Akadémia WSB-NLU, Nowy Sącz, Poľsko",
      name: "Inštitucionálny repozitár WSB-NLU",
      period: "DSpace 9.1 · správa od apríla 2026",
      lead: "Priebežná správa repozitára vysokej školy: server, rozhranie, formuláre na vkladanie a viditeľnosť vo vedeckých vyhľadávačoch.",
      points: [
        "Viditeľnosť v Google Scholar: citačné metadáta v zdrojovom kóde stránky, správne údaje pre kapitoly, editované zväzky a záverečné práce, prechod na novú doménu.",
        "OpenAIRE: obnovené sťahovanie záznamov cez OAI-PMH.",
        "Formulár na vkladanie: pole pre bibliografiu na ukladanie referencií do Crossref, pole „Editor“ pre knihy.",
        "Rozhranie: opravené poľské preklady, export citácií, widget prístupnosti, rýchlejšie načítanie stránok.",
        "Bezpečnosť: rýchle záplatovanie kritických zraniteľností (Java, nginx), monitoring plánovaných úloh, šifrované zálohy mimo servera.",
        "Upratovanie: rotácia logov (zo 103 GB na 7 GB), aktualizácia Solr, opravené plánované úlohy.",
      ],
    },
    uafm: {
      institution: "Univerzita Andrzeja Frycza Modrzewského v Krakove, Poľsko",
      name: "Repozitár eRIKA",
      period: "DSpace 7.6 → 10.1 · november 2026",
      lead: "Prevod rozhrania repozitára (cca 5 400 záznamov) na nový server s DSpace 10.1, na tej istej adrese a bez straty dát.",
      points: [
        "Zdrojový kód starého vzhľadu sa nezachoval. Motív som obnovil z hotovej, skompilovanej verzie webu: farby, logo, menu, úvodná stránka.",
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
  intro: "Репозитарії, які я супроводжую або переніс на нову версію DSpace.",
  scope: "Обсяг робіт",
  visit: "Відкрити репозитарій",
  screenshotAlt: "Головна сторінка репозитарію",
  cases: {
    wsbnlu: {
      institution: "Академія WSB-NLU, Новий Сонч, Польща",
      name: "Інституційний репозитарій WSB-NLU",
      period: "DSpace 9.1 · супровід з квітня 2026",
      lead: "Постійний супровід репозитарію університету: сервер, інтерфейс, форми подання і видимість у наукових пошукових системах.",
      points: [
        "Видимість у Google Scholar: метадані цитування в коді сторінки, коректні дані для розділів, колективних праць і дипломних робіт, перехід на новий домен.",
        "OpenAIRE: відновлено збирання записів через OAI-PMH.",
        "Форма подання: поле бібліографії для депонування посилань у Crossref, поле «Редактор» для книг.",
        "Інтерфейс: виправлені польські переклади, експорт цитувань, віджет доступності, швидше завантаження сторінок.",
        "Безпека: швидке закриття критичних вразливостей (Java, nginx), моніторинг планових завдань, зашифровані резервні копії поза сервером.",
        "Наведення ладу: ротація журналів (зі 103 ГБ до 7 ГБ), оновлення Solr, виправлені планові завдання.",
      ],
    },
    uafm: {
      institution: "Університет Анджея Фрича Моджевського в Кракові, Польща",
      name: "Репозитарій eRIKA",
      period: "DSpace 7.6 → 10.1 · листопад 2026",
      lead: "Перенесення інтерфейсу репозитарію (близько 5400 записів) на новий сервер з DSpace 10.1, за тією самою адресою і без втрати даних.",
      points: [
        "Вихідний код старого оформлення не зберігся. Я відтворив тему з готової скомпільованої версії сайту: кольори, логотип, меню, головна сторінка.",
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
  intro: "Repozitoriji, kurus uzturu vai esmu pārcēlis uz jaunu DSpace versiju.",
  scope: "Darbu apjoms",
  visit: "Atvērt repozitoriju",
  screenshotAlt: "Repozitorija sākumlapa",
  cases: {
    wsbnlu: {
      institution: "WSB-NLU akadēmija, Novi Sonča, Polija",
      name: "WSB-NLU institucionālais repozitorijs",
      period: "DSpace 9.1 · uzturēšana kopš 2026. gada aprīļa",
      lead: "Pastāvīga augstskolas repozitorija uzturēšana: serveris, saskarne, iesniegšanas veidlapas un redzamība zinātniskajās meklētājprogrammās.",
      points: [
        "Redzamība Google Scholar: citēšanas metadati lapas kodā, pareizi dati nodaļām, rakstu krājumiem un noslēguma darbiem, pāreja uz jaunu domēnu.",
        "OpenAIRE: atjaunota ierakstu ievākšana caur OAI-PMH.",
        "Iesniegšanas veidlapa: bibliogrāfijas lauks atsauču deponēšanai Crossref, lauks „Redaktors” grāmatām.",
        "Saskarne: laboti poļu tulkojumi, citātu eksports, pieejamības logrīks, ātrāka lapu ielāde.",
        "Drošība: ātra kritisko ievainojamību labošana (Java, nginx), plānoto uzdevumu uzraudzība, šifrētas rezerves kopijas ārpus servera.",
        "Kārtības ieviešana: žurnālu rotācija (no 103 GB līdz 7 GB), Solr atjaunināšana, laboti plānotie uzdevumi.",
      ],
    },
    uafm: {
      institution: "Andžeja Friča Modževska Krakovas universitāte, Polija",
      name: "Repozitorijs eRIKA",
      period: "DSpace 7.6 → 10.1 · 2026. gada novembris",
      lead: "Repozitorija saskarnes (ap 5400 ierakstu) pārcelšana uz jaunu serveri ar DSpace 10.1, tajā pašā adresē un bez datu zuduma.",
      points: [
        "Vecā izskata pirmkods nebija saglabājies. Tēmu atjaunoju no gatavās, kompilētās vietnes versijas: krāsas, logotips, izvēlne, sākumlapa.",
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
  intro: "Repositorios que mantengo o que he migrado a una nueva versión de DSpace.",
  scope: "Alcance del trabajo",
  visit: "Abrir el repositorio",
  screenshotAlt: "Página de inicio del repositorio",
  cases: {
    wsbnlu: {
      institution: "Academia WSB-NLU, Nowy Sącz, Polonia",
      name: "Repositorio institucional de la WSB-NLU",
      period: "DSpace 9.1 · mantenimiento desde abril de 2026",
      lead: "Mantenimiento continuo del repositorio de la universidad: servidor, interfaz, formularios de envío y visibilidad en buscadores académicos.",
      points: [
        "Visibilidad en Google Scholar: metadatos de cita en el código de la página, datos correctos para capítulos, obras colectivas y trabajos de fin de estudios, traslado a un nuevo dominio.",
        "OpenAIRE: recolección de registros por OAI-PMH restablecida.",
        "Formulario de envío: campo de bibliografía para depositar referencias en Crossref, campo «Editor» para libros.",
        "Interfaz: traducciones al polaco corregidas, exportación de citas, widget de accesibilidad, páginas más rápidas.",
        "Seguridad: parcheo rápido de vulnerabilidades críticas (Java, nginx), supervisión de tareas programadas, copias de seguridad cifradas fuera del servidor.",
        "Puesta en orden: rotación de registros (de 103 GB a 7 GB), actualización de Solr, tareas programadas reparadas.",
      ],
    },
    uafm: {
      institution: "Universidad Andrzej Frycz Modrzewski de Cracovia, Polonia",
      name: "Repositorio eRIKA",
      period: "DSpace 7.6 → 10.1 · noviembre de 2026",
      lead: "Migración de la interfaz del repositorio (unos 5400 ítems) a un nuevo servidor con DSpace 10.1, en la misma dirección y sin pérdida de datos.",
      points: [
        "El código fuente del diseño antiguo no se había conservado. Reconstruí el tema a partir de la versión compilada en producción: colores, logotipo, menú, página de inicio.",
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
  intro: "Repositórios que mantenho ou que migrei para uma nova versão do DSpace.",
  scope: "Âmbito do trabalho",
  visit: "Abrir o repositório",
  screenshotAlt: "Página inicial do repositório",
  cases: {
    wsbnlu: {
      institution: "Academia WSB-NLU, Nowy Sącz, Polónia",
      name: "Repositório institucional da WSB-NLU",
      period: "DSpace 9.1 · manutenção desde abril de 2026",
      lead: "Manutenção contínua do repositório da universidade: servidor, interface, formulários de submissão e visibilidade nos motores de pesquisa académicos.",
      points: [
        "Visibilidade no Google Scholar: metadados de citação no código da página, dados corretos para capítulos, obras coletivas e trabalhos finais, mudança para um novo domínio.",
        "OpenAIRE: recolha de registos por OAI-PMH restabelecida.",
        "Formulário de submissão: campo de bibliografia para depositar referências na Crossref, campo «Editor» para livros.",
        "Interface: traduções para polaco corrigidas, exportação de citações, widget de acessibilidade, páginas mais rápidas.",
        "Segurança: correção rápida de vulnerabilidades críticas (Java, nginx), monitorização de tarefas agendadas, cópias de segurança cifradas fora do servidor.",
        "Arrumação: rotação de registos (de 103 GB para 7 GB), atualização do Solr, tarefas agendadas corrigidas.",
      ],
    },
    uafm: {
      institution: "Universidade Andrzej Frycz Modrzewski de Cracóvia, Polónia",
      name: "Repositório eRIKA",
      period: "DSpace 7.6 → 10.1 · novembro de 2026",
      lead: "Migração da interface do repositório (cerca de 5400 itens) para um novo servidor com DSpace 10.1, no mesmo endereço e sem perda de dados.",
      points: [
        "O código-fonte do aspeto antigo não se tinha conservado. Reconstruí o tema a partir da versão compilada em produção: cores, logótipo, menu, página inicial.",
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
