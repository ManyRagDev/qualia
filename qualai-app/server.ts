import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { AI_TOOLS_DATABASE, searchToolsLocally } from "./src/data";

dotenv.config();

const app = express();
app.use(express.json());

// Apply Helmet with standard neobrutalist-friendly content policy
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com"],
        imgSrc: ["'self'", "data:", "https://images.unsplash.com", "https://*.supabase.co"],
        connectSrc: ["'self'", "https://api.groq.com", "https://*.supabase.co"],
      },
    },
  })
);

const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3001;

// Simple in-memory storage for MVP (can be easily synced to Supabase)
const leadsLog: any[] = [];
const userQueriesLog: any[] = [];

// 1. Rate Limiter for Search Route to prevent prompt injection abuse and financial draining
const searchRateLimiter = rateLimit({
  windowMs: 1 * 60 * 1000, // 1 minute window
  max: 10, // Limit each IP to 10 search requests per minute
  message: {
    tools: [],
    customExplanation: "Limite de cotas diárias atingido para este IP de rede. Por favor, aguarde um minuto antes de buscar novamente.",
    geminiEnhanced: false,
    matchEspecifico: false
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Helper function to call the Groq completions API with native Fetch
async function callGroqAPI(model: string, messages: any[]) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey || apiKey === "MY_GROQ_API_KEY" || apiKey === "") {
    throw new Error("GROQ_API_KEY ausente ou não configurada no arquivo .env");
  }

  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: model,
      messages: messages,
      response_format: { type: "json_object" },
      temperature: 0.1, // Low temperature for deterministic structures
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Groq API error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}

// Lazy initialize Gemini client (for background backlog / fallbacks)
let aiClient: any = null;
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'qualai-build',
        }
      }
    });
  }
  return aiClient;
}

// 1. Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    geminiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY",
    groqConfigured: !!process.env.GROQ_API_KEY && process.env.GROQ_API_KEY !== "MY_GROQ_API_KEY"
  });
});

// 2. Fetch list of all tools
app.get("/api/tools", (req, res) => {
  res.json(AI_TOOLS_DATABASE);
});

// 3. Lead capturing for unresolved queries
app.post("/api/lead", (req, res) => {
  const { email, query } = req.body;
  
  if (!email || !email.includes("@")) {
    return res.status(400).json({ error: "E-mail inválido ou ausente." });
  }

  const lead = {
    email: email.trim().toLowerCase(),
    query: (query || "").trim().slice(0, 200),
    timestamp: new Date()
  };

  leadsLog.push(lead);
  console.log(`[LEAD SAVED]: E-mail ${lead.email} para busca "${lead.query}"`);
  res.json({ success: true, message: "Lead registrado com sucesso!" });
});

// 4. Admin visualizer for MVP tracking
app.get("/api/admin/dashboard", (req, res) => {
  res.json({
    leadsCount: leadsLog.length,
    queriesCount: userQueriesLog.length,
    leads: leadsLog,
    queries: userQueriesLog
  });
});

