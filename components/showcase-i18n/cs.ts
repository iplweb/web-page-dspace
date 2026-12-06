import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "Repozitář budoucnosti",
  pause: "Pozastavit přehrávání",
  play: "Pokračovat v přehrávání",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Repozitář až 44× rychlejší",
    text: "DSpace Turbo Frontend je nové rozhraní pro veřejnou část DSpace 10. Místo těžkopádné aplikace v Angularu posílá hotovou stránku o velikosti několika KB: obsah se objeví za desítky milisekund a vyhledávače ho vidí hned. Přihlášení, vkládání a správa zůstávají ve standardním rozhraní.",
    cta: "Více o DSpace Turbo Frontend",
    badge: "experimentální verze",
    charts: [
      {
        title: "Čas do zobrazení obsahu: záznam a osoba",
        unit: "ms",
        better: "lower",
        groups: [pair("Stránka záznamu", MS.item), pair("Osoba se 190 publikacemi", MS.person)],
        note: "Prohlížeč bez mezipaměti · medián z 5 měření",
      },
      {
        title: "Čas do zobrazení obsahu: vyhledávání a procházení",
        unit: "ms",
        better: "lower",
        groups: [pair("Vyhledávání (11 300 výsledků)", MS.search), pair("Procházení podle názvu, strana 50", MS.browse)],
        note: "Prohlížeč bez mezipaměti · medián z 5 měření",
      },
      {
        title: "Kolik požadavků za sekundu server zvládne",
        unit: "pož./s",
        better: "higher",
        groups: [pair("Bez mezipaměti", RPS.plain), pair("S mezipamětí", RPS.cached)],
        note: "Stránka záznamu, 8 souběžných klientů · mezipaměť Angularu slouží jen robotům vyhledávačů",
      },
      {
        title: "Kolik požadavků prohlížeč odešle",
        unit: "",
        better: "lower",
        groups: [pair("Stránka záznamu", REQ.item), pair("Vyhledávání", REQ.search)],
        note: "Počet požadavků HTTP potřebných k zobrazení jedné stránky",
      },
      {
        title: "Kolik dat prohlížeč stáhne",
        unit: "KB",
        better: "lower",
        groups: [pair("Stránka záznamu", KB.item), pair("Vyhledávání", KB.search)],
        note: "Prohlížeč bez mezipaměti",
      },
    ],
    method: "DSpace 10.1, 48 700 záznamů, společná databáze a Solr · metodika a surová data",
    closing: {
      title: "Tohle není moje poslední slovo",
      text: [
        "DSpace Turbo Frontend se dá jednou přepsat v něčem ještě rychlejším. Nejde o konkrétní technologii.",
        "Je to návrh na opravu jednoho předpokladu: veřejné stránky repozitáře je lepší připravit na serveru než skládat v prohlížeči. Vše ostatní zůstává tak, jak to navrhli autoři DSpace, s plným respektem k jejich práci: stejná databáze, stejný Solr, stejný DSpace pod tím.",
      ],
    },
  },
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
