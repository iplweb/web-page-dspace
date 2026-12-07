import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "Das Repositorium der Zukunft",
  pause: "Wechsel anhalten",
  play: "Wechsel fortsetzen",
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
