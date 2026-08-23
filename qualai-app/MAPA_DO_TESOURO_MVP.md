# 🗺️ QualAI — Mapa do Tesouro: Do Estado Atual ao MVP em Produção
**ManyLabs · Documento Definitivo · Maio 2026**

> *"O tesouro é o sucesso em produção. Aqui está o caminho."*

---

## 📌 Sobre Este Documento

Este é o **documento definitivo** para a implementação do QualAI MVP, consolidando:
- Auditoria técnica completa do estado atual.
- Análise de infraestrutura simplificada e altamente lucrativa para o lançamento.
- A nova arquitetura de motor de IA: **Groq em 2 etapas de alta velocidade**.
- A engrenagem de captura de e-mails e retenção ativa (**Wizard of Oz**).
- O backlog do **Agente Especializado de Sincronização Diária de Tags**.
- Checklist completo de 6 fases até o deploy e marketing de sucesso.

**Última atualização:** 25 de Maio de 2026  
**Versão:** 3.0 (Edição Definitiva - Motor Groq & Retenção Ativa)

---

## Sumário Executivo

O projeto QualAI atual possui uma excelente base visual (um design system neobrutalista premium e memorável) e uma base local rica em [data.ts](file:///c:/Users/emanu/Documents/Projetos/QualAI/qualai-app/src/data.ts). No entanto, o plano original de integrar APIs caras e lentas de pesquisa em tempo real no MVP (como o Perplexity Sonar de forma síncrona) traria problemas graves de experiência do usuário (latência de 15s) e inviabilizaria financeiramente o projeto no lançamento.

**A Decisão Estratégica:** 
Para garantir um **lançamento rápido, lucrativo e de altíssimo valor percebido**, a arquitetura do MVP foi redesenhada:
1. **Motor Groq (Llama 3) de 2 Etapas:** Respostas em menos de 500ms, custo zero de API no tier de desenvolvimento e 100% de consistência sem alucinar links falsos.
2. **Catálogo de Ouro Inicial:** Foco em qualidade e cobertura com ~40 ferramentas de alta relevância e com links de afiliados cadastrados no Supabase.
3. **Loop de Captura de Leads (Wizard of Oz):** Consultas de nicho sem match na base local são resolvidas por IAs versáteis e geram um formulário de captura de e-mail ("Avisar-me quando a IA específica for homologada").
4. **Agente Especializado de Tags (Backlog):** O banco aprende organicamente com cliques de feedback (👍) e através de um agente de background diário com o Gemini 3.5 Flash.

---

## 🎨 Os 7 Pilares da Autoralidade do QualAI

```
┌─────────────────────────────────────────────────────────────────────────────────────────────┐
│                              O QUE TORNA O QUALAI ÚNICO                                     │
└─────────────────────────────────────────────────────────────────────────────────────────────┘

1. 🎯 MATCHING BASEADO EM RESULTADO, NÃO EM FERRAMENTA
   O usuário descreve o RESULTADO desejado ("fazer slides para TCC"), não a categoria.
   Pessoas não querem ferramentas; querem resolver problemas de forma rápida.

2. 🔍 CURADORIA HUMANA + ENRIQUECIMENTO ORIENTADO A DEMANDA
   Base inicial de ~40 ferramentas de elite verificadas, crescendo de forma dinâmica e 
   orgânica apenas para as áreas de real interesse e busca dos usuários.

3. 🧠 COMPARAÇÃO CONTEXTUAL ("POR QUE ESTA E NÃO AQUELA?")
   Cada recomendação vem com uma justificativa sob medida conectando a dor do usuário
   com as habilidades específicas do software selecionado.

4. 🔄 LEARNING LOOP COM FEEDBACK REAL
   Cada 👍 do usuário recalibra o banco de dados. O sistema extrai tags inteligentes
   da busca e as acopla à ferramenta no Supabase, tornando a busca autônoma e inteligente.

5. 🌍 CONTEXTO BRASILEIRO REAL
   Descrições em PT-BR natural, pricing convertido para BRL com estimativa de IOF
   e destaque de ferramentas com suporte ou que aceitam formas de pagamentos nacionais.

6. 🔎 TRANSPARÊNCIA RADICAL
   Exibição opcional de "Como chegamos a esta resposta" detalhando os critérios
   e intenções lidas pelo Groq, construindo confiança e autoridade.

7. 📈 PERSONALIZAÇÃO PROGRESSIVA
   Histórico e preferências locais (localStorage) que adaptam as recomendações futuras 
   ao nível de experiência e orçamento do visitante.
```

---

## 🏗️ A Nova Arquitetura do Motor de Busca (Groq em 2 Etapas)

O Express no backend unifica duas chamadas consecutivas de alta velocidade à API do Groq, garantindo segurança linguística absoluta, erro de parser nulo e latência inferior a 500ms.

```mermaid
graph TD
    classDef user fill:#E5E7EB,stroke:#374151,stroke-width:2px,color:#000;
    classDef step1 fill:#1E3A8A,stroke:#3B82F6,stroke-width:2px,color:#fff;
    classDef step2 fill:#312E81,stroke:#EC4899,stroke-width:2px,color:#fff;
    classDef local fill:#065F46,stroke:#10B981,stroke-width:2px,color:#fff;

    A["👤 Busca do Usuário:<br>'Slides de TCC sem saber desenhar'"] --> B["🤖 CHAMADA 1 (Classificação Semântica)"]
    
    subgraph Passo_1 ["Passo 1: Seleção Lógica"]
        B -- "Llama 3 8B no Groq (150ms)" --> C["📦 JSON Simples de IDs:<br>{ tools: ['gamma-app'] }"]
    end

    C --> D["⚙️ Backend Express (Local)"]
    
    subgraph Passo_Local ["Intermediário: Enriquecimento de Dados"]
        D -- "Filtra dados reais no data.ts" --> E["📝 Ficha Técnica Real:<br>- Gamma App: Freemium, R$ 0, BRL"]
    end

    E --> F["🤖 CHAMADA 2 (Síntese Humanizada & Veredito)"]

    subgraph Passo_2 ["Passo 2: Redação Criativa"]
        F -- "Llama 3 70B no Groq (250ms)" --> G["✍️ Resposta Final Humanizada:<br>- Veredito Geral acolhedor<br>- Justificativas customizadas"]
    end

    G --> H["📱 Tela do Usuário (Resultado em <500ms)"]

    class A,H user;
    class B,C step1;
    class D,E local;
    class F,G step2;
```

---

## 🔄 O Loop de Captura e Retenção Ativa (Wizard of Oz)

Se o catálogo não possuir uma IA ultra-específica para a tarefa inusitada do usuário (ex: *"Receita de bolo de cenoura"*), o app realiza a captura de leads e gera tráfego de alta fidelidade de forma orgânica.

```mermaid
graph TD
    classDef user fill:#E5E7EB,stroke:#374151,stroke-width:2px,color:#000;
    classDef frontend fill:#1E293B,stroke:#3B82F6,stroke-width:2px,color:#fff;
    classDef db fill:#111827,stroke:#8B5CF6,stroke-width:2px,color:#fff;
    classDef n8n fill:#312E81,stroke:#EC4899,stroke-width:2px,color:#fff;

    A["👤 Usuário busca nicho exótico"] --> B["💻 QualAI Frontend"]
    B --> C["🤖 Groq indica matchEspecifico: false"]
    C --> D["📱 Tela: Recomendação geral ChatGPT + Caixa de E-mail"]
    D -- "Usuário deixa o e-mail" --> E[("🗄️ Supabase: leads & user_queries")]
    
    %% Background pipeline
    E --> F["🔄 Workflow n8n diário"]
    F -- "Busca com Perplexity Sonar" --> G["✨ Encontra IA específica: ChefGPT"]
    G --> H["🔑 Admin aprova com 1 clique"]
    H --> I[("🗄️ Supabase: tools (Ativo)")]
    
    %% Retenção
    I --> J["📧 E-mail Transacional Personalizado"]
    J -- "Sua IA perfeita chegou! Veja o ChefGPT..." --> K["👤 Usuário clica no link"]
    K --> L["💰 Conversão (Comissão de Afiliado)"]

    class A,K user;
    class B,D,H frontend;
    class E,I db;
    class F,G,J,L n8n;
```

---

## 🤖 Backlog: Agente Especializado de Sincronização Diária de Tags

Para garantir a atualização diária sem complexidade na fase inicial, o backlog prevê a construção de um **agente de tags de duas engrenagens**:

### 🛠️ Engrenagem A: Feedback-Driven Tagging (Automático e Colaborativo)
* **Objetivo:** Capturar o conhecimento empírico do comportamento do usuário.
* **Lógica:** Sempre que um card receber um clique de "👍 Útil", o backend aciona uma chamada em background no Groq de 100ms que lê a query do usuário, extrai 2 a 3 tags de competências específicas (ex: `slides-rapidos`, `tcc`) e as adiciona na coluna `tags` da ferramenta correspondente no Supabase.

### 🛠️ Engrenagem B: Daily Tag Sync Agent (Gemini 3.5 Flash)
* **Objetivo:** Acompanhar novidades mundiais e novos recursos lançados de surpresa.
* **Lógica:** Um cron job que roda diariamente às 3h da manhã. O agente de background, utilizando o **Gemini 3.5 Flash** (que possui conhecimento recente de internet indexado pelo Google), compara as tags atuais do banco local com as novidades das últimas 24 horas das ferramentas e insere novos rótulos de habilidades diretamente no Supabase de forma autônoma.

---

## 📅 Roadmap: As 6 Fases do MVP em Produção

### 🚨 FASE 0: Segurança e Fundações Legais (1-2 dias)
* **0.1** Remover `SUPABASE_SERVICE_ROLE_KEY` do arquivo `.env` local e rotacionar as chaves administrativas no painel da Supabase.
* **0.2** Configurar o `express-rate-limit` no [server.ts](file:///c:/Users/emanu/Documents/Projetos/QualAI/qualai-app/server.ts) com limite estrito de 10 requisições por minuto por IP para prevenção de abuso financeiro e DDoS.
* **0.3** Criar as rotas estáticas `/privacidade`, `/termos` e `/sobre` no frontend e linkar os botões correspondentes no footer.
* **0.4** Configurar cabeçalhos de segurança HTTP com a biblioteca `helmet` no Express.

### 🧠 FASE 1: O Motor Semântico do Groq (3-5 dias)
* **1.1** Integrar o SDK do Groq no backend Node.js.
* **1.2** Implementar a **Chamada 1 (Classificação)** no Groq para ler o input do usuário, realizar o casamento semântico de intenções contra as tags do Supabase e retornar a lista de IDs qualificados.
* **1.3** Implementar a **Chamada 2 (Síntese e Justificativa)** no Groq que recebe a ficha técnica real e escreve o veredito personalizado amigável e as justificativas em português natural.
* **1.4** Criar a validação de integridade local para garantir que IDs inválidos ou alucinados pelo Groq sejam substituídos de forma elegante pelo ChatGPT de fallback.

### 🗄️ FASE 2: Catálogo de Ouro Inicial & Supabase (2-3 dias)
* **2.1** Estruturar o banco de dados Supabase com as tabelas `tools`, `leads` e `user_queries` seguindo o modelo de metadados e tags.
* **2.2** Cadastrar de **30 a 50 ferramentas de ponta** com tags cirúrgicas e links de afiliados cadastrados de forma segura.
* **2.3** Configurar RLS (Row Level Security) e tabelas restritas no console do Supabase.

### 🎯 FASE 3: O Loop de Captura de Leads (3-4 dias)
* **3.1** Criar o componente visual premium de captura de e-mails para consultas sem correspondência exata.
* **3.2** Criar o mecanismo de compartilhamento social de diagnóstico nas redes sociais (WhatsApp/LinkedIn).
* **3.3** Integrar o banco de leads com uma plataforma de e-mail marketing (Resend ou Brevo) para automação transacional.

### 🤖 FASE 4: Backlog do Agente de Tags (3-5 dias)
* **4.1** Implementar a rota de interceptação de feedback (👍) para o *Feedback-Driven Tagging* assíncrono.
* **4.2** Criar o script de cron de background (Daily Tag Sync Agent) com o Gemini 3.5 Flash para varredura e atualização de competências.
* **4.3** Criar o painel simples `/admin` protegido para moderação de tags sugeridas e novos cadastros.

### 🚀 FASE 5: Deploy e Lançamento de Impacto (3-5 dias)
* **5.1** Configurar tags dinâmicas de Open Graph, Twitter Cards, `robots.txt` e `sitemap.xml` para SEO orgânico.
* **5.2** Integrar o PostHog para telemetria de conversão de cliques e bounce rate.
* **5.3** Fazer deploy em produção (Railway ou Vercel) com domínio oficial e certificado SSL ativo.
* **5.4** Soft launch com 50 testadores e lançamento de impacto nas comunidades brasileiras de negócios e tecnologia.

---

## 📌 Checklist de Lançamento

```
□ Segurança e Integridade
  □ SERVICE_ROLE_KEY fora do .env
  □ Rate limiting configurado e ativo (10 req/min)
  □ Helmet ativo no Express
  □ Fallback local robusto testado
  □ SSL e HTTPS forçados no deploy

□ Legal e LGPD
  □ Política de Privacidade publicada (/privacidade)
  □ Termos de Uso publicados (/termos)
  □ Hash de IP nos logs para auditoria de cotas
  □ Links de footer conectados

□ IA e Motor de Busca
  □ Conexão Groq estabelecida
  □ Chamada 1 (Classificação de IDs) validada
  □ Chamada 2 (Síntese e Veredito) humanizada
  □ Catálogo de ~40 ferramentas integrado com links de afiliados

□ Marketing e Retenção
  □ Caixa de captura de e-mail integrada e salvando leads
  □ Botão de compartilhar no WhatsApp configurado
  □ Template de e-mail de resposta de nicho configurado no Resend/Brevo
  □ Meta tags de SEO e Open Graph ativas
  □ Sitemap e robots.txt indexados no Google Search Console
```

---

*Documento definitivo de planejamento estratégico para o QualAI MVP · ManyLabs · Versão 3.0-final*