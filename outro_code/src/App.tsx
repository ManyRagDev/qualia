import { useState, useEffect, FormEvent } from "react";
import { 
  Search, 
  ArrowRight, 
  Cpu, 
  ExternalLink, 
  TrendingUp, 
  SlidersHorizontal,
  Plus, 
  ThumbsUp, 
  AlertTriangle,
  Lightbulb,
  FileCode,
  Image as ImageIcon,
  PenTool,
  Music,
  Video,
  CheckCircle2,
  X,
  HelpCircle,
  Sparkles,
  RefreshCw,
  FolderOpen
} from "lucide-react";
import Header from "./components/Header";
import { AITool, RecommendationResponse } from "./types";

export default function App() {
  // Application UI states
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"search" | "catalog">("search");
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Search Results State
  const [recommendations, setRecommendations] = useState<RecommendationResponse | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Settings passed to Header
  const [freeOnly, setFreeOnly] = useState(false);
  const [neoShadows, setNeoShadows] = useState(true);
  const [geminiActive, setGeminiActive] = useState(false);

  // Catalog category filter state
  const [catalogCategory, setCatalogCategory] = useState<string>("all");
  const [catalogTools, setCatalogTools] = useState<AITool[]>([]);

  // Diagnostic form state
  const [diagnosticForm, setDiagnosticForm] = useState({
    taskType: "",
    budget: "any",
    experience: "beginner",
    selectedFeatures: [] as string[]
  });

  // Feature choices
  const featureOptions = [
    { id: "files", label: "Upload de Arquivos / PDF" },
    { id: "web", label: "Pesquisa na Web em Tempo Real" },
    { id: "sources", label: "Citação das Fontes / Links" },
    { id: "preview", label: "Simulador / Preview Visual de Código" },
    { id: "opensource", label: "Código Aberto / Open-source" },
    { id: "voice", label: "Clone de Voz ou Dublagem" }
  ];

  // Helper categories
  const categoriesMap = {
    all: "Todos",
    text: "Escrita & Conversação",
    code: "Geração de Código & Apps",
    image: "Design & Imagens",
    video: "Geração de Vídeo",
    audio: "Música & Vozes de IA",
    productivity: "Estudos & Produtividade"
  };

  // Check if server is configured and get initial catalog
  useEffect(() => {
    fetch("/api/health")
      .then(res => res.json())
      .then(data => {
        setGeminiActive(data.geminiConfigured);
      })
      .catch(() => {
        setGeminiActive(false);
      });

    fetchCatalog();
  }, []);

  const fetchCatalog = async () => {
    try {
      const res = await fetch("/api/tools");
      if (res.ok) {
        const data = await res.json();
        setCatalogTools(data);
      }
    } catch {
      setErrorMsg("Falha ao recuperar catálogo offline.");
    }
  };

  // Trigger main query search
  const handleSearch = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const response = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          query: query,
          taskType: diagnosticForm.taskType || undefined,
          budget: freeOnly ? "free" : diagnosticForm.budget,
          experience: diagnosticForm.experience,
          features: diagnosticForm.selectedFeatures
        })
      });

      if (!response.ok) {
        throw new Error("Resposta inesperada do servidor QualAI.");
      }

      const data: RecommendationResponse = await response.json();
      
      // Filter tools if "freeOnly" config is toggled
      if (freeOnly) {
        data.tools = data.tools.filter(t => t.priceModel === "Free" || t.priceModel === "Freemium");
      }

      setRecommendations(data);
      setHasSearched(true);
      setActiveTab("search");
    } catch (err: any) {
      console.error(err);
      setErrorMsg("Incapaz de obter respostas do motor QualAI. Utilizando busca de contingência.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectDiagnosticTask = (taskName: string) => {
    setDiagnosticForm(prev => ({ ...prev, taskType: taskName }));
  };

  const toggleFeature = (featureId: string) => {
    setDiagnosticForm(prev => {
      const alreadyChecked = prev.selectedFeatures.includes(featureId);
      return {
        ...prev,
        selectedFeatures: alreadyChecked 
          ? prev.selectedFeatures.filter(f => f !== featureId)
          : [...prev.selectedFeatures, featureId]
      };
    });
  };

  // Pre-fill search with custom triggers
  const fillSampleSearch = (term: string) => {
    setQuery(term);
    setDiagnosticForm({
      taskType: "",
      budget: "any",
      experience: "beginner",
      selectedFeatures: []
    });
    // Triggers search automatically
    setTimeout(() => {
      const form = document.getElementById("searchForm") as HTMLFormElement;
      if (form) form.requestSubmit();
    }, 100);
  };

  const handleApplyDiagnostic = async () => {
    setShowDiagnostic(false);
    // Auto-generate query based on chosen attributes for best results
    let autoQuery = query.trim();
    if (!autoQuery) {
      autoQuery = `Diagnóstico: IA de ${diagnosticForm.taskType || "geral"} para nível ${diagnosticForm.experience}`;
    }
    setQuery(autoQuery);
    await handleSearch();
  };

  return (
    <div className="bg-[#131313] min-h-screen text-[#e2e2e2] flex flex-col justify-between font-sans selection:bg-brand-blue relative overflow-x-hidden">
      
      {/* Background Image with Overlay mapped dynamically to the exact static satellite mockup image */}
      <div className="fixed inset-0 z-0">
        <img 
          alt="Planeta Terra de noite visto do espaço com redes conectadas" 
          className="w-full h-full object-cover select-none pointer-events-none opacity-40 md:opacity-50" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAv9xl8hwZ4I2qHVnnG9PGneLCZT7CD-Np843JzPJ4ViIqrqOJMMyq3EqCAQOMRyadAvUx48XrByfcTcn9ZumCeGkpfC_PCTu8Jd8agYilTukhPT3drBe0FnogToGSdfL4jVLOqVjAnSVavL9W1NPeCGUwu7khAyUc-q6L5rDX5phHIh1vWGBDBT5F1ju_fTxpU3nXszNomEjwUVTaTqxebtXAVCTZ3cdruWZkdhClN4dBWiueW6Uga5Gmidg1_CCd26VINUtlR8XU"
        />
        <div className="absolute inset-0 bg-[#131313]/70 backdrop-blur-xs"></div>
      </div>

      {/* Main Container Core */}
      <div className="relative z-10 flex-grow flex flex-col justify-between">
        
        {/* Header Module */}
        <Header 
          freeOnly={freeOnly}
          setFreeOnly={setFreeOnly}
          neoShadows={neoShadows}
          setNeoShadows={setNeoShadows}
          geminiActive={geminiActive}
        />

        {/* Outer Grid alignment with padding */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-6 flex flex-col items-center">
          
          {/* Main Search Panel View */}
          {!hasSearched && !showDiagnostic ? (
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto py-12 text-center">
              
              <h1 
                id="main-title"
                className="font-display font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight mb-8 drop-shadow-md leading-none max-w-3xl selection:text-brand-dark selection:bg-brand-paper"
              >
                Descubra a melhor IA para a sua tarefa em 30 segundos.
              </h1>

              {/* Central Box search interface */}
              <div className="w-full mt-4">
                <form 
                  id="searchForm"
                  onSubmit={handleSearch} 
                  className="w-full flex flex-col md:flex-row items-stretch gap-4"
                >
                  <div className="relative flex-grow">
                    <input 
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="ex: resumir PDF, criar prova infantil, gerar código Python"
                      className="w-full bg-[#e2e2e2] text-[#0e0e0e] font-mono text-base md:text-lg p-5 border-4 border-black font-semibold outline-none focus:border-brand-blue placeholder:text-[#353535]/60 transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] focus:shadow-[4px_4px_0px_0px_#3B82F6]"
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    className="bg-[#3b82f6] text-white font-mono text-sm md:text-base font-bold uppercase py-5 px-8 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] active:translate-y-[2px] transition-all flex items-center justify-center gap-2 cursor-pointer cursor-pointer hover:bg-blue-600"
                  >
                    <span>Buscar</span>
                    <Search className="w-5 h-5 text-white" />
                  </button>
                </form>

                {/* Sub Action Button Diagnóstico (matches screenshot style) */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => setShowDiagnostic(true)}
                    className="inline-flex items-center gap-2 bg-[#e2e2e2] text-[#0e0e0e] font-mono text-xs md:text-sm font-bold px-5 py-3 border-4 border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:translate-y-[2px] active:shadow-none transition-all group cursor-pointer"
                  >
                    <span>Não encontrou? Quero diagnóstico</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("catalog");
                      setHasSearched(true);
                    }}
                    className="inline-flex items-center gap-2 bg-[#1f1f1f] text-white font-mono text-xs md:text-sm font-bold px-5 py-3 border-4 border border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] active:translate-y-[2px] transition-all cursor-pointer hover:bg-zinc-800"
                  >
                    <FolderOpen className="w-4 h-4 text-brand-blue" />
                    <span>Ver Catálogo Completo</span>
                  </button>
                </div>

                {/* Suggested Shortcut Chips */}
                <div className="mt-12">
                  <span className="text-zinc-400 font-mono text-xs block mb-3 uppercase tracking-widest">Atalhos Populares</span>
                  <div className="flex flex-wrap justify-center gap-2">
                    {[
                      { text: "Copiar Voz", query: "clonar voz humana em português" },
                      { text: "Fazer Slide", query: "criar apresentações de slides" },
                      { text: "Logo Editável", query: "imagens vetorizadas SVG para logotipo" },
                      { text: "Código de App", query: "gerar código de tela React e Tailwind" },
                      { text: "Estudar Concurso", query: "tutor inteligente com meus PDFs" }
                    ].map((chip) => (
                      <button
                        key={chip.text}
                        onClick={() => fillSampleSearch(chip.query)}
                        className="bg-zinc-900 hover:bg-black border border-zinc-700 text-xs text-zinc-300 px-3.5 py-1.5 font-mono cursor-pointer transition-all hover:border-brand-blue"
                      >
                        {chip.text}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ) : null}

          {/* Diagnostic Wizard Panel UI */}
          {showDiagnostic ? (
            <div className="w-full max-w-3xl bg-[#e2e2e2] text-black border-4 border-black p-6 md:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] font-mono selection:bg-zinc-200">
              <div className="flex justify-between items-center border-b-4 border-black pb-4 mb-6">
                <h2 className="text-xl md:text-2xl font-black uppercase text-brand-blue flex items-center gap-2">
                  <Cpu className="w-6 h-6 animate-pulse" /> Diagnóstico QualAI
                </h2>
                <button 
                  onClick={() => setShowDiagnostic(false)}
                  className="bg-black text-white p-1 hover:bg-rose-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Step 1 Task categorizations selecting grid */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2">
                    1. Qual o tipo principal de atividade?
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                    {[
                      { id: "texto", icon: PenTool, label: "Textos & IA" },
                      { id: "codigo", icon: FileCode, label: "Programar / Tech" },
                      { id: "image", icon: ImageIcon, label: "Design / Fotos" },
                      { id: "video", icon: Video, label: "Filmes / Vídeo" },
                      { id: "audio", icon: Music, label: "Cantar / Áudio" },
                      { id: "productivity", icon: SlidersHorizontal, label: "Estudo & Trabalho" }
                    ].map((categ) => {
                      const IconNode = categ.icon;
                      const isSelected = diagnosticForm.taskType === categ.id;
                      return (
                        <button
                          key={categ.id}
                          type="button"
                          onClick={() => handleSelectDiagnosticTask(categ.id)}
                          className={`flex items-center gap-2 p-3.5 border-2 border-black font-bold uppercase text-xs transition-all text-left cursor-pointer
                            ${isSelected ? "bg-[#3B82F6] text-white shadow-none translate-y-0.5" : "bg-[#F5F5F5] hover:bg-zinc-200 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"}
                          `}
                        >
                          <IconNode className="w-4 h-4 shrink-0" />
                          <span>{categ.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 2 Pricing constraints */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2">
                    2. Restrição de Investimento / Preço
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {[
                      { id: "free", label: "Apenas 100% Grátis", comment: "Sem assinaturas obrigatórias" },
                      { id: "freemium", label: "Grátis ou Freemium", comment: "Perfeito para testar recursos" },
                      { id: "any", label: "Qualquer Modelo", comment: "Inclui ferramentas pagas de ponta" }
                    ].map((opt) => {
                      const isSelected = diagnosticForm.budget === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setDiagnosticForm(prev => ({ ...prev, budget: opt.id }))}
                          className={`p-3 border-2 border-black font-bold uppercase text-xs text-left transition-all cursor-pointer
                            ${isSelected ? "bg-black text-white" : "bg-[#F5F5F5] hover:bg-zinc-200"}
                          `}
                        >
                          <div>{opt.label}</div>
                          <div className={`text-[10px] font-normal lowercase mt-0.5 ${isSelected ? "text-zinc-400" : "text-zinc-600"}`}>
                            {opt.comment}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 3 Ease of Use experience levels */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-2">
                    3. Seu nível técnico em computação/IA
                  </label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    {[
                      { id: "beginner", title: "Iniciante", p: "Estilo chat amigável" },
                      { id: "intermediate", title: "Intermediário", p: "Requer alguma instrução" },
                      { id: "advanced", title: "Avançado", p: "Configurações profundas / API" }
                    ].map((lvl) => {
                      const isSelected = diagnosticForm.experience === lvl.id;
                      return (
                        <button
                          key={lvl.id}
                          type="button"
                          onClick={() => setDiagnosticForm(prev => ({ ...prev, experience: lvl.id }))}
                          className={`flex-1 p-3 border-2 border-black font-bold uppercase text-xs text-center transition-all cursor-pointer
                            ${isSelected ? "bg-[#3B82F6] text-white" : "bg-[#F5F5F5] hover:bg-zinc-200"}
                          `}
                        >
                          {lvl.title} <span className="font-mono text-[9px] lowercase block opacity-80">{lvl.p}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Step 4 Special capabilities checks */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-zinc-700 mb-1">
                    4. Recursos Específicos Necessários
                  </label>
                  <p className="text-[10px] text-zinc-600 mb-2">Selecione quantos recursos adicionais desejar para afinar o score.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {featureOptions.map((feat) => {
                      const isChecked = diagnosticForm.selectedFeatures.includes(feat.id);
                      return (
                        <button
                          key={feat.id}
                          type="button"
                          onClick={() => toggleFeature(feat.id)}
                          className={`flex items-center gap-3 p-3 border-2 border-black text-left text-xs font-mono font-bold uppercase transition-all cursor-pointer
                            ${isChecked ? "bg-zinc-900 text-white" : "bg-[#F5F5F5] text-zinc-800 hover:bg-zinc-200"}
                          `}
                        >
                          <div className={`w-5 h-5 border-2 border-black flex items-center justify-center shrink-0 ${isChecked ? "bg-green-400" : "bg-white"}`}>
                            {isChecked && <div className="w-2.5 h-2.5 bg-black" />}
                          </div>
                          <span>{feat.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Execute diagnostic trigger */}
                <div className="pt-4 border-t-2 border-black flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={handleApplyDiagnostic}
                    disabled={isLoading}
                    className="flex-grow bg-[#3B82F6] text-white font-mono font-bold uppercase px-6 py-4 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-y-[-2px] active:translate-y-[2px] transition-all cursor-pointer text-center flex items-center justify-center gap-2"
                  >
                    <span>CONCLUIR DIAGNÓSTICO E GERAR</span>
                    <Sparkles className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setShowDiagnostic(false)}
                    className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase px-6 py-4 border-4 border-black transition-all cursor-pointer text-center"
                  >
                    Cancelar
                  </button>
                </div>

              </div>
            </div>
          ) : null}

          {/* Results Board Header with queries, reset tools and diagnostic triggers */}
          {hasSearched && (
            <div className="w-full">
              
              {/* Core Navigation Board Header */}
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 mb-8 bg-[#F5F5F5] text-black border-4 border-black p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                
                <div className="flex items-center gap-2 md:gap-4 flex-wrap">
                  <button
                    onClick={() => {
                      setActiveTab("search");
                    }}
                    className={`font-mono text-xs md:text-sm font-bold uppercase px-4 py-2 border-2 border-black cursor-pointer
                      ${activeTab === "search" ? "bg-black text-white" : "bg-[#e2e2e2] hover:bg-zinc-300"}
                    `}
                  >
                    Resultado da Busca
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("catalog");
                    }}
                    className={`font-mono text-xs md:text-sm font-bold uppercase px-4 py-2 border-2 border-black cursor-pointer
                      ${activeTab === "catalog" ? "bg-black text-white" : "bg-[#e2e2e2] hover:bg-zinc-300"}
                    `}
                  >
                    Ver Todas Cadastradas
                  </button>
                </div>

                {/* Inline Quick Search bar */}
                <form 
                  onSubmit={handleSearch}
                  className="flex items-center gap-2 border-2 md:border-4 border-black bg-white px-2 py-1 max-w-sm w-full font-mono text-sm"
                >
                  <Search className="w-4 h-4 text-zinc-500 shrink-0" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Refinar busca rápida..."
                    className="w-full bg-transparent border-none outline-none text-black font-semibold placeholder:text-zinc-400 py-1"
                  />
                  <button type="submit" className="text-zinc-600 hover:text-black font-bold uppercase text-xs cursor-pointer">
                    IR
                  </button>
                </form>

                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setQuery("");
                      setRecommendations(null);
                      setHasSearched(false);
                      setShowDiagnostic(false);
                    }}
                    className="bg-[#e2e2e2] text-black hover:bg-zinc-300 px-3 py-2 border-2 border-black font-mono text-xs font-bold uppercase shrink-0 transition-colors cursor-pointer"
                  >
                    Voltar ao Início
                  </button>
                </div>

              </div>

              {/* Loader Spinner */}
              {isLoading && (
                <div className="w-full flex flex-col items-center justify-center py-20 bg-black/40 border-4 border-black font-mono my-8">
                  <RefreshCw className="w-10 h-10 text-brand-blue animate-spin mb-4" />
                  <p className="font-bold uppercase tracking-widest text-[#e2e2e2] text-sm text-center">
                    QualAI Motor de Decisão está calculando a pontuação ideal...
                  </p>
                  <p className="text-xs text-zinc-400 mt-2">Cruzando critérios de custo, inteligência e localidade.</p>
                </div>
              )}

              {/* Error Trigger Notice Banner */}
              {errorMsg && !isLoading && (
                <div className="mb-6 bg-amber-100 border-4 border-amber-500 text-amber-900 p-4 font-mono text-xs md:text-sm flex items-center justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0" />
                    <span><b>Aviso:</b> {errorMsg}</span>
                  </div>
                  <button 
                    onClick={() => setErrorMsg(null)} 
                    className="font-bold text-amber-700 hover:text-black uppercase text-xs"
                  >
                    [Ignorar]
                  </button>
                </div>
              )}

              {/* Active Tab: RESULTS DISPLAY */}
              {activeTab === "search" && !isLoading && (
                <div className="space-y-8">
                  
                  {/* Verdict Block */}
                  {recommendations && (
                    <div className="bg-[#1f1f1f] border-4 border border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-mono text-xs md:text-sm">
                      <div className="flex items-center gap-2 text-brand-blue font-bold tracking-wider uppercase mb-1">
                        <Cpu className="w-5 h-5 text-brand-blue" /> Veredito de Match QualAI
                      </div>
                      <p className="text-zinc-300 leading-relaxed font-semibold">
                        {recommendations.customExplanation}
                      </p>
                      
                      <div className="mt-3 flex gap-2 items-center flex-wrap">
                        <span className="text-[10px] uppercase font-mono bg-zinc-800 text-zinc-400 px-2 py-1">
                          Calculado por: {recommendations.geminiEnhanced ? "Motor de IA Gemini 3.5" : "Processamento Semântico Local"}
                        </span>
                        {freeOnly && (
                          <span className="text-[10px] uppercase font-mono bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-1">
                            Filtro: Apenas Gratuitas Ativo
                          </span>
                        )}
                        {query && (
                          <span className="text-[10px] uppercase font-mono bg-blue-950 text-blue-300 border border-blue-900 px-2 py-1">
                            Foco: "{query}"
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Recommendation Grid Items */}
                  {recommendations && recommendations.tools.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {recommendations.tools.map((tool, index) => {
                        return (
                          <div 
                            key={tool.id}
                            className={`bg-[#e2e2e2] text-black border-4 border-black flex flex-col justify-between transition-all relative
                              ${neoShadows ? "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]" : "shadow-lg"}
                            `}
                          >
                            {/* Accent indicator ribbon for top matches */}
                            <div className="absolute top-0 left-0 w-full h-2 bg-brand-blue" />

                            <div className="p-5 font-mono pt-6">
                              {/* Header Meta Line with badge */}
                              <div className="flex justify-between items-start gap-2 mb-3">
                                <span className="bg-black text-rose-400 text-[10px] px-2 py-1 font-bold tracking-widest uppercase">
                                  #{index + 1} RECOMENDADA
                                </span>
                                
                                <span className={`text-[11px] font-black border border-black px-1.5 py-0.5
                                  ${tool.priceModel === "Free" ? "bg-emerald-300 text-black" : tool.priceModel === "Freemium" ? "bg-amber-300 text-black" : "bg-rose-300 text-black"}
                                `}>
                                  {tool.priceModel.toUpperCase()}
                                </span>
                              </div>

                              {/* Title with Match score */}
                              <div className="mb-4">
                                <h3 className="font-display text-xl font-extrabold uppercase line-clamp-1 leading-tight mb-1">
                                  {tool.name}
                                </h3>
                                
                                <span className="text-xs py-0.5 px-1.5 bg-brand-blue/15 text-brand-blue font-bold border border-brand-blue/30 inline-block">
                                  {tool.score}% de Correspondência
                                </span>
                              </div>

                              {/* Descriptions */}
                              <p className="text-xs text-zinc-800 font-sans font-semibold mb-4 leading-relaxed line-clamp-3">
                                {tool.description}
                              </p>

                              {/* Key Features bullet boxes labels */}
                              <div className="mb-4 space-y-1">
                                <span className="text-[9px] uppercase font-bold text-zinc-500 block mb-1">Destaques Principais:</span>
                                <div className="flex flex-wrap gap-1">
                                  {tool.keyFeatures.map((feat) => (
                                    <span key={feat} className="text-[9px] font-bold uppercase bg-black text-[#e2e2e2] px-2 py-0.5 border border-black inline-block">
                                      {feat}
                                    </span>
                                  ))}
                                </div>
                              </div>

                              {/* Positives and negs details boxes in hard panel */}
                              <div className="border-t-2 border-dashed border-zinc-400 pt-3 space-y-2 text-[11px]">
                                <div>
                                  <span className="font-bold text-emerald-800 uppercase block">✓ Ponto Forte:</span>
                                  <p className="text-zinc-700 font-sans leading-tight mt-0.5">{tool.strength}</p>
                                </div>
                                <div className="pt-1">
                                  <span className="font-bold text-[#93000a] uppercase block">✗ Limitação:</span>
                                  <p className="text-zinc-700 font-sans leading-tight mt-0.5">{tool.weakness}</p>
                                </div>
                              </div>
                            </div>

                            {/* bottom actions ribbon panel */}
                            <div className="bg-[#1f1f1f] text-[#e2e2e2] p-4 border-t-4 border-black font-mono text-center flex items-center justify-between">
                              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                                {tool.priceModel === "Paid" ? "Apenas plano pago" : "Uso grátis disponível"}
                              </span>
                              
                              <a 
                                href={tool.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="bg-[#e2e2e2] text-black hover:bg-brand-blue hover:text-[#e2e2e2] font-black uppercase text-xs py-2 px-3.5 border-2 border-black tracking-tight inline-flex items-center gap-1.5 transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none hover:translate-y-[-1px]"
                              >
                                <span>Acessar IA</span>
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            </div>

                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="w-full bg-[#1e1e1e] border-4 border-black p-8 text-center font-mono my-8">
                      <HelpCircle className="w-12 h-12 text-zinc-500 mx-auto mb-3" />
                      <h4 className="font-bold uppercase text-lg text-white mb-2">Nenhuma correspondência perfeita</h4>
                      <p className="text-zinc-400 text-sm max-w-md mx-auto">
                        Incapaz de mapear seu critério exato. Oferecemos opções populares em nosso catálogo ou ajuste as configurações de exclusão de IAs pagas.
                      </p>
                      <button
                        onClick={() => {
                          setFreeOnly(false);
                          fillSampleSearch("");
                        }}
                        className="mt-4 bg-[#F5F5F5] text-black font-black uppercase text-xs px-4 py-2 border-2 border-black inline-block cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
                      >
                        Limpar Filtros Recusados
                      </button>
                    </div>
                  )}

                  {/* Suggest Diagnostic flow on bottom too */}
                  <div className="bg-zinc-900 border-4 border-black p-6 font-mono text-center flex flex-col items-center justify-center">
                    <h4 className="font-bold uppercase text-brand-blue mb-1 text-sm md:text-base">
                      Ainda com dúvidas de qual é a IA ideal para sua empresa ou tese?
                    </h4>
                    <p className="text-xs text-zinc-400 mb-4 max-w-xl">
                      Nosso algoritmo interativo estendido analisa seu limite técnico, objetivos finais e preferências para te fornecer um diagnóstico perfeito.
                    </p>
                    <button
                      onClick={() => setShowDiagnostic(true)}
                      className="bg-[#e2e2e2] text-black font-black uppercase text-xs py-3 px-6 border-4 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:shadow-none transition-all hover:translate-y-[-1px] cursor-pointer inline-flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-brand-blue" />
                      <span>Iniciar Diagnóstico Avançado</span>
                    </button>
                  </div>

                </div>
              )}

              {/* Active Tab: TOTAL SYSTEM CATALOG DIRECTORY LISTINGS */}
              {activeTab === "catalog" && (
                <div>
                  {/* Tabs Category Filter Header Strip */}
                  <div className="flex flex-wrap gap-2 mb-6 border-b-4 border-black pb-4">
                    {Object.entries(categoriesMap).map(([key, value]) => (
                      <button
                        key={key}
                        onClick={() => setCatalogCategory(key)}
                        className={`font-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-black cursor-pointer transition-all
                          ${catalogCategory === key ? "bg-black text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}
                        `}
                      >
                        {value}
                      </button>
                    ))}
                  </div>

                  {/* Catalog display cards list */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {catalogTools
                      .filter(tool => catalogCategory === "all" || tool.category === catalogCategory)
                      .map((tool) => (
                        <div 
                          key={tool.id}
                          className="bg-[#e2e2e2] text-black border-4 border-black p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex justify-between items-center mb-3 font-mono">
                              <span className="text-[9px] uppercase font-black bg-zinc-900 text-[#e2e2e2] px-2 py-0.5">
                                {categoriesMap[tool.category]}
                              </span>
                              <span className={`text-[10px] uppercase font-black px-1.5 border border-black
                                ${tool.priceModel === "Free" ? "bg-emerald-300" : tool.priceModel === "Freemium" ? "bg-amber-300" : "bg-rose-300"}
                              `}>
                                {tool.priceModel}
                              </span>
                            </div>

                            <h4 className="font-display font-extrabold text-lg uppercase leading-tight text-zinc-900 mb-1">
                              {tool.name}
                            </h4>
                            
                            <p className="text-xs text-zinc-800 font-sans mb-4 leading-relaxed line-clamp-3 font-medium">
                              {tool.description}
                            </p>

                            <div className="border-t border-zinc-400 pt-2 text-[10px] space-y-1">
                              <div><span className="font-bold text-zinc-700">Por que escolher:</span> {tool.whyChoose}</div>
                              <div><span className="font-bold text-zinc-700">Custo Geral:</span> {tool.priceDetails}</div>
                            </div>
                          </div>

                          <div className="mt-4 pt-3 border-t border-dashed border-zinc-400 flex items-center justify-between font-mono">
                            <span className="text-[10px] font-bold text-zinc-600 block shrink-0">
                              {tool.isPopular ? "🔥 SUPER POPULAR" : "✓ Rígido Exame"}
                            </span>
                            
                            <a 
                              href={tool.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-brand-blue font-black hover:underline uppercase text-xs inline-flex items-center gap-1 cursor-pointer"
                            >
                              <span>Acessar</span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      ))}
                  </div>

                </div>
              )}

            </div>
          )}

        </main>

        {/* Footer exactly mirroring layout footer of original HTML */}
        <footer className="relative z-10 w-full flex flex-col md:flex-row justify-center items-center gap-4 py-8 font-mono text-xs text-[#e2e2e2]/80 mt-12 bg-transparent select-none">
          <span>© 2024 QualAI - Motor de Decisão</span>
          <div className="flex gap-4">
            <button 
              onClick={() => {
                setShowDiagnostic(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white cursor-pointer hover:underline transition-all"
            >
              Diagnóstico
            </button>
            <span className="opacity-40 select-none">|</span>
            <a href="#" className="hover:text-white hover:underline transition-colors">Termos</a>
            <span className="opacity-40 select-none">|</span>
            <a href="#" className="hover:text-white hover:underline transition-colors">Privacidade</a>
          </div>
        </footer>

      </div>

    </div>
  );
}
