# QualAI — Blueprint do MVP
**ManyLabs · v1.1 · Maio 2026**

> **Descubra a melhor IA para sua tarefa**
> *Base de dados atualizada diariamente*

---

## 1. Propósito e Escopo do MVP

**Público-alvo:** Usuários não técnicos (professores, pais, pequenos empresários, estudantes) e desenvolvedores iniciantes.

| Incluído no MVP | Não incluído |
|---|---|
| Busca em linguagem natural → ranking com 3 IAs | Autenticação de usuários |
| Cache de respostas (30 dias) | LangGraph / multi-agente |
| Fallback com Search + Agent API (Perplexity) | Dashboard de curadoria (fase 2) |
| Normalização híbrida (regras + Groq) | Plano Pro / assinaturas |
| Loops de qualidade (reformulação, score, retry) | Embeddings / busca semântica |
| n8n para atualização diária | Notificações por email |

---

## 2. Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Frontend | Astro + React (ilhas) | SEO programático, performance |
| Backend (API) | Next.js API Routes | Simplicidade, deploy unificado |
| Banco de Dados | Supabase (PostgreSQL + pgvector futuro) | Escalável, JSONB, embeddings |
| Normalização | Regras (JSON) + Groq (Llama 3 70B) | Reduz custo, aumenta precisão |
| Busca Web | Perplexity Search API | Resultados estruturados, custo fixo |
| Síntese Final | Perplexity Agent API | Resposta em JSON, raciocínio |
| Orquestração | TypeScript puro (async/await, if/else, loops) | Sem overhead, fácil debug |
| Agendamento | n8n (self-hosted ou cloud free) | Atualiza base diariamente |
| Monitoramento | Logs no Supabase + alerta de custo | Controle de gastos |

---

## 3. Fluxo de Dados (Completo)

```
[Usuário] → (1) Normalização → (2) Cache → (3) Search API → (4) Loop qualidade
         → (5) Persiste → (6) Agent API → (7) Score/Retry → (8) Cache → (9) Frontend
                ↑                                                              │
                └──────────────── (se cache válido) ───────────────────────────┘
```

| Passo | Nome | Descrição |
|---|---|---|
| 1 | Normalização híbrida | Tenta regras (JSON). Se confiança < 0,7, chama Groq. |
| 2 | Cache lookup | Busca por intent. Se válido (30 dias), vai ao passo 9. |
| 3 | Search API | Envia 3-5 queries curtas, com filtros BR/pt/en. |
| 4 | Loop qualidade | Se resultados < 3, reformula queries e repete (máx 2x). |
| 5 | Persistência | Salva search_runs e search_results no Supabase. |
| 6 | Agent API | Envia evidence pack + instruções para ranking JSON. |
| 7 | Score + Retry | Score < 0,7 → repete até 3x com modelo diferente. |
| 8 | Cache | Salva ranking em tasks com last_updated. |
| 9 | Frontend | Retorna JSON + badge de confiança. |

---

## 4. Tabelas do Supabase (Schema Essencial)

### tasks — cache principal

```sql
CREATE TABLE tasks (
  id UUID PRIMARY KEY,
  intent TEXT UNIQUE NOT NULL,
  keywords TEXT[],
  status TEXT DEFAULT 'seed',  -- seed | pendente_curadoria | curado
  ranking_json JSONB NOT NULL,
  last_updated TIMESTAMP DEFAULT NOW(),
  search_count INT DEFAULT 0,
  source_urls TEXT[],
  changelog TEXT[]
);
```

### search_runs — registro de buscas

