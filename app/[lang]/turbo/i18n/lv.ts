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
    lead: "DSpace 10.1 demonstrācijas dati, pavairoti ×100: 48 700 ierakstu, 712 000 metadatu vērtību, 74 100 saistību. Abas saskarnes darbojas uz tās pašas aizmugursistēmas, Solr un PostgreSQL 17, vienā datorā. Mērīts 2026. gada 7. decembrī.",
    head: ["Lapa", "Turbo", "Angular", "Turbo: pieprasījumi / KB", "Angular: pieprasījumi / KB"],
    rows: [
      ["Sākumlapa", 43, 396, "13 / 74", "56 / 1 348"],
      ["Ieraksta lapa", 47, 399, "4 / 73", "58 / 1 169"],
      ["Persona ar 190 publikācijām", 43, 476, "2 / 68", "86 / 1 349"],
      ["Meklēšana „dengue” (11 300 rezultātu)", 52, 1042, "2 / 70", "85 / 1 392"],
      ["Meklēšana, 40. lapa", 52, 924, "8 / 73", "86 / 1 214"],
      ["Meklēšana ar tēmas fasti", 56, 955, "22 / 76", "84 / 1 408"],
      ["Pārlūkošana pēc nosaukuma, 50. lapa", 47, 914, "2 / 67", "55 / 1 124"],
    ],
    tpTitle: "Servera caurlaidspēja, ieraksta lapa (8 vienlaicīgi klienti, ja nav norādīts citādi)",
    tpHead: ["", "piepr./s", "mediāna"],
    tpRows: [
      ["Turbo ar lapu kešatmiņu (katrā procesā atsevišķu)", "8 450", "1 ms"],
      ["Turbo ar lapu kešatmiņu memcached (kopīgu visiem procesiem)", "6 074", "1 ms"],
      ["Turbo + Rust dzinējs, lapu kešatmiņa memcached", "39 760", "< 1 ms"],
      ["Turbo + Rust dzinējs, memcached, 32 klienti", "40 068", "1 ms"],
      ["Turbo ar lapu kešatmiņu, 32 procesi un 32 klienti", "17 300", "2 ms"],
      ["Turbo bez kešatmiņas", "1 209", "7 ms"],
      ["Turbo bez kešatmiņas, 32 procesi un 32 klienti", "4 328", "7 ms"],
      ["Angular SSR, parasts lasītājs (pēc noklusējuma bez kešatmiņas)", "7", "1 052 ms"],
      ["Angular SSR, Googlebot (robotu kešatmiņa)", "769", "10 ms"],
      ["Kā robots: Turbo, katrs no 48 700 ierakstiem vienreiz, tukša kešatmiņa", "721", "11 ms"],
      ["Kā robots: Turbo + Rust dzinējs, katrs no 48 700 ierakstiem vienreiz, tukša kešatmiņa", "794", "10 ms"],
      ["Kā robots: Turbo, 32 procesi un 32 klienti", "1 159", "27 ms"],
      ["Kā robots: Turbo + Rust dzinējs, 32 procesi un 32 klienti (95. procentile: 153 ms)", "861", "11 ms"],
      ["Kā robots: Angular SSR, 2 000 nejauši izvēlētu ierakstu, katrs vienreiz (Googlebot)", "4,5", "1 807 ms"],
    ],
    tpNote: "Angular meklēšanas un pārlūkošanas lapas renderē tikai pārlūkā (serveris nosūta tukšu 1 KB apvalku), tāpēc caurlaidspējas tabulā to nav. Rust dzinējs nav obligāts un stāv Python priekšā: ierakstu lapas no lapu kešatmiņas (Redis vai memcached) tas apkalpo pats, bet visu pārējo un katru kešatmiņas garāmšāvienu nodod Turbo. Tam ir sava cena: lapas, kuras tas neapkalpo pats (sākumlapa, meklēšana), caur to ir par 6–26 % lēnākas, garāmšāviens maksā aptuveni 0,2 ms, un robots ar 32 klientiem saņem par 29–38 % mazāk lapu sekundē ar garu aizkaves asti (cēlonis vēl nav zināms).",
    method:
      "Laiks līdz saturam: Chromium ar tukšu pārlūka kešatmiņu katrai ielādei, 5 mērījumu mediāna; laika uzskaite apstājas, kad redzams ieraksta nosaukums, pirmais rezultāts vai pirmais saraksta elements. Turbo šeit ir lēnāks nekā 6. decembra mērījumā (22–27 ms): 6. decembra versija, šodien izmērīta tajā pašā pārlūkā, uzrāda 35–36 ms, tāpēc lielāko daļu atšķirības rada testa vide, bet pārējo — smagāka lapa (vizuālās tēmas CSS ir iekļauts pašā lapā). Caurlaidspēja: ApacheBench ar gzip saspiešanu; Turbo 5 000 pieprasījumu, divu mērījumu vidējais, Angular 400 pieprasījumu; Turbo darbojas zem gunicorn ar 4 procesiem, ja nav norādīts 32. “Kā robots”: katrs ieraksts vienreiz, nejaušā secībā, ar tukšu kešatmiņu un Googlebot User-Agent. Mašīnas noslodze (32 pavedieni) mērījumu sākumā: 1,2–7,6. Skripti, SQL, kas palielina datu apjomu, un neapstrādātie rezultāti ir repozitorijā, tāpēc ikviens var mērījumu atkārtot.",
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
  },
}
