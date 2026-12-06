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
    lead: "Ukázková data DSpace 10.1 znásobená ×100: 48 700 záznamů, 712 000 hodnot metadat, 74 100 vztahů. Obě rozhraní nad stejným backendem, Solrem a PostgreSQL 17, na jednom stroji.",
    head: ["Stránka", "Turbo", "Angular", "Turbo: požadavky / KB", "Angular: požadavky / KB"],
    rows: [
      ["Úvodní stránka", 27, 443, "42 / 94", "56 / 1 426"],
      ["Stránka záznamu", 23, 436, "4 / 62", "57 / 1 278"],
      ["Osoba se 190 publikacemi", 24, 392, "2 / 57", "86 / 1 204"],
      ["Vyhledávání „dengue“ (11 300 výsledků)", 26, 1144, "2 / 56", "85 / 1 227"],
      ["Vyhledávání, strana 40", 24, 992, "8 / 59", "86 / 1 420"],
      ["Vyhledávání s fasetou tématu", 27, 1001, "22 / 64", "84 / 1 359"],
      ["Procházení podle názvu, strana 50", 22, 938, "2 / 56", "55 / 1 167"],
    ],
    tpTitle: "Propustnost serveru, stránka záznamu (8 souběžných klientů)",
    tpHead: ["", "pož./s", "medián"],
    tpRows: [
      ["Turbo s mezipamětí stránek", "2 444", "3 ms"],
      ["Turbo bez mezipaměti", "294", "27 ms"],
      ["Angular SSR, běžný čtenář (ve výchozím stavu bez mezipaměti)", "7", "1 217 ms"],
      ["Angular SSR, Googlebot (mezipaměť pro roboty)", "739", "10 ms"],
    ],
    tpNote: "Angular vykresluje stránky vyhledávání a procházení jen v prohlížeči (server pošle prázdnou kostru o velikosti 1 KB), proto v tabulce propustnosti nejsou.",
    method:
      "Čas do zobrazení obsahu: Chromium s prázdnou mezipamětí prohlížeče při každém načtení, medián z 5 měření; měření končí, jakmile je vidět název záznamu, první výsledek nebo první položka. Propustnost: ApacheBench s gzip. Skripty, SQL, které data zvětšuje, i surové výsledky jsou v repozitáři, takže měření může zopakovat kdokoli.",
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
    rewriteTitle: "V čem by se dal přepsat",
    rewrite: [
      {
        title: "Go",
        text: "Šablony zkompilované do programu (html/template nebo templ), ovladač pgx, jeden spustitelný soubor. Mnoho vláken bez omezení interpretu Pythonu, takže stejný server obslouží současně několikrát více čtenářů. Nejjednodušší krok, pokud je cílem propustnost.",
      },
      {
        title: "Rust",
        text: "axum, šablony kontrolované při kompilaci (askama) a sqlx. Nejnižší latence a spotřeba paměti, za cenu pomalejšího vývoje a menšího počtu lidí, kteří umějí kód udržovat.",
      },
      {
        title: "Python s Jinja2",
        text: "Bez změny jazyka: šablony Jinja2 místo šablon Djanga. Vykreslování je znatelně rychlejší a zbytek kódu zůstává. Nejlevnější z těchto kroků.",
      },
    ],
    rewriteNote:
      "Abych byl férový: bez mezipaměti se dnes stránka záznamu sestaví zhruba za 11 ms. Asi 4 ms z toho tvoří 8 dotazů do databáze, asi 10 ms při 8 souběžných požadavcích zabere načtení hlaviček Signposting z REST API a zbytek připadá na šablonu. Nový jazyk by zkrátil hlavně tuto poslední část. Čtenář by toho poznal málo, protože většinu času, který vnímá, zabírá síť a prohlížeč. Přínosem by byla propustnost: méně hardwaru pro stejný provoz.",
    fasterTitle: "Co dalšího by web zrychlilo",
    fasterLead: "Pomineme-li mezipaměť, kterou Turbo už má, vidím tyto směry:",
    faster: [
      {
        title: "Server",
        items: [
          "Hlavičky Signposting sestavované z databáze místo z REST API: dnes největší jednotlivá položka nákladů stránky záznamu.",
          "Dotazy do PostgreSQL a Solru odesílané souběžně tam, kde stránka potřebuje obojí.",
          "Streamování HTML: začátek stránky s odkazy na styly a písma jde do prohlížeče hned, ještě než dotazy doběhnou.",
        ],
      },
      {
        title: "Síť",
        items: [
          "HTTP/3, který si lépe poradí se slabými mobilními sítěmi.",
          "103 Early Hints: prohlížeč začne stahovat styly a písma dřív, než server odpoví.",
          "Komprese Brotli nebo zstd místo gzip: méně bajtů na každé stránce.",
        ],
      },
      {
        title: "Prohlížeč",
        items: [
          "Speculation Rules: prohlížeč připraví další stránku, jakmile čtenář najede myší na odkaz. Stránka se po kliknutí objeví prakticky okamžitě. Největší přínos, který čtenář opravdu pocítí.",
          "Nejdůležitější styly vložené přímo do stránky, písma oříznutá na použité znaky.",
          "Obrázky ve formátu AVIF, menší než současný WebP.",
        ],
      },
    ],
    startTitle: "Čím bych začal",
    start: [
      "Speculation Rules: pár řádků a nejvíce znatelný rozdíl.",
      "Signposting z databáze: největší náklad na straně serveru.",
      "Early Hints a Brotli: změna konfigurace webového serveru, bez zásahu do kódu.",
      "Přepis do Go nebo Rustu až ve chvíli, kdy se propustnost stane skutečným problémem.",
    ],
  },
}