```sql
CREATE TABLE search_runs (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks(id),
  queries TEXT[],
  country TEXT DEFAULT 'BR',
  language_filters TEXT[],
  max_results INT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### search_results — evidências brutas

```sql
CREATE TABLE search_results (
  id UUID PRIMARY KEY,
  search_run_id UUID REFERENCES search_runs(id),
  rank INT,
  title TEXT,
  url TEXT,
  snippet TEXT,
  source_domain TEXT,
  date TIMESTAMP,
  raw_json JSONB
);
```

### agent_responses — respostas com retry

```sql
CREATE TABLE agent_responses (
  id UUID PRIMARY KEY,
  task_id UUID REFERENCES tasks(id),
  attempt INT,
  model_used TEXT,
  score NUMERIC(3,2),
  response_json JSONB,
  error_log TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

### user_queries — aprendizado contínuo

```sql
CREATE TABLE user_queries (
  id UUID PRIMARY KEY,
  raw_text TEXT,
  normalized_intent TEXT,
  ip_hash TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

---

## 5. Snippets de Código Essenciais

### 5.1 Normalização Híbrida (TypeScript)

`regras.json`:

```json
{
  "resumir_pdf": {
    "keywords": ["resumir", "pdf", "documento", "contrato"],
    "confidence": 1.0,
    "queries": ["melhor IA para resumir PDF", "ferramenta IA resumo documentos"]
  },
  "gerar_codigo": {
    "keywords": ["código", "python", "programar", "script"],
    "confidence": 1.0,
    "queries": ["melhor IA para gerar código Python", "assistente IA programação"]
  }
}
```

Função de normalização:

```typescript
async function normalize(query: string) {
  // 1. Regras
  for (const [intent, rule] of Object.entries(rules)) {
    if (rule.keywords.some(k => query.toLowerCase().includes(k))) {
      return { intent, confidence: rule.confidence, queries: rule.queries };
    }
  }

  // 2. Fallback Groq
  const groqResponse = await groq.chat.completions.create({
    model: "llama3-70b-8192",
    messages: [
      { role: "system", content: "Extraia intent e gere 3 queries de busca curtas. Retorne JSON: { intent, queries[] }" },
      { role: "user", content: query }
    ],
    temperature: 0.2
  });

  return JSON.parse(groqResponse.choices[0].message.content);
}
```

### 5.2 Search API com Loop de Qualidade

```typescript
async function searchWithLoop(queries: string[], maxLoops = 2) {
  let currentQueries = [...queries];

  for (let loop = 0; loop < maxLoops; loop++) {
    const result = await perplexity.search.create({
      queries: currentQueries,
      country: "BR",
      search_language_filter: ["pt", "en"],
      max_results: 5
    });

    const totalResults = result.results.reduce((sum, r) => sum + r.results.length, 0);

    if (totalResults >= 3) {
      return { results: result.results, loops: loop + 1 };
    }

    // Reformula queries via Groq
    const reformulated = await groq.chat.completions.create({
      model: "llama3-70b-8192",
      messages: [
        { role: "system", content: "Reformule as queries para buscar mais resultados. Retorne JSON: { queries[] }" },
        { role: "user", content: `Queries originais: ${currentQueries.join(", ")}. Resultados insuficientes.` }
      ]
    });

    currentQueries = JSON.parse(reformulated.choices[0].message.content).queries;
  }

  return { results: fallbackResults, loops: maxLoops, fallback: true };
}
```

### 5.3 Agent API com Score e Retry

```typescript
async function synthesizeWithRetry(evidencePack: any, maxRetries = 3) {
  const models = ["perplexity/sonar", "perplexity/sonar-pro", "perplexity/sonar-reasoning"];

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    const model = models[attempt - 1] || models[models.length - 1];

    try {
      const response = await perplexity.responses.create({
        model,
        instructions: `Você é o QualAI. Retorne APENAS JSON. Formato:
        { "best_overall": { "name": "...", "price": "...", "pros": "...", "cons": "...", "link": "..." },
          "cheapest": {...},
          "best_value": {...} }`,
        input: JSON.stringify(evidencePack),
        tools: [{ type: "web_search", search_context_size: "medium" }],
        response_format: { type: "json_object" }
      });

      const parsed = JSON.parse(response.output_text);
      const score = calculateScore(parsed);

      if (score >= 0.7) {
        return { success: true, ranking: parsed, attempt, score };
      }
    } catch (error) {
      // registra erro
    }
  }

  return { success: false, ranking: getFallbackRanking(), attempts: maxRetries };
}

