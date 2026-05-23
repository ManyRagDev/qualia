import { AITool, DiagnosticInput } from "./types";

export const AI_TOOLS_DATABASE: AITool[] = [
  {
    id: "chatgpt",
    name: "ChatGPT (GPT-4o)",
    category: "text",
    description: "A IA mais famosa do mundo, desenvolvida pela OpenAI. Excelente para escrita, brainstorming de ideias, explicações lógicas e suporte geral.",
    whyChoose: "Melhor para conversações naturais gerais, criação rápida de roteiros, resumos inteligentes e consultas de conhecimento geral.",
    priceModel: "Freemium",
    priceDetails: "Grátis com limites diários no modelo GPT-4o mais recente. Versão Plus custa R$100 (~$20 USD/mês).",
    strength: "Altamente versátil, ótima criatividade, aceita uploads de arquivos longos no plano gratuito.",
    weakness: "Informações recentes podem requerer navegação web lenta.",
    link: "https://chatgpt.com",
    isPopular: true,
    keyFeatures: ["Navegação na Web", "Análise de arquivos", "Geração de imagens DALL-E", "Memória de histórico"]
  },
  {
    id: "claude",
    name: "Claude 3.5 Sonnet",
    category: "text",
    description: "Considerada por muitos a inteligência artificial de texto mais nítida, precisa e humana da atualidade, criada pela Anthropic.",
    whyChoose: "Análise profunda de documentos extremamente longos, redação sofisticada com tom de voz natural e excelente compreensão de nuances.",
    priceModel: "Freemium",
    priceDetails: "Grátis com limites de mensagens restritos. Claude Pro custa $20/mês.",
    strength: "Linguagem incrivelmente elegante e fluida, raciocínio lógico fora de série e excelente leitura de documentos complexos.",
    weakness: "Modelo grátis gasta as mensagens disponíveis muito rápido.",
    link: "https://claude.ai",
    isPopular: true,
    keyFeatures: ["Visualização de código (Artifacts)", "Análise de arquivos gigantes", "Raciocínio lógico de ponta"]
  },
  {
    id: "gemini",
    name: "Google Gemini 1.5 Pro",
    category: "text",
    description: "A IA do Google integrada profundamente com as ferramentas do ecossistema e dona do maior campo de contexto do mercado.",
    whyChoose: "Leitura de livros inteiros ou horas de vídeos de uma vez só. Excelente para conectar com Google Workspace (Gmail, Drive, Docs).",
    priceModel: "Freemium",
    priceDetails: "Grátis. Plano Advanced custa R$96,90/mês com 2TB de armazenamento incluído.",
    strength: "Campo de contexto de até 2 milhões de tokens (lê arquivos massivos), integração nativa com o ecossistema Google.",
    weakness: "Às vezes pode se perder em instruções excessivamente longas.",
    link: "https://gemini.google.com",
    isPopular: true,
    keyFeatures: ["Busca no Google em tempo real", "Upload de vídeos inteiros", "Integração Workspace"]
  },
  {
    id: "deepseek",
    name: "DeepSeek V3 / R1",
    category: "text",
    description: "IA open-source com raciocínio focado em matemática, ciências e codificação complexa.",
    whyChoose: "Raciocínio avançado por custo extremamente baixo ou gratuito, gerando respostas altamente densas em conhecimento.",
    priceModel: "Free",
    priceDetails: "Grátis na web ou aplicativo.",
    strength: "Pensamento estruturado em etapas (Chain of Thought), excelente desempenho científico.",
    weakness: "Instável por picos de tráfego, interface web básica.",
    link: "https://chat.deepseek.com",
    isPopular: true,
    keyFeatures: ["Janela de Pensamento (Deep R1)", "Super otimizado para Programação", "Código aberto"]
  },
  {
    id: "perplexity",
    name: "Perplexity AI",
    category: "productivity",
    description: "O motor de buscas definitivo alimentado por IA que responde perguntas citando as fontes da web de forma transparente.",
    whyChoose: "Pesquisar rapidamente notícias recentes, fazer relatórios com fontes fidedignas e substituir buscadores tradicionais.",
    priceModel: "Freemium",
    priceDetails: "Buscas grátis ilimitadas. Versão Pro custa $20/mês com modelos poderosos de suporte.",
    strength: "Cita as fontes exatas de cada parágrafo de resposta, reduz drasticamente mentiras (alucinações).",
    weakness: "Menos criativo para tarefas puras de geração de ficção.",
    link: "https://perplexity.ai",
    isPopular: true,
    keyFeatures: ["Busca com filtros de tempo", "Citação de links", "Copiloto inteligente"]
  },
  {
    id: "cursor",
    name: "Cursor Editor",
    category: "code",
    description: "Um editor de código completo construído como uma cópia do VS Code, mas projetado do zero para trabalhar junto com IAs.",
    whyChoose: "Editar arquivos de programação de sistemas inteiros de uma vez simplesmente pedindo no terminal do editor.",
    priceModel: "Freemium",
    priceDetails: "Grátis por 50 buscas premium. Plano pro de $20/mês.",
    strength: "Lê todo o repositório na máquina, cria commits automáticos e conserta erros de build com um clique.",
    weakness: "Exige que você saiba o básico de programação para rodar o código.",
    link: "https://cursor.com",
    isPopular: true,
    keyFeatures: ["Indexação de projeto local", "Chat interativo lado a lado", "Autopreenchimento de código"]
  },
  {
    id: "v0",
    name: "v0 by Vercel",
    category: "code",
    description: "Gere interfaces web, componentes de UI e aplicativos funcionais completos em React e Tailwind CSS solicitando por texto simples.",
    whyChoose: "Prototipar telas lindas de websites, copiar e colar o código direto no seu projeto ou baixar o design pronto.",
    priceModel: "Freemium",
    priceDetails: "Créditos grátis diários. Plano Pro por $20/mês.",
    strength: "Visualizações impressionantes de alta fidelidade visual, integração perfeita com frameworks modernos.",
    weakness: "Focado quase que exclusivamente em front-end da web.",
    link: "https://v0.dev",
    isPopular: true,
    keyFeatures: ["Geração de React/Tailwind", "Live Preview interativo", "Import de designs do Figma"]
  },
  {
    id: "copilot",
    name: "GitHub Copilot",
    category: "code",
    description: "O assistente de código oficial integrado diretamente nas IDEs favoritas de programadores.",
    whyChoose: "Completar linhas de código tediosas no teclado enquanto você digita no VS Code ou IntelliJ.",
    priceModel: "Paid",
    priceDetails: "Geralmente $10/mês, gratuito para estudantes qualificados.",
    strength: "Autocompleta de forma inteligente, extremamente rápida, conhece milhões de bibliotecas.",
    weakness: "Não possui preview gráfico nativo de telas como o v0.",
    link: "https://github.com/features/copilot",
    keyFeatures: ["Autorespostas direto no editor", "Interação inline com comando", "Suporte a dezenas de IDEs"]
  },
  {
    id: "midjourney",
    name: "Midjourney",
    category: "image",
    description: "A IA de geração de fotos mais avançada e esteticamente deslumbrante do mundo, acessível agora por aplicativo web e Discord.",
    whyChoose: "Imagens com qualidade cinematográfica superando fotógrafos reais, renders 3D realistas, logos épicas e obras de arte digitais.",
    priceModel: "Paid",
    priceDetails: "Planos a partir de $10/mês. Não possui mais teste gratuito contínuo.",
    strength: "Visual deslumbrante incomparável, realismo de pele e iluminação ultra-fidelidade.",
    weakness: "Funciona primariamente por comandos mais complexos, não acompanha plano grátis eterno.",
    link: "https://midjourney.com",
    isPopular: true,
    keyFeatures: ["Refinamentos incríveis", "Variação estilosa regional", "Interface web dedicada"]
  },
  {
    id: "dalle3",
    name: "DALL-E 3 (OpenAI)",
    category: "image",
    description: "IA de criação visual integrada nativamente dentro do ChatGPT, excelente em entender exatamente conceitos de texto complexos.",
    whyChoose: "Fazer ilustrações que incluem palavras ou frases legíveis perfeitamente escritas na imagem.",
    priceModel: "Freemium",
    priceDetails: "Incluída no ChatGPT Plus ou usável gratuitamente com tokens diários no Copilot Designer.",
    strength: "Compreensão de instruções incrível, render de texto em placas e logotipos.",
    weakness: "As imagens às vezes parecem um pouco 'plastificadas' digitalmente comparadas ao Midjourney.",
    link: "https://chatgpt.com",
    keyFeatures: ["Alimentado pelo ChatGPT para criar prompts", "Geração de texto em placas", "Estilos variados de desenho"]
  },
  {
    id: "recraft",
    name: "Recraft AI",
    category: "image",
    description: "Melhor IA para designers profissionais produzirem ilustrações vetoriais (.SVG), ícones consistentes, designs de embalagens e paletas de cores.",
    whyChoose: "Gerar arte totalmente editável e limpa para cartões de visita, sites e aplicativos com consistência de marca.",
    priceModel: "Freemium",
    priceDetails: "Grátis com créditos comunitários. Opções premium para privacidade.",
    strength: "Exporta para arquivo de vetor puro (não pixeliza), controle fino de paletas de cor específicas.",
    weakness: "Curva de aprendizado ligeiramente maior pela quantidade de painéis profissionais.",
    link: "https://recraft.ai",
    keyFeatures: ["Vetorização SVG real", "Criação de sets de ícones idênticos", "Controle de marca corporativa"]
  },
  {
    id: "canva_ai",
    name: "Canva Pro AI Tools",
    category: "image",
    description: "Suíte integrada de ferramentas inteligentes (como Escrita mágica, Estúdio de criação, Expansão mágica e Remoção de fundos).",
    whyChoose: "Para pessoas que precisam criar posts rápidos de Instagram e marketing sem começar do zero.",
    priceModel: "Freemium",
    priceDetails: "Grátis, com recursos completos no Canva Pro por R$35/mês.",
    strength: "Interface arrasta-e-solta extremamente simples de usar, milhões de modelos prontos.",
    weakness: "Gerações mais genéricas de inteligência artificial profunda.",
    link: "https://canva.com",
    keyFeatures: ["Borracha mágica de fundo", "Geração de apresentações automáticas", "Expansão de imagem por arrasto"]
  },
  {
    id: "elevenlabs",
    name: "ElevenLabs",
    category: "audio",
    description: "A melhor e mais realista plataforma de geração de voz por inteligência artificial do planeta, capaz de dublar e clonar.",
    whyChoose: "Criar narrações humanas perfeitas sem nenhum sotaque robotizado, converter livros longos em áudio e clonar sua própria voz.",
    priceModel: "Freemium",
    priceDetails: "Grátis com limite generoso de caracteres mensais de voz padrão. Planos pagos desde $5/mês.",
    strength: "Entonação realista com pausas para respiração natural, dublagem que mantém a sua voz original em outros idiomas.",
    weakness: "Estouro de limite de caracteres grátis pode interromper a narração no meio da escrita.",
    link: "https://elevenlabs.io",
    isPopular: true,
    keyFeatures: ["Dublagem de vídeo automática", "Import de voz humana própria", "Biblioteca colaborativa de vozes"]
  },
  {
    id: "suno",
    name: "Suno AI",
    category: "audio",
    description: "Crie músicas completas, refinadas e em qualquer estilo musical com letra, instrumentação e vozes cantadas apenas sugerindo uma ideia.",
    whyChoose: "Criar presentes em forma de música de aniversário personalizada, melodias de marketing chiclete ou brincar de compositor musical.",
    priceModel: "Freemium",
    priceDetails: "Grátis prêmios diários (50 créditos). Planos pró de $10/mês.",
    strength: "Gera letras incríveis e composições completas cantadas em português do Brasil com ótima clareza.",
    weakness: "Gerações às vezes possuem leve ruído sintético no agudo das vozes.",
    link: "https://suno.com",
    isPopular: true,
    keyFeatures: ["Geração instrumental ou cantada", "Integração para estender músicas", "Letras automáticas inteligentes"]
  },
  {
    id: "udio",
    name: "Udio AI",
    category: "audio",
    description: "Principal rival do Suno, focado em alta fidelidade sonora e refinamento de estúdio digno de rádio profissional.",
    whyChoose: "Qualidade de áudio super limpa exigida por produtores reais de música, excelente harmonia musical e transições rítmicas.",
    priceModel: "Freemium",
    priceDetails: "Gratuito para experimentar no plano Beta básico.",
    strength: "Incrível estrutura musical, vozes cristalinas.",
    weakness: "Raciocina as instruções de forma por vezes menos flexível que o Suno em temas satíricos.",
    link: "https://udio.com",
    keyFeatures: ["Fidelidade estéreo perfeita", "Modos avançados de input de letra", "Corte de sessões de áudio"]
  },
  {
    id: "runway",
    name: "Runway Gen-3 Alpha",
    category: "video",
    description: "Uma IA fenomenal e líder global de geração cinematográfica de vídeos hiper-fotorrealistas através de textos ou imagens estáticas.",
    whyChoose: "Criar tomadas aéreas exuberantes de drone, animação física de fotos familiares ou efeitos visuais de ficção científica.",
    priceModel: "Freemium",
    priceDetails: "Créditos para experimentar de graça limitados à criação lenta. Plano Standard custa $15/mês.",
    strength: "Simulações físicas, movimentos de câmera tridimensionais (pan, zoom) de tirar o fôlego.",
    weakness: "Atropelamentos visuais podem ocorrer em interações de carros ou corpos humanos complexos.",
    link: "https://runwayml.com",
    isPopular: true,
    keyFeatures: ["Geração direta imagem-para-vídeo", "Pincel Direcional Fino", "Refinamento de quadros por segundo"]
  },
  {
    id: "luma",
    name: "Luma Dream Machine",
    category: "video",
    description: "Modelo potente de geração de vídeo focado em fluidez física real, gerando takes ultra rápidos de forma muito conveniente.",
    whyChoose: "Produzir takes rápidos de animação de marcas, criar visuais de ficção científica e transições suaves.",
    priceModel: "Freemium",
    priceDetails: "Plano grátis padrão disponível com fila de espera sob estresse.",
    strength: "Velocidade de renderização incrível para o mercado, movimentos de câmera consistentes.",
    weakness: "Limites em modelagens orgânicas de faces e dedos.",
    link: "https://lumalabs.ai/dream-machine",
    keyFeatures: ["Controles fáceis de câmera", "Geração ágil", "Interpolação de Keyframes"]
  },
  {
    id: "gamma",
    name: "Gamma App",
    category: "productivity",
    description: "Projete belas apresentações de slides, documentos diagramados ou páginas completas de site em instantes simplesmente dando um tema.",
    whyChoose: "Explicar ideias para clientes sem perder horas no PowerPoint. A IA cuida do design, do texto e das ilustrações elegantes.",
    priceModel: "Freemium",
    priceDetails: "Grátis 400 créditos grátis vitalícios. Assinatura Pro por $15/mês.",
    strength: "Estética limpa absurdamente moderna de bento box, exporta para PDF e PowerPoint facilmente.",
    weakness: "Modelos visuais pré-formatados podem se tornar repetitivos se dependentes de IA para tudo.",
    link: "https://gamma.app",
    isPopular: true,
    keyFeatures: ["Editor instantâneo de texto", "Arranjo visual automático", "Mídia livre de direitos integrada"]
  },
  {
    id: "notebooklm",
    name: "Google NotebookLM",
    category: "productivity",
    description: "O caderno de estudos inteligente do Google onde você joga PDFs, anotações e gravações para ter um tutor pessoal focado naqueles materiais.",
    whyChoose: "Estudar para concursos, organizar receitas, resumir livros e até gerar um podcast falado por dois locutores virtuais debatendo seus tópicos.",
    priceModel: "Free",
    priceDetails: "Inteiramente gratuito, patrocinado pela Google Labs.",
    strength: "Sem risco de inventar respostas estranhas pois pesquisa apenas no material carregado por você, gera áudios de podcast incrivelmente realistas.",
    weakness: "Apenas aceita as pastas de fontes e notas especificadas por você (não faz pesquisa web aberta geral).",
    link: "https://notebooklm.google",
    isPopular: true,
    keyFeatures: ["Geração de podcast em áudio", "Anotações com guias automáticos", "Zero alucinação por restrição de fonte"]
  }
];

