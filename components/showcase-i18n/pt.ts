import type { ShowcaseContent } from "../showcase-content"
import { KB, MS, pair, REQ, RPS } from "../turbo-bench"

export const showcase: ShowcaseContent = {
  region: "O repositório do futuro",
  pause: "Pausar a rotação",
  play: "Retomar a rotação",
  turbo: {
    label: "DSpace Turbo Frontend",
    title: "Um repositório até 44 vezes mais rápido",
    text: "O DSpace Turbo Frontend é uma nova interface para a parte pública do DSpace 10. Em vez de uma aplicação Angular pesada, envia uma página já pronta com poucos KB: o conteúdo aparece em dezenas de milissegundos e os motores de pesquisa veem-no de imediato. O início de sessão, o depósito e a administração ficam na interface padrão.",
    cta: "Mais sobre o DSpace Turbo Frontend",
    badge: "experimental",
    charts: [
      {
        title: "Tempo até o conteúdo ficar visível: item e pessoa",
        unit: "ms",
        better: "lower",
        groups: [pair("Página de item", MS.item), pair("Pessoa com 190 publicações", MS.person)],
        note: "Cache do navegador vazia · mediana de 5 medições",
      },
      {
        title: "Tempo até o conteúdo ficar visível: pesquisa e navegação",
        unit: "ms",
        better: "lower",
        groups: [pair("Pesquisa (11 300 resultados)", MS.search), pair("Navegação por título, página 50", MS.browse)],
        note: "Cache do navegador vazia · mediana de 5 medições",
      },
      {
        title: "Pedidos por segundo que o servidor atende",
        unit: "pedidos/s",
        better: "higher",
        groups: [pair("Sem cache", RPS.plain), pair("Com cache", RPS.cached)],
        note: "Página de item, 8 clientes em simultâneo · a cache do Angular serve apenas os robôs dos motores de pesquisa",
      },
      {
        title: "Pedidos que o navegador faz",
        unit: "",
        better: "lower",
        groups: [pair("Página de item", REQ.item), pair("Pesquisa", REQ.search)],
        note: "Pedidos HTTP necessários para mostrar uma página",
      },
      {
        title: "Dados que o navegador descarrega",
        unit: "KB",
        better: "lower",
        groups: [pair("Página de item", KB.item), pair("Pesquisa", KB.search)],
        note: "Cache do navegador vazia",
      },
    ],
    method: "DSpace 10.1, 48 700 itens, base de dados e Solr partilhados · metodologia e dados brutos",
    closing: {
      title: "Esta não é a minha última palavra",
      text: [
        "Um dia, o DSpace Turbo Frontend poderá ser reescrito em algo ainda mais rápido. Não se trata de uma tecnologia em particular.",
        "É uma proposta de correção de um único pressuposto: as páginas públicas de um repositório são mais bem preparadas no servidor do que montadas no navegador. Tudo o resto fica tal como os autores do DSpace o conceberam, com todo o respeito pelo seu trabalho: a mesma base de dados, o mesmo Solr, o mesmo DSpace por baixo.",
      ],
    },
  },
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
