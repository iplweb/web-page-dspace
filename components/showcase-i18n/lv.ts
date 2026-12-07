import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "Nākotnes krātuve",
  pause: "Apturēt pārslēgšanu",
  play: "Atsākt pārslēgšanu",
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
