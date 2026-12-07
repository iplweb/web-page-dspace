import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: eine schnelle Oberfläche für DSpace 10",
  description:
    "DSpace Turbo Frontend: der öffentliche Teil von DSpace 10 serverseitig gerendert (Django, HTMX), nur lesend, mit Cache und Messungen gegenüber dspace-angular.",
}

export const content: Content = {
  label: "Technische Beschreibung",
  h1: "DSpace Turbo Frontend",
  lead: "Eine schnelle Oberfläche für den öffentlichen Teil von DSpace 10, vollständig auf dem Server gerendert. Sie liest die PostgreSQL-Datenbank und das Solr von DSpace direkt und zeigt, was ein anonymer Leser sehen darf: Datensatz- und Entitätsseiten, Suche, Browsen, Datei-Downloads, Handles und alte URLs. Alles andere bleibt in der Standard-Angular-Oberfläche, die Turbo das Panel nennt.",
  status:
    "Experimentell. Entwickelt und getestet mit DSpace 10.1 und den offiziellen Demodaten; bisher nirgends im Produktivbetrieb.",
  github: "Code auf GitHub",
  book: "Termin vereinbaren",
  close: "Schließen",
  why: {
    title: "Warum es das gibt",
    angular: {
      title: "dspace-angular",
      items: [
        "Beim Öffnen einer Datensatzseite lädt der Browser etwa 1–1,6 MB in 55–90 Anfragen.",
        "Der Inhalt erscheint nach etwa einer Sekunde, sobald die Anwendung gestartet ist.",
        "Such- und Browse-Seiten kommen vom Server als leere Hülle (etwa 1 KB). Suchmaschinen sehen keine Ergebnisse, bevor sie JavaScript ausführen.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Eine HTML-Seite von wenigen KB pro Ansicht.",
        "Kein Framework, das im Browser starten muss; der Inhalt steht bereits im HTML.",
        "Suchmaschinen und Harvester erhalten den Inhalt sofort, und die Website funktioniert auch ohne JavaScript.",
      ],
    },
  },
  arch: {
    title: "Architektur",
    lead: "Turbo steht vor demselben DSpace wie Angular und nutzt dieselben Daten. In DSpace muss nichts geändert oder kopiert werden.",
    browser: "Leser",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · öffentliche Seiten",
    panel: "Panel (dspace-angular)",
    panelNote: "Anmeldung, Einreichung, Administration",
    stores: [
      { name: "PostgreSQL", note: "Rolle nur mit Leserechten" },
      { name: "Solr", note: "Core search, dieselbe Discovery-Konfiguration" },
      { name: "REST API", note: "Dateien, Zugriffsstatistik, Signposting" },
    ],
  },
  sections: [
    {
      title: "Technologie",
      items: [
        "Python 3.14, Django 5.2, gunicorn und psycopg 3.",
        "HTMX (etwa 14 KB komprimiert) ist das einzige Skript: Ein Wechsel der Facette oder der Ergebnisseite tauscht nur die Ergebnisse aus, und dieselbe URL ohne HTMX liefert die ganze Seite.",
        "Ein eigenes Stylesheet, kein Bootstrap. Kein Bundler und kein Node zur Laufzeit.",
        "Etwa 3.700 Zeilen Python. Ein einziges Modul (widocznosc.py) entscheidet, was ein anonymer Leser sehen darf, sodass es sich vollständig prüfen lässt.",
      ],
    },
    {
      title: "Datenzugriff",
      items: [
        "Turbo verbindet sich mit PostgreSQL über eine Rolle nur mit Leserechten, und zusätzlich wird die Sitzung auf read-only erzwungen. Im Docker-Stack verbindet es sich ausschließlich über einen Unix-Socket.",
        "Es gibt keine ORM-Migrationen, und in die DSpace-Datenbank wird nie geschrieben.",
        "Suche und Browsen fragen den Core search von Solr mit derselben Discovery-Konfiguration wie DSpace ab.",
        "Die REST API von DSpace dient nur für Datei-Downloads, die Zugriffsstatistik und Signposting-Header, nie zum Zusammensetzen einer Seite.",
      ],
    },
    {
      title: "Ein Cache, der selbst weiß, wann er veraltet ist",
      text: "Turbo hat keine angemeldeten Benutzer, daher ist jede Seite für alle Leser gleich (nur die Sprache unterscheidet sich). Das ist der Idealfall, um die gesamte HTTP-Antwort zwischenzuspeichern. Der eingebaute Cache von Django läuft jedoch nur nach Zeit ab, deshalb baut Turbo Schlüssel, die von selbst veralten:",
      items: [
        "Datensatzseite: Pfad, Sprache, Datum der letzten Änderung des Datensatzes und das heutige Datum (ein Embargo endet um Mitternacht). Die Prüfung ist eine Abfrage über den Primärschlüssel, etwa 0,1 ms.",
        "Suche, Browsen, Startseite: Pfad, vollständige Abfrage, Sprache und eine „Generation“, also das jüngste Änderungsdatum im gesamten Repositorium, im Hintergrund alle 30–60 s neu berechnet. Jede Änderung im Repositorium aktualisiert die Listen innerhalb einer Minute, ganz ohne Hooks in DSpace.",
        "Redis, gemeinsam für alle gunicorn-Prozesse. HTMX-Fragmente werden getrennt zwischengespeichert (Vary: HX-Request).",
        "ETag und Last-Modified, sodass die Rückkehr zu einer Seite eine 304-Antwort ohne Inhalt ist.",
        "Seitenaufrufe werden auch dann an die DSpace-Statistik gemeldet, wenn die Seite aus dem Cache kommt.",
      ],
    },
    {
      title: "Kompatibilität mit dem Standard-DSpace",
      items: [
        "Dieselben öffentlichen URLs wie dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download und alte Links /bitstream/handle/…. Von 59 URLs aus den Angular-Routen enden 56 gleich; 3 weichen bewusst ab, zum Beispiel liefert Turbo einen echten 404-Fehler, wo Angular 200 mit einer Fehlermeldung liefert.",
        "Tests vergleichen Turbo mit der REST API von DSpace: Metadaten jedes öffentlichen Datensatzes, seine Dateien, Bereiche und Sammlungen; Suchergebnisse, ihre Reihenfolge und Facetten; Browse-Indizes; die Sichtbarkeit von Datensätzen unter Embargo, mit eingeschränktem Zugriff, zurückgezogenen und nicht auffindbaren.",
        "Seitenaufrufe gelangen wie aus Angular in die DSpace-Statistik, mit der echten IP-Adresse des Lesers, sodass DSpace Bots weiterhin herausfiltert.",
        "Google Scholar-Meta-Tags, zugeordnet wie in Angular, und Signposting-Header.",
        "Ein optionaler Handle-Server, dessen Antworten Byte für Byte denen des CNRI-Servers entsprechen.",
        "Erscheinungsbild aus denselben Einstellungen wie Angular: 16 fertige Vorlagen, dunkler Modus, lokal ausgelieferte Schriften, Layouts für Kopfzeile, Startseite und Datensatzseiten. Eigenes CSS, das für das Markup von Angular geschrieben wurde, wird nicht angewendet.",
        "Englisch und Polnisch, ausgewählt wie in dspace-angular; die Beschriftungen von Facetten und Sortierung lauten wie in Angular.",
      ],
    },
    {
      title: "Was in Angular bleibt",
      text: "Alles, was Daten verändert: Anmeldung, Einreichen und Bearbeiten von Datensätzen, Workflow und Administration, Kopieanforderung und das Feedback-Formular. Turbo beantwortet diese URLs mit einer Weiterleitung auf denselben Pfad im Panel (panel.<Domain>). Redakteure arbeiten wie bisher in Angular; Leser merken nur, dass öffentliche Seiten schneller laden. Diese Aufteilung ist der heutige Stand und kann sich ändern.",
    },
  ],
  bench: {
    title: "Messungen",
    lead: "Die Demodaten von DSpace 10.1, 100-fach vervielfältigt: 48.700 Datensätze, 712.000 Metadatenwerte, 74.100 Beziehungen. Beide Oberflächen auf demselben Backend, Solr und PostgreSQL 17, auf einer Maschine. Gemessen am 7. Dezember 2026.",
    head: ["Seite", "Turbo", "Angular", "Turbo: Anfragen / KB", "Angular: Anfragen / KB"],
    rows: [
      ["Startseite", 43, 396, "13 / 74", "56 / 1.348"],
      ["Datensatzseite", 47, 399, "4 / 73", "58 / 1.169"],
      ["Person mit 190 Publikationen", 43, 476, "2 / 68", "86 / 1.349"],
      ["Suche „dengue“ (11.300 Treffer)", 52, 1042, "2 / 70", "85 / 1.392"],
      ["Suche, Seite 40", 52, 924, "8 / 73", "86 / 1.214"],
      ["Suche mit Themenfacette", 56, 955, "22 / 76", "84 / 1.408"],
      ["Browsen nach Titel, Seite 50", 47, 914, "2 / 67", "55 / 1.124"],
    ],
    tpTitle: "Serverdurchsatz, Datensatzseite (8 gleichzeitige Clients, sofern nicht anders angegeben)",
    tpHead: ["", "Anfr./s", "Median"],
    tpRows: [
      ["Turbo mit Seiten-Cache (je Prozess)", "8.450", "1 ms"],
      ["Turbo mit Seiten-Cache in memcached (gemeinsam für alle Prozesse)", "6.074", "1 ms"],
      ["Turbo + Rust-Engine, Seiten-Cache in memcached", "39.760", "< 1 ms"],
      ["Turbo + Rust-Engine, memcached, 32 Clients", "40.068", "1 ms"],
      ["Turbo mit Seiten-Cache, 32 Prozesse und 32 Clients", "17.300", "2 ms"],
      ["Turbo ohne Cache", "1.209", "7 ms"],
      ["Turbo ohne Cache, 32 Prozesse und 32 Clients", "4.328", "7 ms"],
      ["Angular SSR, normaler Leser (standardmäßig ohne Cache)", "7", "1.052 ms"],
      ["Angular SSR, Googlebot (Cache für Bots)", "769", "10 ms"],
      ["Wie ein Crawler: Turbo, jeder der 48.700 Datensätze einmal, leerer Cache", "721", "11 ms"],
      ["Wie ein Crawler: Turbo + Rust-Engine, jeder der 48.700 Datensätze einmal, leerer Cache", "794", "10 ms"],
      ["Wie ein Crawler: Turbo, 32 Prozesse und 32 Clients", "1.159", "27 ms"],
      ["Wie ein Crawler: Turbo + Rust-Engine, 32 Prozesse und 32 Clients (95. Perzentil: 153 ms)", "861", "11 ms"],
      ["Wie ein Crawler: Angular SSR, 2.000 zufällige Datensätze, je einmal (Googlebot)", "4,5", "1.807 ms"],
    ],
    tpNote: "Angular rendert Such- und Browse-Seiten nur im Browser (der Server sendet eine leere Hülle von 1 KB), daher fehlen sie in der Durchsatztabelle. Die Rust-Engine ist optional und steht vor Python: Datensatzseiten aus dem Seiten-Cache (Redis oder memcached) liefert sie selbst aus, alles andere und jeden Cache-Fehltreffer reicht sie an Turbo weiter. Das hat seinen Preis: Seiten, die sie nicht selbst ausliefert (Startseite, Suche), sind über sie 6–26 % langsamer, ein Fehltreffer kostet etwa 0,2 ms, und ein Crawler mit 32 Clients erhält 29–38 % weniger Seiten pro Sekunde mit langen Ausreißern bei der Latenz (Ursache noch unbekannt).",
    method:
      "Zeit bis zur Anzeige des Inhalts: Chromium, bei jedem Aufruf mit leerem Browser-Cache, Median aus 5 Messungen; die Uhr stoppt, sobald der Titel des Datensatzes, das erste Ergebnis oder der erste Eintrag sichtbar ist. Turbo ist hier langsamer als in der Messung vom 6. Dezember (22–27 ms): Die Version vom 6. Dezember, heute im selben Browser gemessen, kommt auf 35–36 ms; der größte Teil des Unterschieds liegt also an der Testumgebung, der Rest an der schwereren Seite (das CSS des Erscheinungsbild-Themes steht in der Seite selbst). Durchsatz: ApacheBench mit gzip; Turbo 5.000 Anfragen, Mittelwert aus zwei Durchläufen, Angular 400 Anfragen; Turbo läuft unter gunicorn mit 4 Prozessen, sofern nicht 32 angegeben sind. „Wie ein Crawler“: jeder Datensatz einmal, in zufälliger Reihenfolge, mit leerem Cache und dem User-Agent von Googlebot. Last der Maschine (32 Threads) zu Beginn der Messungen: 1,2–7,6. Die Skripte, das SQL zum Vervielfältigen der Daten und die Rohergebnisse liegen im Repository, sodass jeder die Messung wiederholen kann.",
  },
  run: {
    title: "Inbetriebnahme",
    text: "Sie benötigen ein laufendes DSpace 10, dessen Datenbank, Solr und REST API von dort erreichbar sind, wo Turbo läuft.",
    code: `uv sync
make web-configure   # Einstellungen im Browser, schreibt .env
make rola            # PostgreSQL-Rolle nur mit Leserechten
make serwer          # gunicorn, 4 Prozesse`,
    docker:
      "Im dspace-iplweb-Stack kommt Turbo als zusätzlicher Docker-Compose-Dienst hinzu: Es teilt sich den PostgreSQL-Socket und verschärft pg_hba.conf. Die Hauptdomain geht an Turbo, panel.<Domain> an Angular.",
  },
  closing: {
    title: "Das ist nicht mein letztes Wort",
    text: [
      "DSpace Turbo Frontend ließe sich eines Tages in etwas noch Schnellerem neu schreiben. Es geht nicht um eine bestimmte Technologie.",
      "Es ist der Vorschlag, eine einzige Annahme zu korrigieren: Die öffentlichen Seiten eines Repositoriums werden besser auf dem Server vorbereitet als im Browser zusammengesetzt. Alles andere bleibt so, wie die DSpace-Autoren es entworfen haben, mit vollem Respekt für ihre Arbeit: dieselbe Datenbank, dasselbe Solr, dasselbe DSpace darunter.",
    ],
  },
}
