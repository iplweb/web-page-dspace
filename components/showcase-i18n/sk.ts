import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "Repozitár budúcnosti",
  pause: "Pozastaviť prehrávanie",
  play: "Pokračovať v prehrávaní",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Repozitár až 44× rýchlejší",
    text: "DSpace Turbo Frontend je nové rozhranie pre verejnú časť DSpace 10. Namiesto ťažkopádnej aplikácie v Angulari posiela hotovú stránku s veľkosťou niekoľkých KB: obsah sa zobrazí za desiatky milisekúnd a vyhľadávače ho vidia hneď. Prihlásenie, vkladanie a správa zostávajú v štandardnom rozhraní.",
    cta: "Viac o DSpace Turbo Frontend",
    badge: "experimentálna verzia",
    charts: [
      {
        title: "Čas do zobrazenia obsahu: záznam a osoba",
        unit: "ms",
        better: "lower",
        groups: [pair("Stránka záznamu", MS.item), pair("Osoba so 190 publikáciami", MS.person)],
        note: "Prehliadač bez vyrovnávacej pamäte · medián z 5 meraní",
      },
      {
        title: "Čas do zobrazenia obsahu: vyhľadávanie a prehliadanie",
        unit: "ms",
        better: "lower",
        groups: [pair("Vyhľadávanie (11 300 výsledkov)", MS.search), pair("Prehliadanie podľa názvu, strana 50", MS.browse)],
        note: "Prehliadač bez vyrovnávacej pamäte · medián z 5 meraní",
      },
      {
        title: "Koľko požiadaviek za sekundu server zvládne",
        unit: "pož./s",
        better: "higher",
        groups: [pair("Bez vyrovnávacej pamäte", RPS.plain), pair("S vyrovnávacou pamäťou", RPS.cached)],
        note: "Stránka záznamu, 8 súbežných klientov · vyrovnávacia pamäť Angularu slúži len robotom vyhľadávačov",
      },
      {
        title: "Koľko požiadaviek prehliadač odošle",
        unit: "",
        better: "lower",
        groups: [pair("Stránka záznamu", REQ.item), pair("Vyhľadávanie", REQ.search)],
        note: "Počet požiadaviek HTTP potrebných na zobrazenie jednej stránky",
      },
      {
        title: "Koľko dát prehliadač stiahne",
        unit: "KB",
        better: "lower",
        groups: [pair("Stránka záznamu", KB.item), pair("Vyhľadávanie", KB.search)],
        note: "Prehliadač bez vyrovnávacej pamäte",
      },
    ],
    method: "DSpace 10.1, 48 700 záznamov, spoločná databáza a Solr · metodika a surové dáta",
    closing: {
      title: "Toto nie je moje posledné slovo",
      text: [
        "DSpace Turbo Frontend sa dá raz prepísať v niečom ešte rýchlejšom. Nejde o konkrétnu technológiu.",
        "Je to návrh na opravu jedného predpokladu: verejné stránky repozitára je lepšie pripraviť na serveri, než ich skladať v prehliadači. Všetko ostatné zostáva tak, ako to navrhli autori DSpace, s plným rešpektom k ich práci: tá istá databáza, ten istý Solr, ten istý DSpace pod tým.",
      ],
    },
  },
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
