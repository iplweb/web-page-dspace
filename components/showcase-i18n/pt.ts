import type { ShowcaseContent } from "../showcase-content"

export const showcase: ShowcaseContent = {
  region: "O repositório do futuro",
  pause: "Pausar a rotação",
  play: "Retomar a rotação",
  ai: {
    label: "IA: depósito de trabalhos",
    title: "A IA deposita o trabalho por si",
    text: "Basta dar um PDF a um assistente de IA, como o Claude, e pedir-lhe que o coloque no repositório. O assistente lê o documento sozinho, propõe o título, os autores, o resumo e as palavras-chave, e deposita o trabalho como o utilizador do DSpace com sessão iniciada, com as permissões desse utilizador e nada mais. Cada alteração é primeiro apresentada para aprovação.",
    cta: "Ligar à IA",
    prompt: "Coloca este PDF no repositório",
    file: "artigo.pdf",
    reply: "Li o documento. Descrição proposta:",
    fields: ["Título", "Autores", "Resumo", "Palavras-chave"],
    approve: "Aprovar",
  },
  reports: {
    label: "IA: relatórios e dados",
    title: "A IA elabora qualquer relatório de que precise",
    text: "A partir de uma única instrução, o assistente consulta todo o repositório e compõe um relatório transversal. Também completa o que falta nos registos. Cada alteração ao repositório é primeiro apresentada para aprovação.",
    cta: "Ver um relatório de exemplo",
    points: [
      "relatórios transversais: coleções, tendências ao longo do tempo, qualidade dos metadados",
      "perfil de um investigador construído a partir dos seus trabalhos",
      "resumos a partir dos textos integrais",
      "acrescento de trabalhos e dados em falta",
    ],
    pages: ["/ai-report-en-1.png", "/ai-report-en-2.png"],
    alt: "Relatório transversal elaborado por IA a partir de um repositório DSpace",
  },
  design: {
    label: "Aparência",
    title: "A aparência do repositório, sem programador",
    text: "Editor de aparência: 16 estilos prontos (universidade, museu, revista, biblioteca digital e outros), esquema da página e cores escolhidos em separado, modo claro e escuro, pré-visualização em computador, tablet e telemóvel. Publicação com um só clique.",
    cta: "Ver o editor",
    shots: [
      { src: "designer-sets", caption: "Estilos prontos e pré-visualização em direto" },
      { src: "presets-collage", caption: "A página inicial em cada um dos 16 estilos" },
      { src: "designer-colours", caption: "Cores: 16 paletas, em modo claro e escuro" },
      { src: "designer-mobile", caption: "Pré-visualização no telemóvel" },
      { src: "home-university-dark", caption: "Modo escuro" },
    ],
  },
}
