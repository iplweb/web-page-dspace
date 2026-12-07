import type { Content } from "../content"

export const meta = {
  title: "DSpace Turbo Frontend: uma interface rápida para o DSpace 10",
  description:
    "DSpace Turbo Frontend: a parte pública do DSpace 10 gerada no servidor (Django, HTMX), só de leitura, cache, compatibilidade e medições face ao dspace-angular.",
}

export const content: Content = {
  label: "Descrição técnica",
  h1: "DSpace Turbo Frontend",
  lead: "Uma interface rápida para a parte pública do DSpace 10, gerada inteiramente no servidor. Lê diretamente a base de dados PostgreSQL e o Solr do DSpace e mostra o que um leitor anónimo pode ver: páginas de itens e entidades, pesquisa, navegação, transferência de ficheiros, handles e endereços antigos. Tudo o resto fica na interface Angular padrão, a que o Turbo chama painel.",
  status:
    "Versão experimental. Desenvolvida e testada com o DSpace 10.1 e os dados de demonstração oficiais; ainda não está em produção em lado nenhum.",
  github: "Código no GitHub",
  book: "Agendar reunião",
  close: "Fechar",
  why: {
    title: "Porque existe",
    angular: {
      title: "dspace-angular",
      items: [
        "Ao abrir a página de um item, o navegador descarrega cerca de 1–1,6 MB em 55–90 pedidos.",
        "O conteúdo aparece ao fim de cerca de um segundo, depois de a aplicação arrancar.",
        "As páginas de pesquisa e navegação chegam do servidor como uma estrutura vazia (cerca de 1 KB). Os motores de pesquisa não veem resultados enquanto não executarem JavaScript.",
      ],
    },
    turbo: {
      title: "DSpace Turbo Frontend",
      items: [
        "Uma página HTML de poucos KB por cada vista.",
        "Não há nenhum framework para arrancar no navegador; o conteúdo já está no HTML.",
        "Os motores de pesquisa e os harvesters recebem o conteúdo de imediato, e o site funciona também sem JavaScript.",
      ],
    },
  },
  arch: {
    title: "Arquitetura",
    lead: "O Turbo fica à frente do mesmo DSpace que o Angular e usa os mesmos dados. Não é preciso alterar nem copiar nada no DSpace.",
    browser: "Leitor",
    turbo: "DSpace Turbo Frontend",
    turboNote: "Django · páginas públicas",
    panel: "Painel (dspace-angular)",
    panelNote: "início de sessão, depósito, administração",
    stores: [
      { name: "PostgreSQL", note: "função só de leitura" },
      { name: "Solr", note: "núcleo search, a mesma configuração de discovery" },
      { name: "REST API", note: "ficheiros, estatísticas de visualizações, Signposting" },
    ],
  },
  sections: [
    {
      title: "Tecnologias",
      items: [
        "Python 3.14, Django 5.2, gunicorn e psycopg 3.",
        "HTMX (cerca de 14 KB comprimido) é o único script: mudar uma faceta ou uma página de resultados substitui apenas os resultados, e o mesmo URL sem HTMX devolve a página completa.",
        "Uma única folha de estilos própria, sem Bootstrap. Sem bundler e sem Node em tempo de execução.",
        "Cerca de 3700 linhas de Python. Um único módulo (widocznosc.py) decide o que um leitor anónimo pode ver, pelo que pode ser auditado na íntegra.",
      ],
    },
    {
      title: "Acesso aos dados",
      items: [
        "O Turbo liga-se ao PostgreSQL com uma função só de leitura e, além disso, a sessão é forçada a só de leitura. No ambiente Docker liga-se apenas através de um socket Unix.",
        "Não tem migrações de ORM e nunca escreve na base de dados do DSpace.",
        "A pesquisa e a navegação consultam o núcleo search do Solr com a mesma configuração de discovery que o DSpace.",
        "A REST API do DSpace é usada apenas para a transferência de ficheiros, as estatísticas de visualizações e os cabeçalhos Signposting, nunca para gerar uma página.",
      ],
    },
    {
      title: "Uma cache que sabe quando está desatualizada",
      text: "O Turbo não tem utilizadores com sessão iniciada, por isso cada página é igual para todos os leitores (só muda o idioma). É o caso ideal para guardar em cache a resposta HTTP completa. Contudo, a cache integrada do Django só expira por tempo, pelo que o Turbo constrói chaves que se desatualizam sozinhas:",
      items: [
        "Página de item: caminho, idioma, data da última alteração do item e data do dia (um embargo termina à meia-noite). Verificá-lo é uma única consulta por chave primária, cerca de 0,1 ms.",
        "Pesquisa, navegação, página inicial: caminho, query string completa, idioma e uma «geração», ou seja, a data da alteração mais recente em todo o repositório, recalculada em segundo plano a cada 30–60 s. Qualquer alteração no repositório atualiza as listas em menos de um minuto, sem quaisquer hooks no DSpace.",
        "Redis partilhado por todos os processos do gunicorn. Os fragmentos HTMX são guardados em cache separadamente (Vary: HX-Request).",
        "ETag e Last-Modified, pelo que voltar a uma página é uma resposta 304 sem corpo.",
        "As visualizações são comunicadas às estatísticas do DSpace mesmo quando a página vem da cache.",
      ],
    },
    {
      title: "Compatibilidade com o DSpace padrão",
      items: [
        "Os mesmos URL públicos que o dspace-angular: /items/…, /entities/…, /search, /browse/…, /handle/…, /bitstreams/…/download e as ligações antigas /bitstream/handle/…. Dos 59 URL retirados das rotas do Angular, 56 terminam da mesma forma; 3 diferem de propósito: por exemplo, o Turbo devolve um verdadeiro 404 onde o Angular devolve 200 com uma mensagem de erro.",
        "Os testes comparam o Turbo com a REST API do DSpace: metadados de cada item público, os seus ficheiros, comunidades e coleções; resultados de pesquisa, a sua ordem e facetas; índices de navegação; visibilidade de itens sob embargo, de acesso restrito, retirados e não visíveis na pesquisa.",
        "As visualizações chegam às estatísticas do DSpace tal como a partir do Angular, com o IP real do leitor, pelo que o DSpace continua a filtrar os robôs.",
        "Meta tags do Google Scholar mapeadas como no Angular, e cabeçalhos Signposting.",
        "Um servidor de handles opcional cujas respostas coincidem byte a byte com as do servidor da CNRI.",
        "Aparência a partir das mesmas definições que o Angular: 16 estilos prontos, modo escuro, tipos de letra alojados localmente, esquemas do cabeçalho, da página inicial e das páginas de item. O CSS personalizado escrito para a marcação do Angular não é aplicado.",
        "Inglês e polaco, escolhidos como no dspace-angular; as etiquetas das facetas e da ordenação coincidem com as do Angular.",
      ],
    },
    {
      title: "O que fica no Angular",
      text: "Tudo o que altera dados: início de sessão, depósito e edição de itens, workflow e administração, pedido de cópia e formulário de comentários. O Turbo responde a esses URL com um redirecionamento para o mesmo caminho no painel (panel.<domínio>). Os editores continuam a trabalhar no Angular como até aqui; os leitores apenas notam que as páginas públicas carregam mais depressa. Esta divisão é a forma como funciona hoje e pode mudar.",
    },
  ],
  bench: {
    title: "Medições",
    lead: "Dados de demonstração do DSpace 10.1 multiplicados por 100: 48 700 itens, 712 000 valores de metadados, 74 100 relações. Ambas as interfaces sobre o mesmo backend, Solr e PostgreSQL 17, numa única máquina. Medido a 7 de dezembro de 2026.",
    head: ["Página", "Turbo", "Angular", "Turbo: pedidos / KB", "Angular: pedidos / KB"],
    rows: [
      ["Página inicial", 43, 396, "13 / 74", "56 / 1348"],
      ["Página de item", 47, 399, "4 / 73", "58 / 1169"],
      ["Pessoa com 190 publicações", 43, 476, "2 / 68", "86 / 1349"],
      ["Pesquisa «dengue» (11 300 resultados)", 52, 1042, "2 / 70", "85 / 1392"],
      ["Pesquisa, página 40", 52, 924, "8 / 73", "86 / 1214"],
      ["Pesquisa com faceta de assunto", 56, 955, "22 / 76", "84 / 1408"],
      ["Navegação por título, página 50", 47, 914, "2 / 67", "55 / 1124"],
    ],
    tpTitle: "Débito do servidor, página de item (8 clientes em simultâneo, salvo indicação em contrário)",
    tpHead: ["", "pedidos/s", "mediana"],
    tpRows: [
      ["Turbo com cache de páginas (própria de cada processo)", "8450", "1 ms"],
      ["Turbo com cache de páginas em memcached (partilhada pelos processos)", "6074", "1 ms"],
      ["Turbo + motor em Rust, cache de páginas em memcached", "39 760", "< 1 ms"],
      ["Turbo + motor em Rust, memcached, 32 clientes", "40 068", "1 ms"],
      ["Turbo com cache de páginas, 32 processos e 32 clientes", "17 300", "2 ms"],
      ["Turbo sem cache", "1209", "7 ms"],
      ["Turbo sem cache, 32 processos e 32 clientes", "4328", "7 ms"],
      ["Angular SSR, leitor comum (sem cache por omissão)", "7", "1052 ms"],
      ["Angular SSR, Googlebot (cache para robôs)", "769", "10 ms"],
      ["Como um robô: Turbo, cada um dos 48 700 itens uma vez, cache vazia", "721", "11 ms"],
      ["Como um robô: Turbo + motor em Rust, cada um dos 48 700 itens uma vez, cache vazia", "794", "10 ms"],
      ["Como um robô: Turbo, 32 processos e 32 clientes", "1159", "27 ms"],
      ["Como um robô: Turbo + motor em Rust, 32 processos e 32 clientes (percentil 95: 153 ms)", "861", "11 ms"],
      ["Como um robô: Angular SSR, 2000 itens aleatórios, uma vez cada (Googlebot)", "4,5", "1807 ms"],
    ],
    tpNote: "O Angular gera as páginas de pesquisa e navegação apenas no navegador (o servidor envia uma estrutura vazia de 1 KB), pelo que não constam da tabela de débito. O motor em Rust é opcional e fica à frente do Python: serve ele próprio as páginas de itens a partir da cache de páginas (Redis ou memcached) e passa tudo o resto, e cada falha de cache, ao Turbo. Tem um custo: as páginas que não serve ele próprio (início, pesquisa) ficam 6–26 % mais lentas através dele, uma falha de cache custa cerca de 0,2 ms e um robô com 32 clientes obtém menos 29–38 % de páginas por segundo, com uma longa cauda de latência (causa ainda desconhecida).",
    method:
      "Tempo até ao conteúdo: Chromium com a cache do navegador vazia em cada carregamento, mediana de 5 medições; o cronómetro para quando o título do item, o primeiro resultado ou a primeira entrada ficam visíveis. O Turbo fica aqui mais lento do que na medição de 6 de dezembro (22–27 ms): a versão de 6 de dezembro, medida hoje com o mesmo navegador, dá 35–36 ms, pelo que a maior parte da diferença é o ambiente de teste e o resto, uma página mais pesada (o CSS do tema visual vai dentro da página). Débito: ApacheBench com gzip; Turbo 5000 pedidos, média de duas execuções, Angular 400 pedidos; o Turbo corre em gunicorn com 4 processos, salvo indicação de 32. «Como um robô»: cada item uma vez, por ordem aleatória, com a cache vazia e o User-Agent do Googlebot. Carga da máquina (32 threads) no início das medições: 1,2–7,6. Os scripts, o SQL que multiplica os dados e os resultados brutos estão no repositório, para que qualquer pessoa possa repetir a medição.",
  },
  run: {
    title: "Como executar",
    text: "É necessário um DSpace 10 em funcionamento cuja base de dados, Solr e REST API sejam acessíveis a partir do local onde o Turbo é executado.",
    code: `uv sync
make web-configure   # definições no navegador, escreve o .env
make rola            # função PostgreSQL só de leitura
make serwer          # gunicorn, 4 processos`,
    docker:
      "No ambiente dspace-iplweb, o Turbo é acrescentado como mais um serviço do Docker Compose: partilha o socket do PostgreSQL e torna o pg_hba.conf mais restritivo. O domínio principal vai para o Turbo e panel.<domínio> para o Angular.",
  },
  closing: {
    title: "Esta não é a minha última palavra",
    text: [
      "Um dia, o DSpace Turbo Frontend poderá ser reescrito em algo ainda mais rápido. Não se trata de uma tecnologia em particular.",
      "É uma proposta de correção de um único pressuposto: as páginas públicas de um repositório são mais bem preparadas no servidor do que montadas no navegador. Tudo o resto fica tal como os autores do DSpace o conceberam, com todo o respeito pelo seu trabalho: a mesma base de dados, o mesmo Solr, o mesmo DSpace por baixo.",
    ],
  },
}
