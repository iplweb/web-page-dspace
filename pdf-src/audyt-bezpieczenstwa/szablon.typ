// Wspólny wygląd raportu z audytu (kolory i kroje jak na dspace.iplweb.pl).
// Budowanie: make -C pdf-src/audyt-bezpieczenstwa

#let cobalt = oklch(48%, 0.19, 256deg)
#let ink = oklch(24%, 0.02, 258deg)
#let ink2 = oklch(34%, 0.018, 257deg)
#let muted = oklch(46%, 0.015, 255deg)
#let rule = oklch(90%, 0.008, 250deg)
#let paper2 = oklch(96.2%, 0.006, 250deg)
#let ok = oklch(50%, 0.13, 150deg)

#let raport(lang: "pl", title: "", subtitle: "", footer: "", body) = {
  set document(title: title, author: "IPLweb")
  set text(lang: lang, font: "Inter", size: 10pt, fill: ink2)
  set par(justify: false, leading: 0.62em, spacing: 0.9em)
  set page(
    paper: "a4",
    margin: (x: 2.1cm, top: 2.2cm, bottom: 2.2cm),
    footer: context {
      set text(size: 8pt, fill: muted)
      line(length: 100%, stroke: 0.5pt + rule)
      v(-4pt)
      grid(
        columns: (1fr, auto),
        footer, counter(page).display("1 / 1", both: true),
      )
    },
  )
  show heading.where(level: 1): it => {
    v(1.1em)
    set text(font: "Inter Display", size: 15pt, weight: "semibold", fill: ink)
    block(it.body)
    v(0.2em)
  }
  show heading.where(level: 2): it => {
    v(0.6em)
    set text(size: 11pt, weight: "semibold", fill: ink)
    block(it.body)
  }
  show link: set text(fill: cobalt)
  show strong: set text(fill: ink)

  grid(
    columns: (1fr, auto),
    align: (left + horizon, right + horizon),
    text(size: 8.5pt, fill: cobalt, weight: "semibold", tracking: 0.08em, upper("dspace.iplweb.pl")),
    image("logo.png", height: 1.1cm),
  )
  v(1.2cm)
  text(font: "Inter Display", size: 24pt, weight: "semibold", fill: ink, title)
  v(0.15cm)
  text(size: 12pt, fill: muted, subtitle)
  v(0.6cm)
  body
}

// Ramka z metryczką audytu: pary (etykieta, wartość).
#let metryczka(..pary) = block(
  width: 100%,
  inset: 12pt,
  radius: 4pt,
  fill: paper2,
  grid(
    columns: (auto, 1fr),
    column-gutter: 14pt,
    row-gutter: 7pt,
    ..pary.pos().map(((k, v)) => (text(fill: muted, size: 9pt, k), v)).flatten(),
  ),
)

// Wyróżniony wynik w skrócie.
#let wynik(body) = block(
  width: 100%,
  inset: (left: 12pt, y: 4pt),
  stroke: (left: 2.5pt + cobalt),
  text(size: 11pt, fill: ink, body),
)

// Tabela „obszar — co sprawdzono — wynik”.
#let kontrole(naglowki, ..wiersze) = {
  set text(size: 9pt)
  set table.cell(breakable: false)
  table(
    columns: (8.2em, 1fr, 8em),
    stroke: (x, y) => (bottom: 0.5pt + rule),
    inset: (x: 5pt, y: 6pt),
    align: (left + top, left + top, left + top),
    table.header(..naglowki.map(h => text(weight: "semibold", fill: ink, h))),
    ..wiersze.pos().map(((obszar, opis, w)) => (
      text(weight: "semibold", fill: ink, obszar),
      opis,
      text(fill: ok, weight: "semibold", "✓ " + w),
    )).flatten(),
  )
}
