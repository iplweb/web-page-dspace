import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: rychlé rozhraní DSpace 10",
  description:
    "Technický popis DSpace Turbo Frontend: veřejná část DSpace 10 vykreslovaná na serveru (Django, HTMX), jen pro čtení, mezipaměť a měření proti dspace-angular.",
}

export const content: Content = {
  label: "Technický popis",
  h1: "DSpace Turbo Frontend",
  lead: "Rychlé rozhraní pro veřejnou část DSpace 10, vykreslované celé na serveru. Čte přímo databázi PostgreSQL a Solr, které používá DSpace, a ukazuje to, co smí vidět anonymní čtenář: stránky záznamů a entit, vyhledávání, procházení, stahování souborů, handly a starší adresy URL. Vše ostatní zůstává ve standardním rozhraní Angular, kterému Turbo říká panel.",
  status:
    "Experimentální verze. Vyvinuto a otestováno na DSpace 10.1 s oficiálními ukázkovými daty; zatím nikde neběží v ostrém provozu.",
  github: "Kód na GitHubu",
  book: "Domluvit schůzku",
  close: "Zavřít",
  why: {
    title: "Proč vznikl",
    angular: {
      title: "dspace-angular",
      items: [
        "Při otevření stránky záznamu stáhne prohlížeč zhruba 1–1,6 MB v 55–90 požadavcích.",
        "Obsah se objeví asi po sekundě, až když se aplikace spustí.",
        "Stránky vyhledávání a procházení přicházejí ze serveru jako prázdná kostra (asi 1 KB). Vyhledávače nevidí žádné výsledky, dokud nespustí JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Jedna stránka HTML o velikosti několika KB na každé zobrazení.",
        "V prohlížeči se nespouští žádný framework; obsah je už v HTML.",
        "Vyhledávače a harvestery dostanou obsah hned a web funguje i bez JavaScriptu.",
      ],
    },
  },
  arch: {
    title: "Architektura",
    lead: "Turbo stojí před stejným DSpace jako Angular a používá stejná data. V DSpace není nutné nic měnit ani kopírovat.",
    browser: "Čtenář",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · veřejné stránky",
    panel: "Panel (dspace-angular)",
    panelNote: "přihlášení, vkládání, správa",
    stores: [
      { name: "PostgreSQL", note: "role jen pro čtení" },
      { name: "Solr", note: "vyhledávací jádro, stejná konfigurace discovery" },
      { name: "REST API", note: "soubory, statistiky zobrazení, Signposting" },
    ],
  },
  sections: [
    {
      title: "Technologie",
      items: [
        "Python 3.14, Django 5.2, gunicorn a psycopg 3.",
        "HTMX (asi 14 KB po kompresi gzip) je jediný skript: změna fasety nebo stránky výsledků vymění jen výsledky a stejná adresa URL bez HTMX vrátí celou stránku.",
        "Jeden vlastní stylopis, bez Bootstrapu. Žádný bundler a žádný Node za běhu.",
        "Asi 3 700 řádků Pythonu. O tom, co smí anonymní čtenář vidět, rozhoduje jediný modul (widocznosc.py), takže ho lze celý zkontrolovat.",
      ],
    },
    {
      title: "Přístup k datům",
      items: [
        "Turbo se k PostgreSQL připojuje jako role jen pro čtení a i samotná relace je vynuceně jen pro čtení. V sestavě Docker se připojuje výhradně přes unixový socket.",
        "Nemá žádné migrace ORM a do databáze DSpace nikdy nezapisuje.",
        "Vyhledávání a procházení se dotazují vyhledávacího jádra Solru se stejnou konfigurací discovery jako DSpace.",
        "REST API DSpace slouží jen ke stahování souborů, statistikám zobrazení a hlavičkám Signposting, nikdy k vykreslení stránky.",
      ],
    },
    {
      title: "Mezipaměť, která ví, kdy je zastaralá",
      text: "Turbo nemá přihlášené uživatele, takže každá stránka je pro všechny čtenáře stejná (liší se jen jazyk). To je ideální případ pro ukládání celé odpovědi HTTP do mezipaměti. Vestavěná mezipaměť Djanga vyprší jen podle času, proto Turbo sestavuje klíče, které zastarají samy:",
      items: [
        "Stránka záznamu: cesta, jazyk, datum poslední změny záznamu a dnešní datum (embargo končí o půlnoci). Ověření je jeden dotaz podle primárního klíče, asi 0,1 ms.",
        "Vyhledávání, procházení, úvodní stránka: cesta, celý řetězec dotazu, jazyk a „generace“, tedy datum nejnovější změny v celém repozitáři, přepočítávané na pozadí každých 30–60 s. Jakákoli změna v repozitáři obnoví seznamy do minuty, bez jakýchkoli háčků v DSpace.",
        "Redis sdílený všemi procesy gunicorn. Fragmenty HTMX se ukládají zvlášť (Vary: HX-Request).",
        "ETag a Last-Modified, takže návrat na stránku je odpověď 304 bez těla.",
        "Zobrazení stránek se hlásí do statistik DSpace, i když stránka pochází z mezipaměti.",
      ],
    },
    {
      title: "Kompatibilita se standardním DSpace",
      items: [
        "Stejné veřejné adresy URL jako dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download a starší odkazy /bitstream/handle/…. Z 59 adres URL převzatých z tras Angularu jich 56 skončí stejně; 3 se liší záměrně, například Turbo vrací skutečnou chybu 404 tam, kde Angular vrací 200 s chybovou hláškou.",
        "Testy porovnávají Turbo s REST API DSpace: metadata každého veřejného záznamu, jeho soubory, komunity a kolekce; výsledky vyhledávání, jejich pořadí a fasety; indexy procházení; viditelnost záznamů pod embargem, s omezeným přístupem, stažených a nevyhledatelných.",
        "Zobrazení stránek se dostávají do statistik DSpace stejně jako z Angularu, se skutečnou IP adresou čtenáře, takže DSpace dál odfiltrovává roboty.",
        "Metaznačky pro Google Scholar mapované stejně jako v Angularu a hlavičky Signposting.",
        "Volitelný server handle, jehož odpovědi se bajt po bajtu shodují s odpověďmi serveru CNRI.",
        "Vzhled podle stejných nastavení jako v Angularu: 16 předvoleb, tmavý režim, vlastní hostovaná písma, rozvržení záhlaví, úvodní stránky a stránky záznamu. Vlastní CSS psané pro značkování Angularu se nepoužije.",
        "Angličtina a polština, volené stejně jako v dspace-angular; popisky faset a řazení odpovídají formulacím Angularu.",
      ],
    },
    {
      title: "Co zůstává v Angularu",
      text: "Vše, co mění data: přihlášení, vkládání a úpravy záznamů, workflow a správa, žádost o kopii a formulář zpětné vazby. Na tyto adresy URL Turbo odpovídá přesměrováním na stejnou cestu v panelu (panel.<doména>). Redaktoři dál pracují v Angularu jako dosud; čtenáři si všimnou jen toho, že se veřejné stránky načítají rychleji. Takto je to rozdělené dnes a může se to změnit.",
    },
  ],
  bench: {
    title: "Měření",
    lead: "Ukázková data DSpace 10.1 znásobená ×100: 48 700 záznamů, 712 000 hodnot metadat, 74 100 vztahů. Obě rozhraní nad stejným backendem, Solrem a PostgreSQL 17, na jednom stroji. Měřeno 7. prosince 2026.",
    head: ["Stránka", "Turbo", "Angular", "Turbo: požadavky / KB", "Angular: požadavky / KB"],
    rows: [
      ["Úvodní stránka", 43, 396, "13 / 74", "56 / 1 348"],
      ["Stránka záznamu", 47, 399, "4 / 73", "58 / 1 169"],
      ["Osoba se 190 publikacemi", 43, 476, "2 / 68", "86 / 1 349"],
      ["Vyhledávání „dengue“ (11 300 výsledků)", 52, 1042, "2 / 70", "85 / 1 392"],
      ["Vyhledávání, strana 40", 52, 924, "8 / 73", "86 / 1 214"],
      ["Vyhledávání s fasetou tématu", 56, 955, "22 / 76", "84 / 1 408"],
      ["Procházení podle názvu, strana 50", 47, 914, "2 / 67", "55 / 1 124"],
    ],
    tpTitle: "Propustnost serveru, stránka záznamu (8 souběžných klientů, pokud není uvedeno jinak)",
    tpHead: ["", "pož./s", "medián"],
    tpRows: [
      ["Turbo s mezipamětí stránek (v každém procesu zvlášť)", "8 450", "1 ms"],
      ["Turbo s mezipamětí stránek v memcached (společnou pro procesy)", "6 074", "1 ms"],
      ["Turbo + jádro v Rustu, mezipaměť stránek v memcached", "39 760", "< 1 ms"],
      ["Turbo + jádro v Rustu, memcached, 32 klientů", "40 068", "1 ms"],
      ["Turbo s mezipamětí stránek, 32 procesů a 32 klientů", "17 300", "2 ms"],
      ["Turbo bez mezipaměti", "1 209", "7 ms"],
      ["Turbo bez mezipaměti, 32 procesů a 32 klientů", "4 328", "7 ms"],
      ["Angular SSR, běžný čtenář (ve výchozím stavu bez mezipaměti)", "7", "1 052 ms"],
      ["Angular SSR, Googlebot (mezipaměť pro roboty)", "769", "10 ms"],
      ["Jako robot: Turbo, každý ze 48 700 záznamů jednou, prázdná mezipaměť", "721", "11 ms"],
      ["Jako robot: Turbo + jádro v Rustu, každý ze 48 700 záznamů jednou, prázdná mezipaměť", "794", "10 ms"],
      ["Jako robot: Turbo, 32 procesů a 32 klientů", "1 159", "27 ms"],
      ["Jako robot: Turbo + jádro v Rustu, 32 procesů a 32 klientů (95. percentil: 153 ms)", "861", "11 ms"],
      ["Jako robot: Angular SSR, 2 000 náhodných záznamů, každý jednou (Googlebot)", "4,5", "1 807 ms"],
    ],
    tpNote: "Angular vykresluje stránky vyhledávání a procházení jen v prohlížeči (server pošle prázdnou kostru o velikosti 1 KB), proto v tabulce propustnosti nejsou. Jádro v Rustu je volitelné a stojí před Pythonem: stránky záznamů z mezipaměti (Redis nebo memcached) obsluhuje samo, vše ostatní a každý výpadek mezipaměti předává Turbu. Má to svou cenu: stránky, které neobsluhuje samo (úvodní stránka, vyhledávání), jsou přes něj o 6–26 % pomalejší, výpadek mezipaměti stojí asi 0,2 ms a robot s 32 klienty dostane o 29–38 % méně stránek za sekundu s dlouhým chvostem latence (příčina zatím neznámá).",
    method:
      "Čas do zobrazení obsahu: Chromium s prázdnou mezipamětí prohlížeče při každém načtení, medián z 5 měření; měření končí, jakmile je vidět název záznamu, první výsledek nebo první položka. Turbo je tu pomalejší než při měření 6. prosince (22–27 ms): verze ze 6. prosince změřená dnes ve stejném prohlížeči dává 35–36 ms, takže většinu rozdílu tvoří testovací prostředí a zbytek těžší stránka (CSS vizuálního motivu je přímo ve stránce). Propustnost: ApacheBench s kompresí gzip; Turbo 5 000 požadavků, průměr ze dvou běhů, Angular 400 požadavků; Turbo běží pod gunicornem se 4 procesy, pokud není uvedeno 32. „Jako robot“: každý záznam jednou, v náhodném pořadí, s prázdnou mezipamětí a User-Agentem Googlebota. Zatížení stroje (32 vláken) na začátku měření: 1,2–7,6. Skripty, SQL, které data zvětšuje, i surové výsledky jsou v repozitáři, takže měření může zopakovat kdokoli.",
  },
  run: {
    title: "Spuštění",
    text: "Potřebujete běžící DSpace 10, jehož databáze, Solr a REST API jsou dostupné z místa, kde běží Turbo.",
    code: `uv sync
make web-configure   # nastavení v prohlížeči, zapíše .env
make rola            # role PostgreSQL jen pro čtení
make serwer          # gunicorn, 4 procesy`,
    docker:
      "V sestavě dspace-iplweb se Turbo přidává jako další služba Docker Compose: sdílí socket PostgreSQL a zpřísňuje pg_hba.conf. Hlavní doména vede na Turbo a panel.<doména> na Angular.",
  },
  closing: {
    title: "Tohle není moje poslední slovo",
    text: [
      "DSpace Turbo Frontend se dá jednou přepsat v něčem ještě rychlejším. Nejde o konkrétní technologii.",
      "Je to návrh na opravu jednoho předpokladu: veřejné stránky repozitáře je lepší připravit na serveru než skládat v prohlížeči. Vše ostatní zůstává tak, jak to navrhli autoři DSpace, s plným respektem k jejich práci: stejná databáze, stejný Solr, stejný DSpace pod tím.",
    ],
  },
}
