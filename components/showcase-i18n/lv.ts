import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "Nākotnes krātuve",
  pause: "Apturēt pārslēgšanu",
  play: "Atsākt pārslēgšanu",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Krātuve līdz 20× ātrāka",
    text: "DSpace Turbo Frontend ir jauna saskarne DSpace 10 publiskajai daļai. Smagas Angular lietotnes vietā tā nosūta gatavu lapu, kuras izmērs ir daži KB: saturs parādās desmitos milisekunžu, un meklētājprogrammas to redz uzreiz. Pieteikšanās, deponēšana un administrēšana paliek standarta saskarnē.",
    cta: "Vairāk par DSpace Turbo Frontend",
    badge: "eksperimentāla versija",
    charts: [
      {
        title: "Laiks līdz satura parādīšanās brīdim: ieraksts un persona",
        unit: "ms",
        better: "lower",
        groups: [pair("Ieraksta lapa", MS.item), pair("Persona ar 190 publikācijām", MS.person)],
        note: "Pārlūks bez kešatmiņas · 5 mērījumu mediāna",
      },
      {
        title: "Laiks līdz satura parādīšanās brīdim: meklēšana un pārlūkošana",
        unit: "ms",
        better: "lower",
        groups: [pair("Meklēšana (11 300 rezultātu)", MS.search), pair("Pārlūkošana pēc nosaukuma, 50. lapa", MS.browse)],
        note: "Pārlūks bez kešatmiņas · 5 mērījumu mediāna",
      },
      {
        title: "Cik pieprasījumu sekundē apstrādā serveris",
        unit: "piepr./s",
        better: "higher",
        groups: [pair("Bez kešatmiņas", RPS.plain), pair("Ar kešatmiņu", RPS.cached)],
        note: "Ieraksta lapa, 8 vienlaicīgi klienti · Angular kešatmiņa darbojas tikai meklētājprogrammu robotiem",
      },
      {
        title: "Cik pieprasījumu nosūta pārlūks",
        unit: "",
        better: "lower",
        groups: [pair("Ieraksta lapa", REQ.item), pair("Meklēšana", REQ.search)],
        note: "HTTP pieprasījumu skaits, kas vajadzīgs vienas lapas parādīšanai",
      },
      {
        title: "Cik datu lejupielādē pārlūks",
        unit: "KB",
        better: "lower",
        groups: [pair("Ieraksta lapa", KB.item), pair("Meklēšana", KB.search)],
        note: "Pārlūks bez kešatmiņas",
      },
    ],
    method: "DSpace 10.1, 48 700 ierakstu, kopīga datubāze un Solr · metodika un neapstrādātie dati",
    closing: {
      title: "Tas nav mans pēdējais vārds",
      text: [
        "Kādreiz DSpace Turbo Frontend varētu pārrakstīt kaut kā vēl ātrākā. Runa nav par konkrētu tehnoloģiju.",
        "Tas ir priekšlikums koriģēt vienu pieņēmumu: krātuves publiskās lapas labāk sagatavot serverī, nevis salikt pārlūkā. Viss pārējais paliek tā, kā to izstrādājuši DSpace autori, ar pilnu cieņu pret viņu darbu: tā pati datubāze, tas pats Solr, tas pats DSpace pamatā.",
      ],
    },
  },
  ai: {
    label: "MI: darbu ievadīšana",
    title: "MI pievienos darbu jūsu vietā",
    text: "Pietiek iedot MI asistentam, piemēram, Claude, PDF failu un palūgt to ievietot krātuvē. Asistents pats izlasa dokumentu, piedāvā nosaukumu, autorus, anotāciju un atslēgvārdus un deponē darbu kā DSpace lietotājs, kurš ir pieteicies sistēmā, ar viņa tiesībām un neko vairāk. Katru izmaiņu tas vispirms parāda apstiprināšanai.",
    cta: "Pievienot MI",
    prompt: "Ievieto šo PDF krātuvē",
    file: "raksts.pdf",
    reply: "Izlasīju dokumentu. Ierosinu šādu aprakstu:",
    fields: ["Nosaukums", "Autori", "Anotācija", "Atslēgvārdi"],
    approve: "Apstiprināt",
  },
  reports: {
    label: "MI: pārskati un dati",
    title: "MI sagatavos jebkuru pārskatu",
    text: "Pēc viena norādījuma asistents vaicā visu krātuvi un sagatavo šķērsgriezuma pārskatu. Tas arī papildina to, kā ierakstos trūkst. Katru izmaiņu krātuvē tas vispirms parāda apstiprināšanai.",
    cta: "Skatīt pārskata paraugu",
    points: [
      "šķērsgriezuma pārskati: kolekcijas, tendences laikā, metadatu kvalitāte",
      "pētnieka profils, balstīts uz viņa darbiem",
      "anotācijas no pilnajiem tekstiem",
      "trūkstošo darbu un datu papildināšana",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Šķērsgriezuma pārskats, ko MI sagatavojis no DSpace krātuves",
  },
  design: {
    label: "Izskats",
    title: "Krātuves izskats bez programmētāja",
    text: "Izskata veidotājs: 16 gatavi komplekti (universitāte, muzejs, žurnāls, digitālā bibliotēka un citi), lapas izkārtojums un krāsu shēma atsevišķi, gaišais un tumšais režīms, priekšskatījums datorā, planšetē un tālrunī. Publicēšana ar vienu klikšķi.",
    cta: "Skatīt veidotāju",
    shots: [
      { src: "designer-sets", caption: "Gatavi komplekti un tiešraides priekšskatījums" },
      { src: "presets-collage", caption: "Sākumlapa katrā no 16 komplektiem" },
      { src: "designer-colours", caption: "Krāsas: 16 paletes gaišajā un tumšajā režīmā" },
      { src: "designer-mobile", caption: "Priekšskatījums tālrunī" },
      { src: "home-university-dark", caption: "Tumšais režīms" },
    ],
  },
}