// 5. Main search and recommendation engine (Groq 2-Steps Pipeline)
app.post("/api/search", searchRateLimiter, async (req, res) => {
  const { query, taskType, budget, experience, features } = req.body;
  
  // Sanitization against prompt injection
  const searchPrompt = (query || "")
    .replace(/[\r\n\t]/g, " ")
    .slice(0, 200)
    .trim();

  // Log user query silently for business intelligence (LGPD compliant hashing could be added)
  userQueriesLog.push({
    query: searchPrompt,
    taskType,
    budget,
    experience,
    features,
    timestamp: new Date()
  });

  const groqKey = process.env.GROQ_API_KEY;
  const isGroqActive = groqKey && groqKey !== "MY_GROQ_API_KEY" && groqKey !== "";

  if (isGroqActive && searchPrompt.length > 0) {
    try {
      // ==========================================
      // STEP 1: SEMANTIC CLASSIFICATION (Llama 3 8B)
      // ==========================================
      const systemInstruction1 = `
Você é o classificador lógico do motor de buscas QualAI. Sua tarefa é ler a intenção da busca em português e retornar estritamente os IDs de até 3 ferramentas do nosso catálogo curado que melhor resolvem a dor do usuário.

Catálogo disponível no banco de dados (use estritamente estes IDs):
${AI_TOOLS_DATABASE.map(tool => `- ID: "${tool.id}" | Nome: "${tool.name}" | Categoria: "${tool.category}" | Competências: [${tool.keyFeatures.join(", ")}]`).join("\n")}

Regras de classificação:
1. Analise semântica: entenda gírias e informalidade do brasileiro (ex: "slides de TCC" mapeia para a ferramenta de design de slides "gamma").
2. Retorne no máximo 3 ferramentas aplicáveis.
3. Se a busca exigir uma IA de nicho específico que NÃO temos cadastrada no catálogo acima (como culinária, costura, etc.), escolha "chatgpt" como fallback versátil padrão e defina "matchEspecifico" como false.
4. Se o catálogo cobrir perfeitamente a especialidade, defina "matchEspecifico" como true.

Sua resposta DEVE ser exclusivamente um objeto JSON válido no formato:
{
  "tools": ["id-da-ferramenta-1", "id-da-ferramenta-2"],
  "matchEspecifico": true/false
}
`;

      const responseText1 = await callGroqAPI("meta-llama/llama-4-scout-17b-16e-instruct", [
        { role: "system", content: systemInstruction1 },
        { role: "user", content: `Query do Usuário: "${searchPrompt}"` }
      ]);

      const parsedData1 = JSON.parse(responseText1.trim());
      const selectedIds: string[] = parsedData1.tools || [];
      const matchEspecifico = parsedData1.matchEspecifico !== undefined ? parsedData1.matchEspecifico : true;

      // Filter matched tools from local database to ensure data integrity
      const matchedTools = AI_TOOLS_DATABASE.filter(t => selectedIds.includes(t.id)).slice(0, 3);

      // Enforce fallback to ChatGPT if Groq selection failed or was empty
      const finalSelectedTools = matchedTools.length > 0 
        ? matchedTools 
        : AI_TOOLS_DATABASE.filter(t => t.id === "chatgpt");

      // ==========================================
      // STEP 2: CREATIVE SYNTHESIS (Llama 3 70B)
      // ==========================================
      const systemInstruction2 = `
Você é o redator de vereditos do QualAI. Sua tarefa é receber a busca em português e a ficha técnica das ferramentas selecionadas pelo nosso classificador para criar uma recomendação extremamente personalizada, natural e acolhedora em PORTUGUÊS DO BRASIL.

Busca do Usuário: "${searchPrompt}"
Preferências do Usuário: Categoria: "${taskType || 'Qualquer'}", Orçamento: "${budget || 'Qualquer'}", Nível: "${experience || 'Qualquer'}", Extras: "${(features || []).join(', ')}"

Ferramentas Selecionadas pelo Sistema:
${finalSelectedTools.map(t => `- Nome: "${t.name}" | Ponto Forte: "${t.strength}" | Limitação: "${t.weakness}"`).join("\n")}

Regras de escrita:
1. Crie uma dica geral de 2 a 3 frases amigáveis e prestativas no campo 'customExplanation'. Explique brevemente como essas ferramentas se conectam para ajudar o usuário especificamente no tema que ele buscou (seja ultra personalizado, use os termos da busca dele).
2. Para cada uma das ferramentas listadas, crie uma justificativa específica de no máximo 2 frases curtas no objeto 'justificativas' em português natural, mostrando o benefício para a busca dele.
3. Não invente ou mude dados técnicos como links ou preços. Fale no tom de um consultor experiente, humilde e direto ao ponto.

Sua resposta DEVE ser exclusivamente um objeto JSON válido no formato:
{
  "customExplanation": "Veredito geral acolhedor aqui...",
  "justificativas": {
    "id-da-ferramenta-1": "Justificativa personalizada curta...",
    "id-da-ferramenta-2": "Justificativa personalizada curta..."
  }
}
`;

      const responseText2 = await callGroqAPI("openai/gpt-oss-120b", [
        { role: "system", content: systemInstruction2 },
        { role: "user", content: `Criar síntese e justificativas personalizadas para a busca: "${searchPrompt}"` }
      ]);

      const parsedData2 = JSON.parse(responseText2.trim());
      const customJustificativas = parsedData2.justificativas || {};

      // Map final response schema merging static DB info with dynamic LLM explanations
      const formattedTools = finalSelectedTools.map((tool, idx) => ({
        id: tool.id,
        name: tool.name,
        score: matchEspecifico ? Math.min(95 - idx * 7, 100) : 70, // Decaying score or fallback score
        description: tool.description,
        whyChoose: customJustificativas[tool.id] || tool.whyChoose, // Custom generated explanation by Groq
        priceModel: tool.priceModel,
        strength: tool.strength,
        weakness: tool.weakness,
        link: tool.link,
        keyFeatures: tool.keyFeatures
      }));

      return res.json({
        tools: formattedTools,
        customExplanation: parsedData2.customExplanation,
        geminiEnhanced: true,
        matchEspecifico: matchEspecifico
      });

    } catch (err: any) {
      console.error("Groq decision engine pipeline failed, falling back to local database search:", err.message);
    }
  }

  // ==========================================
  // LOCAL CONTINGENCY FALLBACK
  // ==========================================
  const fallbackResults = searchToolsLocally(searchPrompt, {
    taskType,
    budget,
    experience,
    features
  });

  const formattedTools = fallbackResults.map((tool, idx) => ({
    id: tool.id,
    name: tool.name,
    score: Math.min(95 - idx * 7, 100),
    description: tool.description,
    whyChoose: tool.whyChoose,
    priceModel: tool.priceModel,
    strength: tool.strength,
    weakness: tool.weakness,
    link: tool.link,
    keyFeatures: tool.keyFeatures
  }));

  const localExplanation = searchPrompt 
    ? `Analisamos a nossa base de conhecimentos de ferramentas de IA para a sua busca por "${searchPrompt}". Exibindo as opções mais sólidas recomendadas por nossa curadoria.`
    : `Resultado do Diagnóstico QualAI baseado nos filtros e critérios selecionados no formulário.`;

  return res.json({
    tools: formattedTools,
    customExplanation: localExplanation,
    geminiEnhanced: false,
    matchEspecifico: true // Em fallback local, assume correspondência heurística padrão
  });
});

async function startServer() {
  const isProduction = process.env.NODE_ENV === "production";
  const distPath = path.join(process.cwd(), 'dist');

  if (!isProduction) {
    // Development Mode with Live Hot Reload through Vite middlewares
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);

    // SPA fallback: transform HTML and serve index
    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const template = fs.readFileSync(
          path.resolve(process.cwd(), 'index.html'),
          'utf-8'
        );
        const html = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    // Production Mode with static files serving
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`QualAI server running on http://localhost:${PORT}`);
  });
}

startServer();
