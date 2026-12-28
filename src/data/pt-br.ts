import type { Dictionary } from "./en";

export const ptBr: Dictionary = {
  meta: {
    title: "Engenheiro de Software",
    description:
      "Richard Schmidt é engenheiro de software com mais de 5 anos na Lenovo P&D, com foco em TypeScript, arquitetura no cliente, performance web e integração de APIs.",
  },
  nav: {
    work: "Projetos",
    experience: "Experiência",
    about: "Sobre",
    contact: "Contato",
    resume: "Baixar currículo",
    menu: "Menu",
    skip: "Pular para o conteúdo",
    language: "Mudar para inglês",
    theme: "Alternar tema de cores",
  },
  hero: {
    intro:
      "Desenvolvo e modernizo aplicações web na Lenovo P&D. Trabalho principalmente com TypeScript, da arquitetura no navegador à renderização no servidor e à integração de APIs, com atenção à performance.",
    location: "Indaiatuba, Brasil",
    availability: "Disponível para mudança",
    work: "Ver projetos",
    contact: "Contato",
    role: "Engenheiro de Software",
  },
  work: {
    title: "Projetos selecionados",
    caseStudy: "Ler estudo de caso",
    repository: "Ver código no GitHub",
    progress: "Em desenvolvimento",
    benchmark:
      "Benchmark Bundlers é uma estrutura de benchmarks para ferramentas frontend no Windows. Trilhas separadas de SPA e Next.js preservam o contexto das comparações. Os resultados publicados são parciais; não há uma ferramenta vencedora declarada.",
    privateProject: "Projeto privado",
    sharePoint:
      "Desenvolvi um servidor MCP privado com Microsoft Graph para consultar normas internas do SharePoint pelo ChatGPT e acessar os documentos originais por meio de links nas respostas.",
  },
  experience: {
    title: "Engenharia na Lenovo P&D",
    tenure: "Lenovo P&D · Desde julho de 2021",
    roleTitles: [
      "Engenheiro de Software II",
      "Engenheiro de Software I",
      "Estagiário de Engenharia de Software",
    ],
    roles: [
      "Desenvolvi funcionalidades em Next.js para Service Central, QR Code Scan e SkillMatrix. Integrei APIs REST via BFF, adicionei suporte offline e melhorei a responsividade com otimização de bundles e renderização no servidor. Na ausência da liderança, coordenei sprints e decisões técnicas entre LATAM, EMEA e APAC.",
      "Desenvolvi funcionalidades de diagnóstico e mantive código web legado no Resolute. No Smart Remote Assistance, implementei o acesso pelo navegador a modelos de dispositivos, informações de BIOS e documentação técnica.",
      "Desenvolvi funcionalidades de diagnóstico pelo navegador no Smart Remote Assistance com TypeScript, Angular e Babylon.js.",
    ],
    projects: "Projetos na Lenovo",
    confidentiality:
      "Resumos limitados à finalidade pública dos produtos. Código, arquitetura e detalhes de implementação internos permanecem confidenciais.",
    contribution: "Atuei no projeto",
    imageAlts: {
      skillmatrix: "Área de trabalho do SkillMatrix com filtros de habilidades, níveis de proficiência e formulários de avaliação.",
      "service-central": "Painel de gerenciamento de chaves de licença do Service Central com filtros de centros de reparo e controles de alocação.",
      "qr-code-scan": "Relatório de diagnóstico do QR Code Scan com informações do dispositivo, solução de problemas, guias e consulta de peças.",
      resolute: "Painel do Resolute com navegação, notas de atualização de software e mapa global de controle.",
      sra: "Tela inicial do Smart Remote Assistance com as categorias de dispositivos Consumer e Commercial.",
    },
    items: {
      skillmatrix:
        "Plataforma para colaboradores mapearem habilidades, acompanharem seu desenvolvimento e compartilharem os projetos em que atuam.",
      "service-central":
        "Plataforma web para gerenciar chaves de licença do Windows em dispositivos Lenovo.",
      "qr-code-scan":
        "Conecta resultados de diagnósticos de hardware a guias de reparo, busca de peças e suporte conforme a garantia, por meio de QR codes.",
      resolute:
        "Organiza ferramentas de diagnóstico para apoiar equipes técnicas e de gestão em mercados globais.",
      sra: "Oferece a técnicos acesso pelo navegador a modelos 3D de dispositivos, informações de BIOS e documentação oficial.",
    },
  },
  expertise: {
    title: "Áreas de atuação",
    items: [
      {
        title: "Arquitetura no cliente",
        text: "Desenvolvo e modernizo aplicações em TypeScript, com atenção a como as interfaces consultam, armazenam em cache e atualizam dados.",
        tools: "TypeScript · React · Next.js · Angular · Tailwind CSS",
        proof: "Veja o estado de servidor na prática",
        slug: "tanstack-query-control-room",
      },
      {
        title: "Performance web",
        text: "Investigo lentidão no carregamento e nas interações, escolho o que renderizar no servidor e movo tarefas pesadas para fora da thread principal.",
        tools: "Core Web Vitals · SSR · Otimização de bundles · Web Workers · PWA",
        proof: "Explore a ferramenta de performance",
        slug: "core-web-vitals-playground",
      },
      {
        title: "APIs e integrações",
        text: "Conecto aplicações web a APIs e dados, de camadas BFF a ferramentas para visualizar repositórios e consultar documentos.",
        tools:
          "Node.js · NestJS · REST · BFF · PostgreSQL · MongoDB · SQLite · MCP · AI SDK",
        proof: "Explore a visualização de arquitetura",
        slug: "archlens",
      },
    ],
  },
  about: {
    title: "Sobre Richard",
    text: "Moro em Indaiatuba, São Paulo, e desenvolvo aplicações web para mercados globais na Lenovo P&D há mais de 5 anos. Colaboro com equipes na América do Norte, América Latina, Europa, Oriente Médio, África e Ásia-Pacífico. Nos meus projetos pessoais, crio ferramentas para investigar a performance de sites e entender a arquitetura de software.",
    education: "Formação",
    degree: "Tecnólogo em Sistemas para Internet",
    school: "Centro Universitário FAM · São Paulo, Brasil",
    dates: "Janeiro de 2021 – Julho de 2023",
    languages: "Idiomas",
    languageText:
      "Inglês — Proficiência profissional completa\nPortuguês — Nativo",
  },
  contact: {
    title: "Vamos conversar sobre\na sua equipe de engenharia",
    text: "Aberto a oportunidades de engenharia no exterior. Se meu trabalho fizer sentido para a sua equipe, vamos conversar.",
    email: "Envie um e-mail",
    location: "Indaiatuba, São Paulo, Brasil · Disponível para mudança",
  },
  footer: {
    note: "Engenharia de software · Indaiatuba, Brasil",
    top: "Voltar ao topo",
  },
  notFound: {
    title: "Página não encontrada",
    description: "O projeto ou a página que você procura não está aqui.",
    back: "Voltar ao portfólio",
    otherLanguage: "View portfolio in English",
  },
  study: {
    back: "Todos os projetos",
    problem: "O problema",
    approach: "A abordagem",
    architecture: "Como tudo se conecta",
    decisions: "Decisões e concessões",
    status: "Estado atual",
    sources: "Explore a implementação",
    sourceNote:
      "As notas acima se baseiam nestes arquivos públicos. As funcionalidades não representam garantias de produção ou de performance.",
    next: "Próximo projeto",
    flowLabel: "Fluxo da arquitetura, em ordem",
  },
  projects: {
    "core-web-vitals-playground": {
      imageAlt: "Página inicial do Core Web Vitals Playground com campo para análise de sites, métricas de laboratório, dados de campo e dicas práticas.",
      category: "Performance web",
      description:
        "Compare relatórios de performance de sites e use o Fix Impact Estimator para priorizar o que investigar.",
      problem:
        "Relatórios de performance têm muitas métricas, mas transformá-las em uma investigação útil exige contexto. O projeto reúne resultados do PageSpeed Insights, comparações e sugestões de diagnóstico em uma interface.",
      approach:
        "Um endpoint Next.js consulta o Google PageSpeed Insights pelo servidor. Quando disponível, um worker processa o relatório no navegador. A interface apresenta métricas de laboratório, dados CrUX disponíveis, comparações e estimativas heurísticas de impacto das correções.",
      flow: [
        "URL do site",
        "API Next.js",
        "PageSpeed Insights",
        "Worker de relatórios",
        "Resultados e comparação",
      ],
      decisions: [
        {
          title: "Credenciais no servidor",
          text: "A chave do PageSpeed fica no endpoint Next.js, não no navegador. A escolha adiciona uma dependência de serviço externo e de sua cota de uso.",
        },
        {
          title: "Separar processamento e apresentação",
          text: "O processamento prioriza um worker para não ocupar a thread da interface quando há suporte. Se o worker falhar, o processamento ocorre na thread principal.",
        },
        {
          title: "Compartilhar sem banco de dados",
          text: "URLs comprimidas armazenam resultados e sugestões. Evitam infraestrutura de persistência, mas omitem auditorias brutas e algumas visualizações detalhadas, além de terem limites de tamanho.",
        },
      ],
      status:
        "Ferramenta pessoal com modo de comparação e Fix Impact Estimator. As estimativas são heurísticas, não melhorias medidas. A disponibilidade dos dados depende do PageSpeed Insights e do CrUX; auditorias ausentes exigem cuidado na interpretação.",
    },
    archlens: {
      imageAlt: "Página inicial do ArchLens com campo de repositório e visão geral do fluxo de análise de arquitetura.",
      category: "Arquitetura e IA",
      description:
        "Explore as dependências de um repositório em um grafo interativo, com análise opcional por IA.",
      problem:
        "Entender um repositório desconhecido exige seguir imports, identificar módulos centrais e separar evidências de interpretação. O ArchLens reúne esses sinais em um grafo interativo e uma visão de análise.",
      approach:
        "O servidor busca uma amostra limitada de arquivos no GitHub, extrai imports, constrói um grafo de dependências e calcula pontuações heurísticas. Uma análise opcional do Gemini, com saída estruturada, acrescenta interpretação aos resultados determinísticos.",
      flow: [
        "Repositório GitHub",
        "Amostragem de código",
        "Grafo de imports",
        "Heurísticas e IA opcional",
        "Visualização interativa",
      ],
      decisions: [
        {
          title: "Limitar o escopo da análise",
          text: "A busca de código tem limites e ocorre em lotes para controlar o trabalho. Repositórios maiores geram uma visão por amostragem, não um mapa completo.",
        },
        {
          title: "Parser leve, limites explícitos",
          text: "A extração por expressões regulares evita ferramentas de compilador, mas não tem a mesma precisão. A resolução de aliases usa convenções fixas em vez de ler todas as configurações do projeto.",
        },
        {
          title: "IA como camada opcional",
          text: "O grafo e as heurísticas funcionam sem o modelo. A IA recebe dados derivados, não o código completo; suas conclusões herdam os limites da amostra.",
        },
      ],
      status:
        "Projeto pessoal de análise de repositórios com visualização interativa de dependências. Pontuações de arquitetura são fórmulas heurísticas, não medidas de manutenibilidade ou escalabilidade. Cobertura de repositórios grandes e limitação de requisições em memória são restrições explícitas.",
    },
    "tanstack-query-control-room": {
      imageAlt: "TanStack Query Control Room exibindo um cenário de ciclo de vida de consultas, inspetor de cache e linha do tempo de eventos.",
      category: "Estado de servidor",
      description:
        "Veja o que o cache faz e por quê. Um ambiente prático para explorar TanStack Query.",
      problem:
        "Cache, revalidação, novas tentativas e atualizações otimistas são difíceis de entender quando seus efeitos ficam invisíveis. Este ambiente permite inspecionar o comportamento real do TanStack Query em condições controladas.",
      approach:
        "Demonstrações React usam hooks reais de queries e mutations com uma API instrumentada em memória. Latência e falhas com sementes reproduzíveis criam cenários controlados, enquanto eventos de cache e requisições alimentam inspetores e uma linha do tempo.",
      flow: [
        "Cenário interativo",
        "TanStack Query",
        "API simulada",
        "Eventos de cache e rede",
        "Linha do tempo e inspetores",
      ],
      decisions: [
        {
          title: "Cache real, transporte simulado",
          text: "A própria biblioteca controla as queries, não uma recriação do cache. A rede é sintética; as demonstrações não medem a performance de um backend real.",
        },
        {
          title: "Histórico de eventos limitado",
          text: "A linha do tempo mantém um histórico recente limitado para evitar crescimento indefinido. Eventos antigos são descartados; a pausa não armazena eventos futuros.",
        },
        {
          title: "Rollback observável",
          text: "Atualizações otimistas de detalhes preservam os dados anteriores, restauram em caso de erro e invalidam ao concluir. O exemplo não sincroniza todas as possíveis representações em listas.",
        },
      ],
      status:
        "Doze experimentos cobrem cache, atualização, novas tentativas, paginação, queries dependentes, prefetch, atualizações otimistas e pausa/retomada offline. Os dados ficam em memória; o cenário offline não é uma fila persistente de mutations.",
    },
    "vision-lab": {
      imageAlt: "VISION-LAB identificando um notebook em uma cena 3D interativa com uma caixa de detecção.",
      category: "IA e 3D no navegador",
      description:
        "Uma cena 3D ao vivo encontra a detecção de objetos, inteiramente no navegador.",
      problem:
        "Renderização 3D interativa e inferência de aprendizado de máquina disputam recursos do navegador. O VISION-LAB explora como conectá-las mantendo as cargas de trabalho separadas.",
      approach:
        "O Babylon.js renderiza um modelo padrão ou enviado pelo usuário. Capturas reduzidas são transferidas para um worker via ImageBitmap. O Transformers.js executa um detector pré-treinado e devolve caixas de detecção para uma camada sobre a cena.",
      flow: [
        "Cena Babylon.js",
        "Captura reduzida",
        "Worker de inferência",
        "WebGPU / WASM",
        "Camada de detecções",
      ],
      decisions: [
        {
          title: "Uma inferência por vez",
          text: "Inferência única e um intervalo mínimo evitam o acúmulo de trabalho. Imagens menores reduzem a carga, mas podem perder detalhes importantes para a detecção.",
        },
        {
          title: "Alternativa prática de execução",
          text: "O worker tenta WebGPU com fp32, depois WASM com q8. A compatibilidade aumenta, mas precisão e comportamento variam; não há alegação de acurácia comparativa.",
        },
        {
          title: "Renderização pensada para captura",
          text: "Preservar o buffer permite capturar pixels. Resolução fixa e mapas de sombra calculados uma vez reduzem trabalho repetido, em troca de nitidez em telas de alta densidade e sombras dinâmicas.",
        },
      ],
      status:
        "Experimento com upload de modelos, controle de confiança, navegação orbital e sobreposição de detecções. Detecta objetos em capturas 2D, não a semântica das malhas 3D. Exige download inicial de modelos e suporte do navegador; não há benchmark de acurácia ou latência declarado.",
    },
    "xbox-menu": {
      imageAlt: "Xbox Menu no Windows, com uma esfera verde luminosa e a opção Memory selecionada no painel.",
      category: "Web e desktop",
      description:
        "Uma recriação do painel do Xbox original para navegador e Windows, com navegação por teclado e controle.",
      problem:
        "Recriar o painel exigiu preservar a sensação de navegar com um controle e fazer com que as mesmas telas também funcionassem com teclado e mouse.",
      approach:
        "O navegador e o aplicativo para Windows compartilham o painel em TypeScript. O Three.js renderiza o fundo animado atrás dos controles em HTML. O navegador cuida do próprio armazenamento e da seleção de arquivos; no Windows, Tauri e Rust cuidam do armazenamento local, da entrada do controle e do acesso aos arquivos de áudio selecionados.",
      flow: [
        "Teclado, mouse ou controle",
        "Entrada do painel",
        "Estado da tela e do foco",
        "Controles HTML e fundo 3D",
      ],
      decisions: [
        {
          title: "Restaurar o foco ao voltar",
          text: "Ao voltar para a tela anterior, o foco retorna à opção que abriu a tela, permitindo retomar a navegação de onde ela parou.",
        },
        {
          title: "Separar os controles da cena 3D",
          text: "O canvas é decorativo. Quando a renderização 3D não está disponível, o painel mantém os controles em HTML e usa CSS e imagens estáticas.",
        },
        {
          title: "Manter os arquivos no dispositivo",
          text: "O navegador guarda preferências e alterações nos jogos salvos de exemplo e toca as músicas selecionadas durante a sessão. O aplicativo para Windows guarda referências às faixas sem copiar os arquivos de áudio.",
        },
      ],
      status:
        "A demonstração online inclui jogos salvos de exemplo, reprodução de músicas locais e configurações do painel. O repositório traz instruções para compilar o aplicativo para Windows. O Xbox Live permanece offline.",
    },
  },
};
