import type { Metadata } from "next"

const title = "Wymagania serwera dla DSpace"
const description =
  "Jaki serwer pod repozytorium DSpace 10? Minimum i wariant sugerowany: procesor, RAM, dysk, kopie zapasowe, oprogramowanie i dostępy."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://dspace.iplweb.pl/wymagania" },
  openGraph: { title, description, url: "https://dspace.iplweb.pl/wymagania", locale: "pl_PL", type: "website" },
}

export default function WymaganiaLayout({ children }: { children: React.ReactNode }) {
  return children
}
