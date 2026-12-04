import type { Metadata } from "next"

const title = "DSpace w przetargu i we wniosku grantowym"
const description =
  "Wzór opisu przedmiotu zamówienia na repozytorium DSpace, pułapki w kryteriach, szacowanie wartości zamówienia i gotowe fragmenty do wniosków: otwarta nauka, wskaźniki, trwałość."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://dspace.iplweb.pl/przetargi" },
  openGraph: { title, description, url: "https://dspace.iplweb.pl/przetargi", locale: "pl_PL", type: "website" },
}

export default function PrzetargiLayout({ children }: { children: React.ReactNode }) {
  return children
}
