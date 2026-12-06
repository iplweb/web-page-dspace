import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: rýchle rozhranie DSpace 10",
  description:
    "Technický popis DSpace Turbo Frontend: verejná časť DSpace 10 vykresľovaná na serveri (Django, HTMX), iba na čítanie, cache a merania voči dspace-angular.",
}

export const content: Content = {
  label: "Technický popis",
  h1: "DSpace Turbo Frontend",
  lead: "Rýchle rozhranie pre verejnú časť DSpace 10, vykresľované celé na serveri. Číta priamo databázu PostgreSQL a Solr, ktoré používa DSpace, a ukazuje to, čo smie vidieť anonymný čitateľ: stránky záznamov a entít, vyhľadávanie, prehliadanie, sťahovanie súborov, handly a staršie adresy URL. Všetko ostatné zostáva v štandardnom rozhraní Angular, ktoré Turbo nazýva panel.",
  status:
    "Experimentálna verzia. Vyvinuté a otestované na DSpace 10.1 s oficiálnymi ukážkovými dátami; zatiaľ nikde nebeží v ostrej prevádzke.",
  github: "Kód na GitHube",
  book: "Dohodnúť stretnutie",
  close: "Zavrieť",
  why: {
    title: "Prečo vznikol",
    angular: {
      title: "dspace-angular",
      items: [
        "Pri otvorení stránky záznamu stiahne prehliadač približne 1–1,6 MB v 55–90 požiadavkách.",
        "Obsah sa zobrazí asi po sekunde, až keď sa aplikácia spustí.",
        "Stránky vyhľadávania a prehliadania prichádzajú zo servera ako prázdna kostra (asi 1 KB). Vyhľadávače nevidia žiadne výsledky, kým nespustia JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Jedna stránka HTML s veľkosťou niekoľkých KB na každé zobrazenie.",
        "V prehliadači sa nespúšťa žiadny framework; obsah je už v HTML.",
        "Vyhľadávače a harvestery dostanú obsah hneď a web funguje aj bez JavaScriptu.",
      ],
    },
  },
  arch: {
    title: "Architektúra",
    lead: "Turbo stojí pred tým istým DSpace ako Angular a používa tie isté dáta. V DSpace netreba nič meniť ani kopírovať.",
    browser: "Čitateľ",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · verejné stránky",
    panel: "Panel (dspace-angular)",
    panelNote: "prihlásenie, vkladanie, správa",
    stores: [
      { name: "PostgreSQL", note: "rola iba na čítanie" },
      { name: "Solr", note: "vyhľadávacie jadro, rovnaká konfigurácia discovery" },
      { name: "REST API", note: "súbory, štatistiky zobrazení, Signposting" },
    ],
  },
  sections: [
    {
      title: "Technológie",
      items: [
        "Python 3.14, Django 5.2, gunicorn a psycopg 3.",
        "HTMX (asi 14 KB po kompresii gzip) je jediný skript: zmena fasety alebo stránky výsledkov vymení iba výsledky a tá istá adresa URL bez HTMX vráti celú stránku.",
        "Jeden vlastný štýl, bez Bootstrapu. Žiadny bundler a žiadny Node počas behu.",
        "Asi 3 700 riadkov Pythonu. O tom, čo smie anonymný čitateľ vidieť, rozhoduje jediný modul (widocznosc.py), takže sa dá skontrolovať celý.",
      ],
    },
    {
      title: "Prístup k dátam",
      items: [
        "Turbo sa k PostgreSQL pripája ako rola iba na čítanie a aj samotná relácia je vynútene iba na čítanie. V zostave Docker sa pripája výhradne cez unixový socket.",
        "Nemá žiadne migrácie ORM a do databázy DSpace nikdy nezapisuje.",
        "Vyhľadávanie a prehliadanie sa dopytujú na vyhľadávacie jadro Solru s rovnakou konfiguráciou discovery ako DSpace.",
        "REST API DSpace slúži iba na sťahovanie súborov, štatistiky zobrazení a hlavičky Signposting, nikdy na vykreslenie stránky.",
      ],
    },
    {
      title: "Cache, ktorá vie, kedy je zastaraná",
      text: "Turbo nemá prihlásených používateľov, takže každá stránka je pre všetkých čitateľov rovnaká (líši sa iba jazyk). To je ideálny prípad na ukladanie celej odpovede HTTP do vyrovnávacej pamäte. Vstavaná cache Djanga vyprší iba podľa času, preto Turbo zostavuje kľúče, ktoré zastarajú samy:",
      items: [
        "Stránka záznamu: cesta, jazyk, dátum poslednej zmeny záznamu a dnešný dátum (embargo končí o polnoci). Overenie je jeden dopyt podľa primárneho kľúča, asi 0,1 ms.",
        "Vyhľadávanie, prehliadanie, úvodná stránka: cesta, celý reťazec dopytu, jazyk a „generácia“, teda dátum najnovšej zmeny v celom repozitári, prepočítavaný na pozadí každých 30–60 s. Akákoľvek zmena v repozitári obnoví zoznamy do minúty, bez akýchkoľvek háčikov v DSpace.",
        "Redis zdieľaný všetkými procesmi gunicorn. Fragmenty HTMX sa ukladajú zvlášť (Vary: HX-Request).",
        "ETag a Last-Modified, takže návrat na stránku je odpoveď 304 bez tela.",
        "Zobrazenia stránok sa hlásia do štatistík DSpace, aj keď stránka pochádza z cache.",
      ],
    },
    {
      title: "Kompatibilita so štandardným DSpace",
      items: [
        "Rovnaké verejné adresy URL ako dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download a staršie odkazy /bitstream/handle/…. Z 59 adries URL prevzatých z trás Angularu ich 56 skončí rovnako; 3 sa líšia zámerne, napríklad Turbo vracia skutočnú chybu 404 tam, kde Angular vracia 200 s chybovým hlásením.",
        "Testy porovnávajú Turbo s REST API DSpace: metadáta každého verejného záznamu, jeho súbory, komunity a kolekcie; výsledky vyhľadávania, ich poradie a fasety; indexy prehliadania; viditeľnosť záznamov pod embargom, s obmedzeným prístupom, stiahnutých a nevyhľadateľných.",
        "Zobrazenia stránok sa dostávajú do štatistík DSpace rovnako ako z Angularu, so skutočnou IP adresou čitateľa, takže DSpace naďalej odfiltrováva roboty.",
        "Metaznačky pre Google Scholar mapované rovnako ako v Angulari a hlavičky Signposting.",
        "Voliteľný server handle, ktorého odpovede sa bajt po bajte zhodujú s odpoveďami servera CNRI.",
        "Vzhľad podľa tých istých nastavení ako v Angulari: 16 predvolieb, tmavý režim, vlastné hostované písma, rozloženie hlavičky, úvodnej stránky a stránky záznamu. Vlastné CSS písané pre značkovanie Angularu sa nepoužije.",
        "Angličtina a poľština, volené rovnako ako v dspace-angular; popisy faziet a radenia zodpovedajú formuláciám Angularu.",
      ],
    },
    {
      title: "Čo zostáva v Angulari",
      text: "Všetko, čo mení dáta: prihlásenie, vkladanie a úpravy záznamov, workflow a správa, žiadosť o kópiu a formulár spätnej väzby. Na tieto adresy URL Turbo odpovedá presmerovaním na tú istú cestu v paneli (panel.<doména>). Redaktori ďalej pracujú v Angulari ako doteraz; čitatelia si všimnú iba to, že sa verejné stránky načítavajú rýchlejšie. Takto je to rozdelené dnes a môže sa to zmeniť.",
    },
  ],
  bench: {
    title: "Merania",
    lead: "Ukážkové dáta DSpace 10.1 znásobené ×100: 48 700 záznamov, 712 000 hodnôt metadát, 74 100 vzťahov. Obe rozhrania nad tým istým backendom, Solrom a PostgreSQL 17, na jednom stroji.",
    head: ["Stránka", "Turbo", "Angular", "Turbo: požiadavky / KB", "Angular: požiadavky / KB"],
    rows: [
      ["Úvodná stránka", 27, 443, "42 / 94", "56 / 1 426"],
      ["Stránka záznamu", 23, 436, "4 / 62", "57 / 1 278"],
      ["Osoba so 190 publikáciami", 24, 392, "2 / 57", "86 / 1 204"],
      ["Vyhľadávanie „dengue“ (11 300 výsledkov)", 26, 1144, "2 / 56", "85 / 1 227"],
      ["Vyhľadávanie, strana 40", 24, 992, "8 / 59", "86 / 1 420"],
      ["Vyhľadávanie s fazetou témy", 27, 1001, "22 / 64", "84 / 1 359"],
      ["Prehliadanie podľa názvu, strana 50", 22, 938, "2 / 56", "55 / 1 167"],
    ],
    tpTitle: "Priepustnosť servera, stránka záznamu (8 súbežných klientov)",
    tpHead: ["", "pož./s", "medián"],
    tpRows: [
      ["Turbo s cache stránok", "2 444", "3 ms"],
      ["Turbo bez cache", "294", "27 ms"],
      ["Angular SSR, bežný čitateľ (predvolene bez cache)", "7", "1 217 ms"],
      ["Angular SSR, Googlebot (cache pre roboty)", "739", "10 ms"],
    ],
    tpNote: "Angular vykresľuje stránky vyhľadávania a prehliadania iba v prehliadači (server pošle prázdnu kostru s veľkosťou 1 KB), preto v tabuľke priepustnosti nie sú.",
    method:
      "Čas do zobrazenia obsahu: Chromium s prázdnou vyrovnávacou pamäťou prehliadača pri každom načítaní, medián z 5 meraní; meranie končí, keď je viditeľný názov záznamu, prvý výsledok alebo prvá položka. Priepustnosť: ApacheBench s gzip. Skripty, SQL, ktoré dáta zväčšuje, aj surové výsledky sú v repozitári, takže meranie môže zopakovať ktokoľvek.",
  },
  run: {
    title: "Spustenie",
    text: "Potrebujete bežiaci DSpace 10, ktorého databáza, Solr a REST API sú dostupné z miesta, kde beží Turbo.",
    code: `uv sync
make web-configure   # nastavenia v prehliadači, zapíše .env
make rola            # rola PostgreSQL iba na čítanie
make serwer          # gunicorn, 4 procesy`,
    docker:
      "V zostave dspace-iplweb sa Turbo pridáva ako ďalšia služba Docker Compose: zdieľa socket PostgreSQL a sprísňuje pg_hba.conf. Hlavná doména vedie na Turbo a panel.<doména> na Angular.",
  },
  closing: {
    title: "Toto nie je moje posledné slovo",
    text: [
      "DSpace Turbo Frontend sa dá raz prepísať v niečom ešte rýchlejšom. Nejde o konkrétnu technológiu.",
      "Je to návrh na opravu jedného predpokladu: verejné stránky repozitára je lepšie pripraviť na serveri, než ich skladať v prehliadači. Všetko ostatné zostáva tak, ako to navrhli autori DSpace, s plným rešpektom k ich práci: tá istá databáza, ten istý Solr, ten istý DSpace pod tým.",
    ],
    rewriteTitle: "V čom by sa dal prepísať",
    rewrite: [
      {
        title: "Go",
        text: "Šablóny skompilované do programu (html/template alebo templ), ovládač pgx, jeden spustiteľný súbor. Veľa vlákien bez obmedzení interpretera Pythonu, takže ten istý server obslúži naraz niekoľkonásobne viac čitateľov. Najjednoduchší krok, ak je cieľom priepustnosť.",
      },
      {
        title: "Rust",
        text: "axum, šablóny kontrolované pri kompilácii (askama) a sqlx. Najnižšia latencia a spotreba pamäte, za cenu pomalšieho vývoja a menšieho počtu ľudí, ktorí vedia kód udržiavať.",
      },
      {
        title: "Python s Jinja2",
        text: "Bez zmeny jazyka: šablóny Jinja2 namiesto šablón Djanga. Vykresľovanie je citeľne rýchlejšie a zvyšok kódu zostáva. Najlacnejší z týchto krokov.",
      },
    ],
    rewriteNote:
      "Aby som bol férový: bez cache sa dnes stránka záznamu zostaví približne za 11 ms. Asi 4 ms z toho tvorí 8 dopytov do databázy, asi 10 ms pri 8 súbežných požiadavkách zaberie načítanie hlavičiek Signposting z REST API a zvyšok pripadá na šablónu. Nový jazyk by skrátil hlavne túto poslednú časť. Čitateľ by to spoznal len málo, pretože väčšinu času, ktorý vníma, zaberá sieť a prehliadač. Prínosom by bola priepustnosť: menej hardvéru pre rovnakú prevádzku.",
    fasterTitle: "Čo ďalšie by web zrýchlilo",
    fasterLead: "Ak nechám bokom cache, ktorú Turbo už má, vidím tieto smery:",
    faster: [
      {
        title: "Server",
        items: [
          "Hlavičky Signposting zostavované z databázy namiesto z REST API: dnes najväčšia samostatná položka nákladov stránky záznamu.",
          "Dopyty do PostgreSQL a Solru odosielané súbežne tam, kde stránka potrebuje oboje.",
          "Streamovanie HTML: začiatok stránky s odkazmi na štýly a písma ide do prehliadača hneď, ešte predtým, než dopyty dobehnú.",
        ],
      },
      {
        title: "Sieť",
        items: [
          "HTTP/3, ktorý si lepšie poradí so slabými mobilnými sieťami.",
          "103 Early Hints: prehliadač začne sťahovať štýly a písma skôr, než server odpovie.",
          "Kompresia Brotli alebo zstd namiesto gzip: menej bajtov na každej stránke.",
        ],
      },
      {
        title: "Prehliadač",
        items: [
          "Speculation Rules: prehliadač pripraví ďalšiu stránku, len čo čitateľ prejde myšou nad odkaz. Stránka sa po kliknutí zobrazí prakticky okamžite. Najväčší prínos, ktorý čitateľ naozaj pocíti.",
          "Najdôležitejšie štýly vložené priamo do stránky, písma orezané na použité znaky.",
          "Obrázky vo formáte AVIF, menšie ako súčasný WebP.",
        ],
      },
    ],
    startTitle: "Čím by som začal",
    start: [
      "Speculation Rules: pár riadkov a najviac badateľný rozdiel.",
      "Signposting z databázy: najväčší náklad na strane servera.",
      "Early Hints a Brotli: zmena konfigurácie webového servera, bez zásahu do kódu.",
      "Prepis do Go alebo Rustu až vtedy, keď sa priepustnosť stane skutočným problémom.",
    ],
  },
}
