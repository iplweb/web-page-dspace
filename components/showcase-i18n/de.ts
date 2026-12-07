import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "Das Repositorium der Zukunft",
  pause: "Wechsel anhalten",
  play: "Wechsel fortsetzen",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Ein bis zu 20× schnelleres Repositorium",
    text: "DSpace Turbo Frontend ist eine neue Oberfläche für den öffentlichen Teil von DSpace 10. Statt einer schweren Angular-Anwendung liefert es eine fertige Seite von wenigen KB: Inhalte erscheinen nach einigen Dutzend Millisekunden, und Suchmaschinen sehen sie sofort. Anmeldung, Einreichung und Administration bleiben in der Standardoberfläche.",
    cta: "Mehr über DSpace Turbo Frontend",
    badge: "experimentell",
    charts: [
      {
        title: "Zeit bis zur Anzeige des Inhalts: Datensatz und Person",
        unit: "ms",
        better: "lower",
        groups: [pair("Datensatzseite", MS.item), pair("Person mit 190 Publikationen", MS.person)],
        note: "Leerer Browser-Cache · Median aus 5 Messungen",
      },
      {
        title: "Zeit bis zur Anzeige des Inhalts: Suche und Browsen",
        unit: "ms",
        better: "lower",
        groups: [pair("Suche (11.300 Treffer)", MS.search), pair("Browsen nach Titel, Seite 50", MS.browse)],
        note: "Leerer Browser-Cache · Median aus 5 Messungen",
      },
      {
        title: "Anfragen pro Sekunde, die der Server bewältigt",
        unit: "Anfr./s",
        better: "higher",
        groups: [pair("Ohne Cache", RPS.plain), pair("Mit Cache", RPS.cached)],
        note: "Datensatzseite, 8 gleichzeitige Clients · der Angular-Cache bedient nur Suchmaschinen-Bots",
      },
      {
        title: "Anfragen, die der Browser stellt",
        unit: "",
        better: "lower",
        groups: [pair("Datensatzseite", REQ.item), pair("Suche", REQ.search)],
        note: "HTTP-Anfragen, die für die Anzeige einer Seite nötig sind",
      },
      {
        title: "Daten, die der Browser lädt",
        unit: "KB",
        better: "lower",
        groups: [pair("Datensatzseite", KB.item), pair("Suche", KB.search)],
        note: "Leerer Browser-Cache",
      },
    ],
    method: "DSpace 10.1, 48.700 Datensätze, gemeinsame Datenbank und Solr · Methodik und Rohdaten",
    closing: {
      title: "Das ist nicht mein letztes Wort",
      text: [
        "DSpace Turbo Frontend ließe sich eines Tages in etwas noch Schnellerem neu schreiben. Es geht nicht um eine bestimmte Technologie.",
        "Es ist der Vorschlag, eine einzige Annahme zu korrigieren: Die öffentlichen Seiten eines Repositoriums werden besser auf dem Server vorbereitet als im Browser zusammengesetzt. Alles andere bleibt so, wie die DSpace-Autoren es entworfen haben, mit vollem Respekt für ihre Arbeit: dieselbe Datenbank, dasselbe Solr, dasselbe DSpace darunter.",
      ],
    },
  },
  ai: {
    label: "KI: Arbeiten einreichen",
    title: "KI reicht die Arbeit für Sie ein",
    text: "Geben Sie einem KI-Assistenten wie Claude eine PDF-Datei und bitten Sie ihn, sie ins Repositorium zu stellen. Der Assistent liest das Dokument selbst, schlägt Titel, Autoren, Abstract und Schlagwörter vor und reicht die Arbeit als angemeldeter DSpace-Benutzer ein, mit dessen Berechtigungen und keinen weiteren. Jede Änderung wird zuerst zur Freigabe angezeigt.",
    cta: "Mit KI verbinden",
    prompt: "Stell dieses PDF ins Repositorium",
    file: "artikel.pdf",
    reply: "Ich habe das Dokument gelesen. Vorgeschlagene Beschreibung:",
    fields: ["Titel", "Autoren", "Abstract", "Schlagwörter"],
    approve: "Freigeben",
  },
  reports: {
    label: "KI: Berichte und Daten",
    title: "KI erstellt jeden gewünschten Bericht",
    text: "Mit einer einzigen Anweisung fragt der Assistent das gesamte Repositorium ab und stellt einen Querschnittsbericht zusammen. Er ergänzt auch, was in den Datensätzen fehlt. Jede Änderung am Repositorium wird zuerst zur Freigabe angezeigt.",
    cta: "Beispielbericht ansehen",
    points: [
      "Querschnittsberichte: Sammlungen, Entwicklungen im Zeitverlauf, Metadatenqualität",
      "ein Forschendenprofil auf Grundlage der eigenen Arbeiten",
      "Abstracts aus Volltexten",
      "Ergänzen fehlender Arbeiten und Daten",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Ein von KI erstellter Querschnittsbericht aus einem DSpace-Repositorium",
  },
  design: {
    label: "Erscheinungsbild",
    title: "Das Erscheinungsbild des Repositoriums, ohne Programmierer",
    text: "Designer für das Erscheinungsbild: 16 fertige Vorlagen (Hochschule, Museum, Zeitschrift, digitale Bibliothek und weitere), Seitenlayout und Farben getrennt wählbar, heller und dunkler Modus, Vorschau auf Desktop, Tablet und Smartphone. Veröffentlichung mit einem Klick.",
    cta: "Zum Designer",
    shots: [
      { src: "designer-sets", caption: "Fertige Vorlagen und Live-Vorschau" },
      { src: "presets-collage", caption: "Die Startseite in jeder der 16 Vorlagen" },
      { src: "designer-colours", caption: "Farben: 16 Paletten, im hellen und dunklen Modus" },
      { src: "designer-mobile", caption: "Vorschau auf dem Smartphone" },
      { src: "home-university-dark", caption: "Dunkler Modus" },
    ],
  },
}
