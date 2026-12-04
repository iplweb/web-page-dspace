import type { Metadata } from "next"

const title = "Kwestionariusz wdrożeniowy DSpace"
const description =
  "Kilka pytań przed wdrożeniem repozytorium DSpace: obecny system, liczba pozycji, zakres, serwer, termin i finansowanie. Odpowiedzi wysyłasz e-mailem."

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "https://dspace.iplweb.pl/kwestionariusz" },
  openGraph: { title, description, url: "https://dspace.iplweb.pl/kwestionariusz", locale: "pl_PL", type: "website" },
}

export default function KwestionariuszLayout({ children }: { children: React.ReactNode }) {
  return children
}
