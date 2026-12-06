import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: ātra DSpace 10 saskarne",
  description:
    "DSpace Turbo Frontend tehniskais apraksts: DSpace 10 publiskā daļa serverī (Django, HTMX), tikai lasīšana, kešatmiņa, saderība un mērījumi pret dspace-angular.",
}

export const content: Content = {
  label: "Tehniskais apraksts",
  h1: "DSpace Turbo Frontend",
  lead: "Ātra saskarne DSpace 10 publiskajai daļai, kas pilnībā tiek renderēta serverī. Tā tieši lasa DSpace PostgreSQL datubāzi un Solr un parāda to, ko drīkst redzēt anonīms lasītājs: ierakstu un entītiju lapas, meklēšanu, pārlūkošanu, failu lejupielādi, handle un vecos URL. Viss pārējais paliek standarta Angular saskarnē, ko Turbo sauc par paneli.",
  status:
    "Eksperimentāla versija. Izstrādāta un pārbaudīta ar DSpace 10.1 un oficiālajiem demonstrācijas datiem; ražošanā tā vēl nekur nedarbojas.",
  github: "Kods GitHub",
  book: "Norunāt tikšanos",
  close: "Aizvērt",
  why: {
    title: "Kāpēc tā ir vajadzīga",
    angular: {
      title: "dspace-angular",
      items: [
        "Atverot ieraksta lapu, pārlūks lejupielādē aptuveni 1–1,6 MB ar 55–90 pieprasījumiem.",
        "Saturs parādās apmēram pēc sekundes, kad lietotne ir palaista.",
        "Meklēšanas un pārlūkošanas lapas no servera atnāk kā tukšs apvalks (aptuveni 1 KB). Meklētājprogrammas rezultātus neredz, kamēr nav izpildījušas JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Viena dažus KB liela HTML lapa katram skatam.",
        "Pārlūkā nav jāpalaiž neviens ietvars; saturs jau ir HTML.",
        "Meklētājprogrammas un metadatu vācēji saturu saņem uzreiz, un vietne darbojas arī bez JavaScript.",
      ],
    },
  },
  arch: {
    title: "Arhitektūra",
    lead: "Turbo atrodas tā paša DSpace priekšā kā Angular un izmanto tos pašus datus. DSpace nekas nav jāmaina vai jākopē.",
    browser: "Lasītājs",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · publiskās lapas",
    panel: "Panelis (dspace-angular)",
    panelNote: "pieteikšanās, deponēšana, administrēšana",
    stores: [
      { name: "PostgreSQL", note: "tikai lasīšanas loma" },
      { name: "Solr", note: "meklēšanas kodols, tā pati discovery konfigurācija" },
      { name: "REST API", note: "faili, skatījumu statistika, Signposting" },
    ],
  },
  sections: [
    {
      title: "Tehnoloģijas",
      items: [
        "Python 3.14, Django 5.2, gunicorn un psycopg 3.",
        "HTMX (aptuveni 14 KB ar gzip) ir vienīgais skripts: mainot fasti vai rezultātu lapu, tiek nomainīti tikai rezultāti, bet tas pats URL bez HTMX atgriež visu lapu.",
        "Viena pašu stila lapa, bez Bootstrap. Darbības laikā nav ne komplektētāja, ne Node.",
        "Aptuveni 3 700 Python rindu. Viens modulis (widocznosc.py) nosaka, ko drīkst redzēt anonīms lasītājs, tāpēc to var pārbaudīt pilnībā.",
      ],
    },
    {
      title: "Piekļuve datiem",
      items: [
        "Turbo pieslēdzas PostgreSQL ar tikai lasīšanas lomu, un arī sesija ir piespiedu kārtā tikai lasāma. Docker stekā savienojums notiek tikai caur Unix ligzdu.",
        "Tam nav ORM migrāciju, un tas nekad neraksta DSpace datubāzē.",
        "Meklēšana un pārlūkošana vaicā Solr meklēšanas kodolu ar to pašu discovery konfigurāciju kā DSpace.",
        "DSpace REST API tiek izmantots tikai failu lejupielādei, skatījumu statistikai un Signposting galvenēm, nekad lapas renderēšanai.",
      ],
    },
    {
      title: "Kešatmiņa, kas zina, kad ir novecojusi",
      text: "Turbo nav lietotāju, kas piesakās, tāpēc katra lapa visiem lasītājiem ir vienāda (atšķiras tikai valoda). Tas ir ideāls gadījums visas HTTP atbildes kešošanai. Django iebūvētā kešatmiņa noveco tikai laika gaitā, tāpēc Turbo veido atslēgas, kas noveco pašas:",
      items: [
        "Ieraksta lapa: ceļš, valoda, ieraksta pēdējās izmaiņas datums un šodienas datums (embargo beidzas pusnaktī). Pārbaude ir viens vaicājums pēc primārās atslēgas, aptuveni 0,1 ms.",
        "Meklēšana, pārlūkošana, sākumlapa: ceļš, pilna vaicājuma virkne, valoda un „paaudze” — jaunākās izmaiņas datums visā krātuvē, ko fonā pārrēķina ik pēc 30–60 s. Jebkuras izmaiņas krātuvē atjauno sarakstus minūtes laikā, bez jebkādiem āķiem DSpace.",
        "Redis, kopīgs visiem gunicorn procesiem. HTMX fragmenti tiek kešoti atsevišķi (Vary: HX-Request).",
        "ETag un Last-Modified, tāpēc atgriešanās lapā ir atbilde 304 bez satura.",
        "Lapu skatījumi tiek nodoti DSpace statistikai arī tad, ja lapa nāk no kešatmiņas.",
      ],
    },
    {
      title: "Saderība ar standarta DSpace",
      items: [
        "Tie paši publiskie URL kā dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download un vecās saites /bitstream/handle/…. No 59 URL, kas ņemti no Angular maršrutiem, 56 beidzas tāpat; 3 apzināti atšķiras, piemēram, Turbo atgriež īstu 404 tur, kur Angular atgriež 200 ar kļūdas ziņojumu.",
        "Testi salīdzina Turbo ar DSpace REST API: katra publiskā ieraksta metadatus, tā failus, kopienas un kolekcijas; meklēšanas rezultātus, to secību un fasetes; pārlūkošanas indeksus; ierakstu ar embargo, ierobežotas piekļuves, atsaukto un meklēšanā neatrodamo ierakstu redzamību.",
        "Lapu skatījumi nonāk DSpace statistikā tāpat kā no Angular, ar lasītāja īsto IP adresi, tāpēc DSpace joprojām atfiltrē robotus.",
        "Google Scholar metatagi kartēti tāpat kā Angular, kā arī Signposting galvenes.",
        "Neobligāts handle serveris, kura atbildes baitu pa baitam sakrīt ar CNRI atbildēm.",
        "Izskats no tiem pašiem iestatījumiem kā Angular: 16 komplekti, tumšais režīms, pašu mitināti fonti, galvenes, sākumlapas un ieraksta lapas izkārtojumi. Pielāgotais CSS, kas rakstīts Angular marķējumam, netiek piemērots.",
        "Angļu un poļu valoda, kas tiek izvēlēta tāpat kā dspace-angular; fasešu un kārtošanas nosaukumi atbilst Angular formulējumiem.",
      ],
    },
    {
      title: "Kas paliek Angular",
      text: "Viss, kas maina datus: pieteikšanās, ierakstu deponēšana un rediģēšana, darbplūsma un administrēšana, kopijas pieprasījums un atsauksmju veidlapa. Uz šiem URL Turbo atbild ar pāradresāciju uz to pašu ceļu panelī (panel.<domēns>). Redaktori turpina strādāt Angular kā līdz šim; lasītāji pamana tikai to, ka publiskās lapas ielādējas ātrāk. Šāds sadalījums atbilst pašreizējam stāvoklim un var mainīties.",
    },
  ],
  bench: {
    title: "Mērījumi",
    lead: "DSpace 10.1 demonstrācijas dati, pavairoti ×100: 48 700 ierakstu, 712 000 metadatu vērtību, 74 100 saistību. Abas saskarnes darbojas uz tās pašas aizmugursistēmas, Solr un PostgreSQL 17, vienā datorā.",
    head: ["Lapa", "Turbo", "Angular", "Turbo: pieprasījumi / KB", "Angular: pieprasījumi / KB"],
    rows: [
      ["Sākumlapa", 27, 443, "42 / 94", "56 / 1 426"],
      ["Ieraksta lapa", 23, 436, "4 / 62", "57 / 1 278"],
      ["Persona ar 190 publikācijām", 24, 392, "2 / 57", "86 / 1 204"],
      ["Meklēšana „dengue” (11 300 rezultātu)", 26, 1144, "2 / 56", "85 / 1 227"],
      ["Meklēšana, 40. lapa", 24, 992, "8 / 59", "86 / 1 420"],
      ["Meklēšana ar tēmas fasti", 27, 1001, "22 / 64", "84 / 1 359"],
      ["Pārlūkošana pēc nosaukuma, 50. lapa", 22, 938, "2 / 56", "55 / 1 167"],
    ],
    tpTitle: "Servera caurlaidspēja, ieraksta lapa (8 vienlaicīgi klienti)",
    tpHead: ["", "piepr./s", "mediāna"],
    tpRows: [
      ["Turbo ar lapu kešatmiņu", "2 444", "3 ms"],
      ["Turbo bez kešatmiņas", "294", "27 ms"],
      ["Angular SSR, parasts lasītājs (pēc noklusējuma bez kešatmiņas)", "7", "1 217 ms"],
      ["Angular SSR, Googlebot (robotu kešatmiņa)", "739", "10 ms"],
    ],
    tpNote: "Angular meklēšanas un pārlūkošanas lapas renderē tikai pārlūkā (serveris nosūta tukšu 1 KB apvalku), tāpēc caurlaidspējas tabulā to nav.",
    method:
      "Laiks līdz saturam: Chromium ar tukšu pārlūka kešatmiņu katrai ielādei, 5 mērījumu mediāna; laika uzskaite apstājas, kad redzams ieraksta nosaukums, pirmais rezultāts vai pirmais saraksta elements. Caurlaidspēja: ApacheBench ar gzip. Skripti, SQL, kas palielina datu apjomu, un neapstrādātie rezultāti ir repozitorijā, tāpēc ikviens var mērījumu atkārtot.",
  },
  run: {
    title: "Palaišana",
    text: "Nepieciešams strādājošs DSpace 10, kura datubāze, Solr un REST API ir sasniedzami no vietas, kur darbojas Turbo.",
    code: `uv sync
make web-configure   # iestatījumi pārlūkā, ieraksta .env
make rola            # tikai lasīšanas PostgreSQL loma
make serwer          # gunicorn, 4 procesi`,
    docker:
      "dspace-iplweb stekā Turbo tiek pievienots kā papildu Docker Compose serviss: tas koplieto PostgreSQL ligzdu un stingrāk iestata pg_hba.conf. Galvenais domēns ved uz Turbo, bet panel.<domēns> — uz Angular.",
  },
  closing: {
    title: "Tas nav mans pēdējais vārds",
    text: [
      "Kādreiz DSpace Turbo Frontend varētu pārrakstīt kaut kā vēl ātrākā. Runa nav par konkrētu tehnoloģiju.",
      "Tas ir priekšlikums koriģēt vienu pieņēmumu: krātuves publiskās lapas labāk sagatavot serverī, nevis salikt pārlūkā. Viss pārējais paliek tā, kā to izstrādājuši DSpace autori, ar pilnu cieņu pret viņu darbu: tā pati datubāze, tas pats Solr, tas pats DSpace pamatā.",
    ],
    rewriteTitle: "Kādā valodā to varētu pārrakstīt",
    rewrite: [
      {
        title: "Go",
        text: "Programmā iekompilētas veidnes (html/template vai templ), pgx draiveris, viens izpildāmais fails. Daudz pavedienu bez Python interpretatora ierobežojumiem, tāpēc tas pats serveris vienlaikus apkalpo vairākkārt vairāk lasītāju. Vienkāršākais solis, ja mērķis ir caurlaidspēja.",
      },
      {
        title: "Rust",
        text: "axum, kompilēšanas laikā pārbaudītas veidnes (askama) un sqlx. Viszemākais latentums un atmiņas patēriņš, par to maksājot ar lēnāku izstrādi un mazāku cilvēku skaitu, kas var uzturēt kodu.",
      },
      {
        title: "Python ar Jinja2",
        text: "Bez valodas maiņas: Jinja2 veidnes Django veidņu vietā. Renderēšana ir manāmi ātrāka, un pārējais kods paliek. Lētākais no šiem soļiem.",
      },
    ],
    rewriteNote:
      "Godīgi sakot: bez kešatmiņas ieraksta lapa šodien tiek izveidota aptuveni 11 ms. Aptuveni 4 ms no tā aizņem 8 datubāzes vaicājumi, aptuveni 10 ms pie 8 vienlaicīgiem pieprasījumiem — Signposting galveņu iegūšana no REST API, bet pārējo — veidne. Jauna valoda saīsinātu galvenokārt šo pēdējo daļu. Lasītājs pamanītu maz, jo lielāko daļu laika, ko viņš redz, aizņem tīkls un pārlūks. Ieguvums būtu caurlaidspēja: mazāk aparatūras tai pašai datplūsmai.",
    fasterTitle: "Kas vēl paātrinātu vietni",
    fasterLead: "Neskaitot kešatmiņu, kas Turbo jau ir, es redzu šādus virzienus:",
    faster: [
      {
        title: "Serveris",
        items: [
          "Signposting galvenes, veidotas no datubāzes, nevis no REST API: šodien tā ir lielākā atsevišķā ieraksta lapas izmaksa.",
          "Vaicājumi PostgreSQL un Solr, sūtīti paralēli, kur lapai vajag abus.",
          "HTML straumēšana: lapas sākums ar saitēm uz stiliem un fontiem nonāk pārlūkā uzreiz, pirms vaicājumi ir pabeigti.",
        ],
      },
      {
        title: "Tīkls",
        items: [
          "HTTP/3, kas labāk tiek galā ar vājiem mobilajiem tīkliem.",
          "103 Early Hints: pārlūks sāk ielādēt stilus un fontus, pirms serveris ir atbildējis.",
          "Brotli vai zstd saspiešana gzip vietā: mazāk baitu katrā lapā.",
        ],
      },
      {
        title: "Pārlūks",
        items: [
          "Speculation Rules: pārlūks sagatavo nākamo lapu, tiklīdz lasītājs novieto kursoru virs saites. Lapa pēc klikšķa parādās praktiski uzreiz. Lielākais ieguvums, ko lasītājs patiešām sajutīs.",
          "Svarīgākie stili iegulti lapā, fonti apgriezti līdz izmantotajām rakstzīmēm.",
          "Attēli AVIF formātā, mazāki par pašreizējo WebP.",
        ],
      },
    ],
    startTitle: "Ar ko es sāktu",
    start: [
      "Speculation Rules: dažas rindas un vispamanāmākā atšķirība.",
      "Signposting no datubāzes: lielākā izmaksa servera pusē.",
      "Early Hints un Brotli: tīmekļa servera konfigurācijas izmaiņa, kods netiek aizskarts.",
      "Pārrakstīšana Go vai Rust tikai tad, kad caurlaidspēja kļūs par reālu problēmu.",
    ],
  },
}
