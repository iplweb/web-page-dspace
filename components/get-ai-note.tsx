"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

// "Where do I get this?" under the AI sections of the home page: the MCP server
// comes with dspace-iplweb, and can be connected to an existing DSpace too.
const TEXT: Record<string, { title: string; text: string; stack: string; mcp: string }> = {
  pl: {
    title: "Skąd to wziąć?",
    text: "Serwer MCP, przez który AI pracuje z repozytorium, jest częścią dspace-iplweb: kompletnego DSpace 10, który uruchamia się z gotowych obrazów Dockera, z AI w zestawie, na otwartej licencji. Masz już własny DSpace? Serwer MCP da się podłączyć także do niego.",
    stack: "dspace-iplweb: DSpace 10 z AI",
    mcp: "Serwer MCP do istniejącego DSpace",
  },
  en: {
    title: "Where do I get this?",
    text: "The MCP server through which AI works with the repository is part of dspace-iplweb: a complete DSpace 10 that starts from ready-made Docker images, with AI included, under an open licence. Already running your own DSpace? The MCP server can be connected to it too.",
    stack: "dspace-iplweb: DSpace 10 with AI",
    mcp: "MCP server for an existing DSpace",
  },
  de: {
    title: "Woher bekomme ich das?",
    text: "Der MCP-Server, über den die KI mit dem Repositorium arbeitet, ist Teil von dspace-iplweb: ein vollständiges DSpace 10, das aus fertigen Docker-Images startet, mit KI inklusive, unter offener Lizenz. Sie betreiben bereits ein eigenes DSpace? Der MCP-Server lässt sich auch daran anschließen.",
    stack: "dspace-iplweb: DSpace 10 mit KI",
    mcp: "MCP-Server für ein bestehendes DSpace",
  },
  fr: {
    title: "Où l’obtenir ?",
    text: "Le serveur MCP grâce auquel l’IA travaille avec le dépôt fait partie de dspace-iplweb : un DSpace 10 complet qui démarre à partir d’images Docker prêtes à l’emploi, IA incluse, sous licence libre. Vous avez déjà votre propre DSpace ? Le serveur MCP peut aussi s’y connecter.",
    stack: "dspace-iplweb : DSpace 10 avec IA",
    mcp: "Serveur MCP pour un DSpace existant",
  },
  uk: {
    title: "Де це взяти?",
    text: "Сервер MCP, через який ШІ працює з репозитарієм, входить до dspace-iplweb: повного DSpace 10, що запускається з готових образів Docker, зі ШІ в комплекті, під відкритою ліцензією. Уже маєте власний DSpace? Сервер MCP можна під’єднати й до нього.",
    stack: "dspace-iplweb: DSpace 10 зі ШІ",
    mcp: "Сервер MCP для наявного DSpace",
  },
}

export function GetAiNote({ dark = false }: { dark?: boolean }) {
  const { language, href } = useLanguage()
  const t = TEXT[language] ?? TEXT.en
  const box = dark ? "border-graphite-2 bg-graphite-2/40" : "border-rule bg-card"
  const title = dark ? "text-graphite-ink" : "text-ink"
  const body = dark ? "text-graphite-muted" : "text-ink-2"
  const link = dark ? "text-cobalt-bright" : "text-cobalt"
  return (
    <aside className={`mt-12 rounded-card border p-6 sm:flex sm:items-center sm:gap-8 ${box}`}>
      <div className="flex-1">
        <p className={`font-display text-lg font-semibold ${title}`}>{t.title}</p>
        <p className={`mt-2 max-w-[75ch] text-sm leading-relaxed ${body}`}>{t.text}</p>
      </div>
      <div className="mt-4 flex shrink-0 flex-col gap-2 sm:mt-0">
        <Link href={href("/pobierz") + "#dspace-iplweb"} className="btn-cobalt px-4 py-2.5 text-sm">
          {t.stack}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href={href("/pobierz") + "#dspace-mcp"} className={`inline-flex items-center gap-1 text-sm font-medium hover:underline ${link}`}>
          {t.mcp}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </aside>
  )
}
