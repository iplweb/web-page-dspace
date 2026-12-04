import type { Metadata } from "next"

const title = "Polityka prywatności"
const description = "Jakie dane zbiera strona dspace.iplweb.pl, po co i jak długo je przechowujemy."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://dspace.iplweb.pl/prywatnosc" },
  openGraph: { title, description, url: "https://dspace.iplweb.pl/prywatnosc", locale: "pl_PL", type: "website" },
}

export default function PrywatnoscLayout({ children }: { children: React.ReactNode }) {
  return children
}
