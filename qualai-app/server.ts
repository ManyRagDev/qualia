import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { AI_TOOLS_DATABASE, searchToolsLocally } from "./src/data";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy initialize Gemini client to avoid crashes if GEMINI_API_KEY is not configured
let aiClient: any = null;
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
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
  res.json({ status: "ok", geminiConfigured: !!process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY" });
});

// 2. Fetch list of all tools (for visual listings)
app.get("/api/tools", (req, res) => {
  res.json(AI_TOOLS_DATABASE);
});

// 3. Main search and recommendation engine
app.post("/api/search", async (req, res) => {
  const { query, taskType, budget, experience, features } = req.body;
  
  const searchPrompt = query || "";
  const client = getGeminiClient();

  if (client) {
    try {
      // Prompt construction for smart mapping with deep analysis
      const systemInstruction = 
        `Você é o QualAI, o motor inteligente de recomendação de Inteligência Artificial definitiva para usuários no Brasil.
Sua tarefa é analisar o objetivo do usuário (tarefa: "${searchPrompt}", preferências: taskType="${taskType || 'Qualquer'}", orçamento="${budget || 'Qualquer'}", nível="${experience || 'Qualquer'}", extras="${(features || []).join(', ')}") e recomendar as 3 melhores ferramentas de IA da atualidade.

REGRAS CRÍTICAS:
1. Todas as respostas de descrição de ferramentas, campo 'whyChoose', pontos fortes/fracos, e o campo 'customExplanation' devem estar inteiramente em PORTUGUÊS DO BRASIL.
2. Seja humilde, rigoroso e tecnicamente preciso. Não adicione jargões promocionais exagerados.
3. Se houver correspondência com ferramentas populares existentes (como ChatGPT, Claude, Gemini, DeepSeek, Cursor, v0, Midjourney, ElevenLabs, Suno, NotebookLM, Perplexity), dê preferência a elas, indicando seus links oficiais corretos.
4. Explique muito brevemente em no máximo 2 frases por que essa ferramenta foi recomendada no contexto específico do prompt do usuário.
5. Calcule uma pontuação de ajuste dinâmico de 0 a 100 no campo 'score' baseado nos requisitos do usuário.
6. O campo 'customExplanation' deve conter um breve parágrafo geral resumindo o veredito para a busca.`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Busca do Usuário: "${searchPrompt}"`,
        config: {
          systemInstruction: systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              tools: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING, description: "ID único da ferramenta, em letras minúsculas (ex: chatgpt, claude, midjourney)" },
                    name: { type: Type.STRING, description: "Nome limpo com marca (ex: Claude 3.5 Sonnet)" },
                    score: { type: Type.INTEGER, description: "Ajuste de 1 a 100%" },
                    description: { type: Type.STRING, description: "Resumo do que ela faz em português" },
                    whyChoose: { type: Type.STRING, description: "Por que escolher para esta busca em português" },
                    priceModel: { type: Type.STRING, description: "Grátis, Freemium, Pago ou Grátis com limites" },
                    strength: { type: Type.STRING, description: "Ponto forte técnico em português" },
                    weakness: { type: Type.STRING, description: "Principal limitação em português" },
                    link: { type: Type.STRING, description: "URL oficial correta (ex: https://claude.ai)" },
                    keyFeatures: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "Lista de 3 recursos-chave, cada um com poucas palavras em português"
                    }
                  },
                  required: ["id", "name", "score", "description", "whyChoose", "priceModel", "strength", "weakness", "link", "keyFeatures"]
                }
              },
              customExplanation: { type: Type.STRING, description: "Dica curta e recomendação extra em português" }
            },
            required: ["tools", "customExplanation"]
          }
        }
      });

      const responseText = response.text;
      if (responseText) {
        const parsedData = JSON.parse(responseText.trim());
        return res.json({
          ...parsedData,
          geminiEnhanced: true
        });
      }
    } catch (err: any) {
      console.error("Gemini recommendation failed, falling back to local database:", err.message);
    }
  }

  // Fallback to rich local database search implementation
  const fallbackResults = searchToolsLocally(searchPrompt, {
    taskType,
    budget,
    experience,
    features
  });

  const formattedTools = fallbackResults.map((tool, idx) => ({
    id: tool.id,
    name: tool.name,
    score: Math.min(95 - idx * 7, 100), // Dynamic decaying mock score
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
    geminiEnhanced: false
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

    // SPA fallback: for any route not caught by Vite or API routes, serve
    // the index.html through Vite's transform pipeline (injects HMR client)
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
