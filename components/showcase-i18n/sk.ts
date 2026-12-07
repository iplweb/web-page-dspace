import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "Repozitár budúcnosti",
  pause: "Pozastaviť prehrávanie",
  play: "Pokračovať v prehrávaní",
  ai: {
    label: "AI: vkladanie prác",
    title: "AI vloží prácu za vás",
    text: "Stačí dať asistentovi AI, napríklad Claude, súbor PDF a požiadať ho, aby ho vložil do repozitára. Asistent dokument sám prečíta, navrhne názov, autorov, abstrakt a kľúčové slová a prácu vloží ako prihlásený používateľ DSpace, s jeho oprávneniami a ničím viac. Každú zmenu najprv ukáže na schválenie.",
    cta: "Pripojiť k AI",
    prompt: "Vlož toto PDF do repozitára",
    file: "clanok.pdf",
    reply: "Dokument som prečítal. Navrhujem tento popis:",
    fields: ["Názov", "Autori", "Abstrakt", "Kľúčové slová"],
    approve: "Schváliť",
  },
  reports: {
    label: "AI: reporty a dáta",
    title: "AI zostaví akýkoľvek report",
    text: "Na jediný pokyn asistent prehľadá celý repozitár a zostaví prehľadový report. Doplní aj to, čo v záznamoch chýba. Každú zmenu v repozitári najprv ukáže na schválenie.",
    cta: "Pozrieť ukážkový report",
    points: [
      "prehľadové reporty: kolekcie, trendy v čase, kvalita metadát",
      "profil výskumníka na základe jeho prác",
      "abstrakty z plných textov",
      "dopĺňanie chýbajúcich prác a údajov",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Prehľadový report z repozitára DSpace pripravený pomocou AI",
  },
  design: {
    label: "Vzhľad",
    title: "Vzhľad repozitára bez programátora",
    text: "Návrhár vzhľadu: 16 hotových sád (univerzita, múzeum, časopis, digitálna knižnica a ďalšie), rozloženie stránky a farby nastaviteľné zvlášť, svetlý a tmavý režim, náhľad na počítači, tablete aj telefóne. Zverejnenie jedným kliknutím.",
    cta: "Pozrieť návrhár",
    shots: [
      { src: "designer-sets", caption: "Hotové sady a živý náhľad" },
      { src: "presets-collage", caption: "Úvodná stránka v každej zo 16 sád" },
      { src: "designer-colours", caption: "Farby: 16 paliet, vo svetlom aj tmavom režime" },
      { src: "designer-mobile", caption: "Náhľad na telefóne" },
      { src: "home-university-dark", caption: "Tmavý režim" },
    ],
  },
}