// Helper search function to match query terms
export function searchToolsLocally(query: string, criteria?: Partial<DiagnosticInput>): AITool[] {
  const normalizedQuery = query.toLowerCase().trim();
  
  const results = AI_TOOLS_DATABASE.map(tool => {
    let score = 0;
    
    // Exact name match
    if (tool.name.toLowerCase().includes(normalizedQuery)) {
      score += 40;
    }
    
    // Category match
    if (normalizedQuery.includes(tool.category)) {
      score += 20;
    }
    
    // Key features check
    tool.keyFeatures.forEach(feature => {
      if (normalizedQuery.includes(feature.toLowerCase())) {
        score += 8;
      }
    });

    const words = normalizedQuery.split(/\s+/).filter(w => w.length > 2);
    words.forEach(word => {
      if (tool.description.toLowerCase().includes(word)) score += 5;
      if (tool.whyChoose.toLowerCase().includes(word)) score += 5;
      if (tool.name.toLowerCase().includes(word)) score += 10;
      if (tool.strength.toLowerCase().includes(word)) score += 3;
    });

    // Handle filter matches
    if (criteria) {
      if (criteria.taskType) {
        const typesMap: Record<string, string> = {
          "escrita": "text", "texto": "text", "conversa": "text",
          "programar": "code", "criar apps": "code", "codigo": "code", "python": "code", "react": "code",
          "image": "image", "desenhar": "image", "foto": "image", "embalagem": "image",
          "video": "video", "cinema": "video", "filme": "video",
          "audio": "audio", "voz": "audio", "musica": "audio", "cantar": "audio",
          "estudo": "productivity", "produtividade": "productivity", "planilha": "productivity", "pesquisa": "productivity"
        };
        const mappedCat = typesMap[criteria.taskType.toLowerCase()];
        if (mappedCat && tool.category === mappedCat) {
          score += 35;
        }
      }

      if (criteria.budget) {
        if (criteria.budget === "free" && tool.priceModel === "Free") {
          score += 25;
        } else if (criteria.budget === "freemium" && (tool.priceModel === "Free" || tool.priceModel === "Freemium")) {
          score += 20;
        }
      }

      if (criteria.experience) {
        if (criteria.experience === "beginner" && tool.id !== "cursor" && tool.id !== "copilot") {
          score += 10; // Ease of use focus
        }
      }
    }

    return { ...tool, score };
  });

  // Filter tools with positive score at least, then sort descending
  return results
    .filter(t => t.score! > 0 || normalizedQuery === "")
    .sort((a, b) => b.score! - a.score!)
    .slice(0, 5);
}
