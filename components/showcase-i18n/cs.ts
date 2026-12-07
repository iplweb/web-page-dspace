import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "Repozitář budoucnosti",
  pause: "Pozastavit přehrávání",
  play: "Pokračovat v přehrávání",
  ai: {
    label: "AI: vkládání prací",
    title: "AI vloží práci za vás",
    text: "Stačí dát asistentovi AI, například Claude, soubor PDF a požádat ho, aby jej vložil do repozitáře. Asistent dokument sám přečte, navrhne název, autory, abstrakt a klíčová slova a práci vloží jako přihlášený uživatel DSpace, s jeho oprávněními a ničím víc. Každou změnu nejprve ukáže ke schválení.",
    cta: "Připojit k AI",
    prompt: "Vlož toto PDF do repozitáře",
    file: "clanek.pdf",
    reply: "Dokument jsem přečetl. Navrhuji tento popis:",
    fields: ["Název", "Autoři", "Abstrakt", "Klíčová slova"],
    approve: "Schválit",
  },
  reports: {
    label: "AI: reporty a data",
    title: "AI sestaví jakýkoli report",
    text: "Na jediný pokyn asistent prohledá celý repozitář a sestaví přehledový report. Doplní také to, co v záznamech chybí. Každou změnu v repozitáři nejprve ukáže ke schválení.",
    cta: "Zobrazit ukázkový report",
    points: [
      "přehledové reporty: kolekce, trendy v čase, kvalita metadat",
      "profil vědce na základě jeho prací",
      "abstrakty z plných textů",
      "doplňování chybějících prací a údajů",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Přehledový report z repozitáře DSpace připravený pomocí AI",
  },
  design: {
    label: "Vzhled",
    title: "Vzhled repozitáře bez programátora",
    text: "Návrhář vzhledu: 16 hotových sad (univerzita, muzeum, časopis, digitální knihovna a další), rozvržení stránky a barvy nastavitelné zvlášť, světlý a tmavý režim, náhled na počítači, tabletu i telefonu. Zveřejnění jedním kliknutím.",
    cta: "Prohlédnout návrhář",
    shots: [
      { src: "designer-sets", caption: "Hotové sady a živý náhled" },
      { src: "presets-collage", caption: "Úvodní stránka v každé ze 16 sad" },
      { src: "designer-colours", caption: "Barvy: 16 palet, ve světlém i tmavém režimu" },
      { src: "designer-mobile", caption: "Náhled na telefonu" },
      { src: "home-university-dark", caption: "Tmavý režim" },
    ],
  },
}
