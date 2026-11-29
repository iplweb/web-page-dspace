import type { Metadata } from "next"

const title = "Cennik wdrożenia DSpace"
const description =
  "Ile kosztuje repozytorium DSpace? Przesuń suwak budżetu albo zaznacz usługi i zobacz sumę: instalacja, migracja, integracje, opieka."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://dspace.iplweb.pl/cennik" },
  openGraph: { title, description, url: "https://dspace.iplweb.pl/cennik", locale: "pl_PL", type: "website" },
}

export default function CennikLayout({ children }: { children: React.ReactNode }) {
  return children
}