function calculateScore(ranking: any): number {
  let score = 0;
  if (ranking.best_overall && ranking.cheapest && ranking.best_value) score += 0.4;
  const models = [ranking.best_overall?.name, ranking.cheapest?.name, ranking.best_value?.name];
  if (new Set(models.filter(Boolean)).size >= 3) score += 0.3;
  const hasRequired = ["best_overall", "cheapest", "best_value"]
    .every(k => ranking[k]?.name && ranking[k]?.price);
  if (hasRequired) score += 0.3;
  return score;
}
```

### 5.4 Orquestração Principal (Edge Function)

```typescript
export async function handler(req: Request) {
  const { query } = await req.json();

  try {
    const { intent, confidence, queries } = await normalize(query);

    const cached = await supabase
      .from('tasks')
      .select('*')
      .eq('intent', intent)
      .single();

    const cacheAge = 30 * 24 * 60 * 60 * 1000;

    if (cached && cached.last_updated > new Date(Date.now() - cacheAge)) {
      return Response.json({
        ...cached.ranking_json,
        _badge: 'verified',
        _last_updated: cached.last_updated
      });
    }

    const searchResult = await searchWithLoop(queries);
    await persistSearchResults(searchResult);

    const agentResult = await synthesizeWithRetry(searchResult.results);
    await persistAgentResponse(agentResult);

    await supabase.from('tasks').upsert({
      intent,
      status: agentResult.success ? 'curado_automatico' : 'seed',
      ranking_json: agentResult.ranking,
      last_updated: new Date(),
      search_count: (cached?.search_count || 0) + 1
    });

    return Response.json({
      ...agentResult.ranking,
      _badge: agentResult.success ? 'auto_verified' : 'unverified',
      _last_updated: new Date()
    });

  } catch (error) {
    console.error(error);
    return Response.json(getFallbackRanking(), { status: 207 });
  }
}
```

---

## 6. Workflow n8n (Atualização Diária)

### Endpoint de Revalidação

```typescript
export async function revalidateTask(taskId: string) {
  const task = await supabase.from('tasks').select('*').eq('id', taskId).single();

  const searchResult = await searchWithLoop(task.queries);
  const agentResult = await synthesizeWithRetry(searchResult.results);

  const changed = JSON.stringify(agentResult.ranking) !== JSON.stringify(task.ranking_json);

  await supabase.from('tasks').update({
    ranking_json: agentResult.ranking,
    last_updated: new Date(),
    changelog: changed
      ? [...task.changelog, `n8n update at ${new Date()}`]
      : task.changelog
  }).eq('id', taskId);

  return { changed, newRanking: agentResult.ranking };
}
```

### Workflow n8n (Resumo)

| Nó | Tipo | Configuração |
|---|---|---|
| Schedule | Trigger | 3 AM daily |
| Fetch Tasks | Supabase | tasks com last_updated > 30 dias OU search_count > 50 |
| Loop | Split In Batches | batchSize = 5 |
| Revalidate | HTTP Request | POST /api/revalidate com taskId |
| Alert | Email Send | Se changed = true, envia notificação |

---

## 7. Estratégia de Custos e Limites

### Custos por API/Serviço

| Serviço | Custo | Estratégia de contenção |
|---|---|---|
| Groq | Gratuito (tier free) | 30 req/min, 14.400 req/dia |
| Perplexity Search | $5 / 1.000 requests | Cache de 30 dias; n8n só tasks populares |
| Perplexity Agent | Token + $0,005/search | Score + retry (máx 3); fallback |
| Supabase | Gratuito (500 MB) | Monitorar crescimento |
| n8n | Gratuito (self-hosted) | Rodar local ou VM free tier |

> **Atenção:** nos primeiros 30 dias o cache estará vazio, resultando em quase 100% de cache miss. O custo do primeiro mês pode ser 3-4x superior à estimativa mensal estável. Reserve orçamento antes do lançamento.

### Alerta de Custo

```typescript
let dailySpend = 0;

async function checkBudget() {
  if (dailySpend > 2.0) {
    return { allowed: false, message: "Budget exceeded. Try again tomorrow." };
  }
  return { allowed: true };
}
```

### Estimativa Mensal (5.000 buscas, 30% cache miss)

| Item | Cálculo | Valor (USD) |
|---|---|---|
| Search API | 1.500 × $0,005 | $7,50 |
| Agent API | 1.500 × ~$0,02 | $30,00 |
| **Total** | | **$37,50 (≈ R$190)** |

---

## 8. Plano de Evolução (Pós-MVP)

| Fase | Quando | Entregáveis |
|---|---|---|
| 2 – Crescimento | Mês 2-3 (após 500 buscas/dia) | pgvector + embeddings; recomendações semânticas; dashboard de curadoria |
| 3 – Escala | Mês 4+ | LangGraph para multi-agente; paralelismo real; agentes por domínio; RAG com corpus curado |
| 4 – Monetização | 2k buscas/dia | Plano Pro (alertas, histórico); diagnóstico pago integrado |

---

## 9. Variáveis de Ambiente

```env
GROQ_API_KEY=xxx
PERPLEXITY_API_KEY=xxx
SUPABASE_URL=xxx
SUPABASE_ANON_KEY=xxx
N8N_WEBHOOK_SECRET=xxx
BUDGET_ALERT_EMAIL=admin@qualai.com.br
DAILY_BUDGET_LIMIT=2.0
```

---

## 10. Pendências Finais (Checklist)

- [ ] Criar arquivo `regras.json` com ~20 intents iniciais
- [ ] Criar conta no Groq e obter API key
- [ ] Criar conta no Perplexity e obter API key
- [ ] Provisionar projeto no Supabase (aplicar schema SQL)
- [ ] Configurar n8n (local ou cloud) com webhook
- [ ] Definir `getFallbackRanking()` — retorno quando Agent API falha 3x
- [ ] Implementar middleware de budget
- [ ] Testar fluxo completo com queries reais

---

## 11. Decisões Arquiteturais (Marteladas)

| Decisão | Status | Justificativa |
|---|---|---|
| Sem LangGraph no MVP | Fechado | Complexidade desnecessária |
| Normalização híbrida (regras + Groq) | Fechado | Reduz custo e latência |
| Cache com expiração de 30 dias + n8n | Fechado | Equilíbrio entre atualidade e performance |
| Score + retry (até 3x) | Fechado | Garante qualidade sem custo excessivo |
| Loop na Search API | Fechado | Aumenta chance de encontrar evidências |
| Sem limite por usuário no MVP | Fechado | Apenas alerta de custo global |
| Sem promessa de tempo de resposta | Fechado | O diferencial é a qualidade, não a velocidade. O fluxo completo roda sem timeout artificial. |

---

*Documento vivo — atualizar a cada decisão relevante · v1.1*
