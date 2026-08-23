# 🛠️ Stack Tecnológica — QualAI

Este documento mapeia todas as tecnologias, dependências, integrações e fluxos de engenharia autorizados no projeto **QualAI** para o desenvolvimento do MVP.

---

## 1. Visão Geral da Arquitetura

O projeto é estruturado como uma aplicação **SPA (Single Page Application) com React + TypeScript** no frontend, empacotada pelo **Vite**, e servida por um backend **Express.js (Node.js + TypeScript)** unificado em um único repositório para simplicidade de deploy no MVP.

```
┌────────────────────────────────────────────────────────┐
│                   FRONTEND (React SPA)                 │
│  - Vite + TypeScript                                   │
│  - TailwindCSS (Styling opcional se solicitado)        │
│  - Vanilla CSS / Design System (Padrão)                │
└──────────────────────────┬─────────────────────────────┘
                           │
                           ▼ (Requisições /api)
┌────────────────────────────────────────────────────────┐
│                   BACKEND (Express.js)                 │
│  - Node.js + TypeScript                                │
│  - Orquestração de APIs e Validação                    │
└──────────────┬───────────────────────────┬─────────────┘
               │                           │
               ▼                           ▼
┌──────────────────────────┐    ┌────────────────────────┐
│      BANCO DE DADOS      │    │     INTEGRAÇÕES IA     │
│  - Supabase (PostgreSQL) │    │  - Groq API            │
│  - Tabelas: tools,       │    │    (Llama 3 8B / 70B)  │
│    user_queries, leads   │    │  - Gemini API          │
│                          │    │    (3.5 Flash Backlog) │
└──────────────────────────┘    └────────────────────────┘
```

---

## 2. Tecnologias e Frameworks Autorizados

### Frontend (Client-side)
* **Core:** React 18+ com TypeScript.
* **Build tool:** Vite (garante Hot Module Replacement instantâneo em desenvolvimento).
* **CSS & Design System:** Vanilla CSS estruturado sob o conceito de Neobrutalismo definido em `DESIGN_SYSTEM.md`. Foco em micro-animações nativas, bordas sólidas marcantes e alta velocidade de renderização.

### Backend (Server-side)
* **Core:** Express.js com TypeScript e `ts-node` para execução rápida.
* **Segurança:** 
  * `express-rate-limit` para controle de requisições por IP.
  * `helmet` para injeção de cabeçalhos de segurança HTTP.
  * Sanitização de strings nativa contra injeção de prompt.

### Persistência de Dados & Cache
* **Banco de Dados Principal:** **Supabase (PostgreSQL)** para armazenamento seguro de:
  * Catálogo de IAs (`tools`).
  * Leads capturados (`leads`).
  * Consultas pendentes (`user_queries`).
* **Cache de Busca:** Lógica de cache simples em memória no Express para consultas altamente repetitivas do dia a dia, com expiração (TTL) de 24 horas.

### Motores de Inteligência Artificial (Orquestração)
* **Groq API:** Utilizado síncronamente na busca e recomendação do MVP.
  * **Modelo Llama 4 Scout 17B MoE (`meta-llama/llama-4-scout-17b-16e-instruct`) (Classificação):** Responsável por mapear semântica e retornar IDs lógicos válidos.
  * **Modelo OpenAI GPT-OSS 120B MoE (`openai/gpt-oss-120b`) (Síntese):** Responsável por redigir as justificativas personalizadas de cada match e o veredito acolhedor.
* **Google Gemini API (3.5 Flash):** Configurado no backend para o backlog do Agente Especializado de Sincronização Diária de Tags.

---

## 3. Variáveis de Ambiente e Segurança (.env)

O arquivo `.env` local deve ser configurado apenas com chaves de desenvolvimento e listado no `.gitignore`. As chaves administrativas de produção devem ser adicionadas exclusivamente no servidor de deploy.

```bash
PORT=3000
NODE_ENV=development

# Supabase (Apenas ANON KEY no Frontend/Local)
SUPABASE_URL=https://sua-url.supabase.co
SUPABASE_ANON_KEY=sua-anon-key

# APIs de Inteligência Artificial
GROQ_API_KEY=sua-chave-groq
GEMINI_API_KEY=sua-chave-gemini
```

> [!WARNING]
> A chave `SUPABASE_SERVICE_ROLE_KEY` NUNCA deve ser incluída no arquivo `.env` de desenvolvimento ou trafegada no client-side. Ela deve ser rotacionada no Supabase e mantida como variável de ambiente restrita do servidor de produção.
