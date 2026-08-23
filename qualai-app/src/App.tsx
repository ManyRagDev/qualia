import { useState, useEffect, FormEvent } from "react";
import {
  Search,
  ArrowRight,
  Cpu,
  ExternalLink,
  SlidersHorizontal,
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
  FolderOpen,
  Terminal,
  FileText
} from "lucide-react";
import Header from "./components/Header";
import LegalPage from "./components/LegalPage";
import { AITool, RecommendationResponse } from "./types";

export default function App() {
  // Simple SPA routing states
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, "", path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Lead Capture State
  const [leadEmail, setLeadEmail] = useState("");
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [leadLoading, setLeadLoading] = useState(false);

  const handleLeadSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!leadEmail) return;
    setLeadLoading(true);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: leadEmail, query: query })
      });
      if (res.ok) {
        setLeadSubmitted(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLeadLoading(false);
    }
  };

  const shareOnWhatsApp = (toolName: string) => {
    const text = `Descobri que a melhor IA para a minha tarefa de "${query}" é o ${toolName} usando o QualAI! Faça seu diagnóstico gratuito também em: ${window.location.origin}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
  };

  const LeadCaptureCard = () => {
    const searchTopic = query ? `IA de "${query}"` : "esta IA específica";
    
    return (
      <div className={`bg-yellow-400 text-black border-[4px] border-black p-6 flex flex-col justify-between relative select-none rounded-none
        ${neoShadows ? "neo-shadow-lg" : "shadow-lg"}
      `}>
        <div className="font-mono">
          <span className="bg-black text-white text-[10px] px-2 py-1 font-bold tracking-widest uppercase inline-block mb-3">
            🥗 CURADORIA DO AMANHÃ
          </span>
          <h3 className="font-display text-lg font-extrabold uppercase leading-tight mb-2">
            Quer a IA Perfeita para isso?
          </h3>
          <p className="text-xs text-zinc-900 font-sans font-semibold mb-4 leading-relaxed font-bold">
            Identificamos que você precisa de uma {searchTopic} no Brasil. Já estamos mapeando e testando as melhores opções de nicho com programas de afiliados ativos!
          </p>
        </div>

        {leadSubmitted ? (
          <div className="bg-black text-green-400 border-2 border-black p-3 font-mono text-xs font-bold text-center">
            ✓ E-mail salvo! Notificaremos você em breve.
          </div>
        ) : (
          <form onSubmit={handleLeadSubmit} className="space-y-2 mt-2">
            <input
              type="email"
              required
              value={leadEmail}
              onChange={(e) => setLeadEmail(e.target.value)}
              placeholder="Seu melhor e-mail profissional..."
              className="w-full bg-white text-black border-2 border-black px-3 py-2 text-xs font-mono placeholder:text-zinc-500 focus:outline-none focus:bg-zinc-50"
              disabled={leadLoading}
            />
            <button
              type="submit"
              disabled={leadLoading}
              className="w-full bg-black text-white hover:bg-zinc-800 font-mono font-bold uppercase text-xs py-2 px-4 border-2 border-black transition-all cursor-pointer text-center font-bold"
            >
              {leadLoading ? "Cadastrando..." : "Avisar-me ao homologar!"}
            </button>
          </form>
        )}
      </div>
    );
  };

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
  const [diagnosticStep, setDiagnosticStep] = useState(0);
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

  // Diagnostic task categories
  const diagnosticCategories = [
    { id: "texto", icon: PenTool, label: "Textos & IA" },
    { id: "codigo", icon: FileCode, label: "Programar / Tech" },
    { id: "image", icon: ImageIcon, label: "Design / Fotos" },
    { id: "video", icon: Video, label: "Filmes / Vídeo" },
    { id: "audio", icon: Music, label: "Cantar / Áudio" },
    { id: "productivity", icon: SlidersHorizontal, label: "Estudo & Trabalho" }
  ];

  // Helper categories
  const categoriesMap: Record<string, string> = {
    all: "Todos",
    text: "Escrita & Conversação",
    code: "Geração de Código & Apps",
    image: "Design & Imagens",
    video: "Geração de Vídeo",
    audio: "Música & Vozes de IA",
    productivity: "Estudos & Produtividade"
  };

  // Prevent body scroll when modal is open (from code01_gemini)
  useEffect(() => {
    if (showDiagnostic) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [showDiagnostic]);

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
    <div className="relative min-h-screen bg-[#020817] text-[#F5F5F5] font-['Inter',sans-serif] overflow-hidden selection:bg-[#3B82F6] selection:text-white">

      {/* ===== Cinematic Background with Satellite Image (from code01_gemini) ===== */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 cinematic-bg bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3544&auto=format&fit=crop')" }}
        />
        {/* Dark overlay for legibility and nocturnal tone */}
        <div className="absolute inset-0 bg-[#020817]/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-[#020817]/40" />
      </div>

      {/* Main Container Core */}
      <div className="relative z-10 flex flex-col min-h-screen">

        {/* Header Module */}
        <Header
          freeOnly={freeOnly}
          setFreeOnly={setFreeOnly}
          neoShadows={neoShadows}
          setNeoShadows={setNeoShadows}
          geminiActive={geminiActive}
        />

        {/* Outer Grid alignment */}
        <main className="flex-grow w-full max-w-7xl mx-auto px-4 md:px-12 py-6 flex flex-col items-center">

          {/* ===== Legal Page view ===== */}
          {currentPath === "/termos" && (
            <LegalPage type="termos" onBack={() => navigateTo("/")} neoShadows={neoShadows} />
          )}
          {currentPath === "/privacidade" && (
            <LegalPage type="privacidade" onBack={() => navigateTo("/")} neoShadows={neoShadows} />
          )}
          {currentPath === "/sobre" && (
            <LegalPage type="sobre" onBack={() => navigateTo("/")} neoShadows={neoShadows} />
          )}

          {/* ===== Main Search Panel View (Landing Page) ===== */}
          {currentPath === "/" && !hasSearched && !showDiagnostic ? (
            <div className="w-full max-w-4xl mx-auto flex flex-col items-center justify-center my-auto py-12 text-center">

              {/* Punchy Neobrutalist Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-['DM_Sans'] font-extrabold text-center mb-6 leading-[1.15] tracking-[-0.03em] text-[#F5F5F5]">
                Pare de adivinhar. Encontre a <br className="hidden sm:inline" />
                <span className="relative inline-block px-4 py-1 mx-1 my-1 rotate-[-1.5deg] bg-yellow-400 text-black border-[4px] border-black neo-shadow-sm select-none">
                  IA Certa
                </span>{" "}
                para sua tarefa.
              </h1>

              {/* Value Proposition Subtitle */}
              <p className="text-base sm:text-lg md:text-xl font-['DM_Sans'] text-center mb-8 md:mb-12 text-[#F5F5F5]/75 max-w-2xl leading-relaxed tracking-tight">
                Explore e filtre as principais ferramentas de IA em uma <span className="text-[#3B82F6] font-bold">base atualizada diariamente</span>.
              </p>

              {/* Central Box search interface */}
              <div className="w-full mt-4">
                <form
                  id="searchForm"
                  onSubmit={handleSearch}
                  className="w-full flex flex-col md:flex-row gap-0"
                >
                  <div className="flex-1 relative group">
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="ex: resumir PDF, criar prova infantil, gerar código Python"
                      className="w-full h-16 md:h-20 bg-[#F5F5F5] text-black border-[4px] border-black border-b-0 md:border-b-[4px] md:border-r-0 neo-shadow-lg md:neo-shadow-none md:shadow-[0px_8px_0px_0px_#000] px-6 text-lg md:text-xl font-['Inter'] placeholder-black/40 focus:outline-none focus:bg-white transition-colors"
                      disabled={isLoading}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full md:w-auto h-16 md:h-20 bg-[#3B82F6] text-white border-[4px] border-black border-t-0 md:border-t-[4px] px-8 md:px-10 flex items-center justify-center gap-3 text-lg font-bold uppercase tracking-wide neo-shadow-lg neo-button-hover hover:bg-[#2563eb] disabled:opacity-80"
                  >
                    {isLoading ? (
                      <div className="animate-spin h-6 w-6 border-[3px] border-white border-t-transparent rounded-full" />
                    ) : (
                      <>
                        Buscar <Search size={24} strokeWidth={3} />
                      </>
                    )}
                  </button>
                </form>

                {/* Sub Action Buttons */}
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => setShowDiagnostic(true)}
                    className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-6 py-3 font-['JetBrains_Mono'] text-sm font-bold flex items-center gap-3 neo-button-hover"
                  >
                    Não encontrou? Quero diagnóstico <ArrowRight size={18} strokeWidth={3} />
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab("catalog");
                      setHasSearched(true);
                    }}
                    className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-6 py-3 font-['JetBrains_Mono'] text-sm font-bold flex items-center gap-3 neo-button-hover hover:bg-zinc-100"
                  >
                    <FolderOpen className="w-4 h-4 text-brand-blue" />
                    <span>Ver Catálogo Completo</span>
                  </button>
                </div>

                {/* Suggested Shortcut Chips */}
                <div className="mt-12">
                  <span className="text-zinc-400 font-mono text-xs block mb-3 uppercase tracking-widest text-center">Atalhos Populares</span>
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
                        className="bg-zinc-900/90 text-zinc-100 hover:bg-yellow-400 hover:text-black border-2 border-black px-3.5 py-2 font-mono text-xs font-bold cursor-pointer transition-all hover:translate-y-[-2px] active:translate-y-0 neo-shadow-sm hover:shadow-none"
                      >
                        {chip.text}
                      </button>
                    ))}
                  </div>
                </div>

              </div>

            </div>
          ) : null}

          {/* ===== Diagnostic Wizard Panel (4-Steps + Progress Bar from code01_gemini) ===== */}
          {showDiagnostic ? (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-[#020817]/80">
              <div className="bg-[#F5F5F5] border-[4px] border-black neo-shadow-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto text-black relative flex flex-col font-['Inter']">

                {/* Modal Header */}
                <div className="border-b-[4px] border-black p-4 flex justify-between items-center bg-[#3B82F6] text-white">
                  <h2 className="font-['DM_Sans'] font-bold text-xl uppercase tracking-tight flex items-center gap-2">
                    <Cpu className="w-5 h-5" /> Motor de Diagnóstico
                  </h2>
                  <button
                    onClick={() => setShowDiagnostic(false)}
                    className="bg-black text-white p-1 hover:bg-white hover:text-black transition-colors"
                  >
                    <X size={24} />
                  </button>
                </div>

                {/* Progress Nodes Bar (from code01_gemini) */}
                <div className="flex items-center gap-4 px-6 md:px-10 pt-6 mb-2">
                  <div className={`w-4 h-4 border-2 border-black ${diagnosticStep >= 0 ? 'bg-[#3B82F6]' : 'bg-white'}`} />
                  <div className="h-[2px] flex-1 bg-black" />
                  <div className={`w-4 h-4 border-2 border-black ${diagnosticStep >= 1 ? 'bg-[#3B82F6]' : 'bg-white'}`} />
                  <div className="h-[2px] flex-1 bg-black" />
                  <div className={`w-4 h-4 border-2 border-black ${diagnosticStep >= 2 ? 'bg-[#3B82F6]' : 'bg-white'}`} />
                  <div className="h-[2px] flex-1 bg-black" />
                  <div className={`w-4 h-4 border-2 border-black ${diagnosticStep >= 3 ? 'bg-[#3B82F6]' : 'bg-white'}`} />
                </div>

                {/* Step 0: Task Type */}
                {diagnosticStep === 0 && (
                  <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-bold mb-2">1. Qual o tipo principal de atividade?</h3>
                    <p className="text-black/70 mb-6 font-['JetBrains_Mono'] text-sm">Selecione a categoria que melhor descreve a sua necessidade.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {diagnosticCategories.map((categ) => {
                        const IconNode = categ.icon;
                        const isSelected = diagnosticForm.taskType === categ.id;
                        return (
                          <button
                            key={categ.id}
                            type="button"
                            onClick={() => {
                              handleSelectDiagnosticTask(categ.id);
                              setDiagnosticStep(1);
                            }}
                            className={`flex flex-col items-center gap-2 p-4 border-[3px] border-black font-bold text-sm transition-all text-center cursor-pointer neo-button-hover
                              ${isSelected ? "bg-[#3B82F6] text-white" : "bg-white hover:bg-[#3B82F6] hover:text-white group"}
                            `}
                          >
                            <div className={`p-2 w-fit ${isSelected ? "bg-white text-[#3B82F6]" : "bg-black text-white group-hover:bg-white group-hover:text-[#3B82F6]"}`}>
                              <IconNode className="w-5 h-5" />
                            </div>
                            <span>{categ.label}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-6 flex justify-end border-t-2 border-black pt-4">
                      <button
                        onClick={() => setShowDiagnostic(false)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase text-xs px-6 py-3 border-[3px] border-black transition-all cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 1: Budget */}
                {diagnosticStep === 1 && (
                  <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-bold mb-2">2. Restrição de Investimento / Preço</h3>
                    <p className="text-black/70 mb-6 font-['JetBrains_Mono'] text-sm">Escolha o modelo de precificação ideal para você.</p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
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
                            onClick={() => {
                              setDiagnosticForm(prev => ({ ...prev, budget: opt.id }));
                              setDiagnosticStep(2);
                            }}
                            className={`p-4 border-[3px] border-black font-bold uppercase text-sm text-left transition-all cursor-pointer neo-button-hover
                              ${isSelected ? "bg-black text-white" : "bg-white hover:bg-zinc-200"}
                            `}
                          >
                            <div>{opt.label}</div>
                            <div className={`text-xs font-normal lowercase mt-1 ${isSelected ? "text-zinc-400" : "text-zinc-600"}`}>
                              {opt.comment}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-6 flex justify-between border-t-2 border-black pt-4">
                      <button
                        onClick={() => setDiagnosticStep(0)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase text-xs px-6 py-3 border-[3px] border-black transition-all cursor-pointer"
                      >
                        ← Voltar
                      </button>
                      <button
                        onClick={() => setShowDiagnostic(false)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase text-xs px-6 py-3 border-[3px] border-black transition-all cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Experience Level */}
                {diagnosticStep === 2 && (
                  <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-bold mb-2">3. Seu nível técnico em computação/IA</h3>
                    <p className="text-black/70 mb-6 font-['JetBrains_Mono'] text-sm">Isso nos ajuda a filtrar ferramentas compatíveis com sua experiência.</p>
                    <div className="flex flex-col sm:flex-row gap-3">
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
                            onClick={() => {
                              setDiagnosticForm(prev => ({ ...prev, experience: lvl.id }));
                              setDiagnosticStep(3);
                            }}
                            className={`flex-1 p-4 border-[3px] border-black font-bold uppercase text-sm text-center transition-all cursor-pointer neo-button-hover
                              ${isSelected ? "bg-[#3B82F6] text-white" : "bg-white hover:bg-zinc-200"}
                            `}
                          >
                            {lvl.title} <span className="font-mono text-xs lowercase block opacity-80">{lvl.p}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="mt-6 flex justify-between border-t-2 border-black pt-4">
                      <button
                        onClick={() => setDiagnosticStep(1)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase text-xs px-6 py-3 border-[3px] border-black transition-all cursor-pointer"
                      >
                        ← Voltar
                      </button>
                      <button
                        onClick={() => setShowDiagnostic(false)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase text-xs px-6 py-3 border-[3px] border-black transition-all cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Features + Execute */}
                {diagnosticStep === 3 && (
                  <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-bold mb-2">4. Recursos Específicos Necessários</h3>
                    <p className="text-black/70 mb-6 font-['JetBrains_Mono'] text-sm">Selecione quantos recursos adicionais desejar para afinar o score.</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {featureOptions.map((feat) => {
                        const isChecked = diagnosticForm.selectedFeatures.includes(feat.id);
                        return (
                          <button
                            key={feat.id}
                            type="button"
                            onClick={() => toggleFeature(feat.id)}
                            className={`flex items-center gap-3 p-3 border-[3px] border-black text-left text-sm font-mono font-bold uppercase transition-all cursor-pointer
                              ${isChecked ? "bg-zinc-900 text-white" : "bg-white text-zinc-800 hover:bg-zinc-200"}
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

                    {/* Execute diagnostic trigger */}
                    <div className="mt-8 pt-4 border-t-2 border-black flex flex-col sm:flex-row gap-3">
                      <button
                        onClick={handleApplyDiagnostic}
                        disabled={isLoading}
                        className="flex-1 bg-[#3B82F6] text-white font-mono font-bold uppercase px-6 py-4 border-[4px] border-black neo-shadow-lg neo-button-hover hover:bg-[#2563eb] text-center flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>CONCLUIR DIAGNÓSTICO E GERAR</span>
                        <Sparkles className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => setDiagnosticStep(2)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase px-6 py-4 border-[3px] border-black transition-all cursor-pointer"
                      >
                        ← Voltar
                      </button>

                      <button
                        onClick={() => setShowDiagnostic(false)}
                        className="bg-[#F5F5F5] text-black hover:bg-zinc-300 font-mono font-bold uppercase px-6 py-4 border-[3px] border-black transition-all cursor-pointer"
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          ) : null}

          {/* ===== Results Section ===== */}
          {currentPath === "/" && hasSearched && !showDiagnostic && (
            <div className="w-full">

              {/* Core Navigation Board Header */}
              <div className="flex flex-col md:flex-row items-stretch justify-between gap-4 mb-8 bg-[#F5F5F5] text-black border-[4px] border-black p-4 neo-shadow-sm">

                <div className="flex items-center gap-2 md:gap-4 flex-wrap">
                  <button
                    onClick={() => setActiveTab("search")}
                    className={`font-mono text-xs md:text-sm font-bold uppercase px-4 py-2 border-2 border-black cursor-pointer
                      ${activeTab === "search" ? "bg-black text-white" : "bg-[#e2e2e2] hover:bg-zinc-300"}
                    `}
                  >
                    Resultado da Busca
                  </button>

                  <button
                    onClick={() => setActiveTab("catalog")}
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
                <div className="mb-6 bg-amber-100 border-4 border-amber-500 text-amber-900 p-4 font-mono text-xs md:text-sm flex items-center justify-between neo-shadow-sm">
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
                    <div className="bg-[#1f1f1f] border-4 border-black p-5 neo-shadow-sm font-mono text-xs md:text-sm">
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
                            className={`bg-[#e2e2e2] text-black border-[4px] border-black flex flex-col justify-between transition-all relative
                              ${neoShadows ? "neo-shadow-lg hover:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]" : "shadow-lg"}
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

                              {/* Description */}
                              <p className="text-xs text-zinc-800 font-sans font-semibold mb-4 leading-relaxed line-clamp-3">
                                {tool.description}
                              </p>

                              {/* Key Features bullet boxes */}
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

                              {/* Pros and Cons */}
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

                            {/* Bottom actions ribbon */}
                            <div className="bg-[#1f1f1f] text-[#e2e2e2] p-4 border-t-4 border-black font-mono text-center flex items-center justify-between">
                              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-wider">
                                {tool.priceModel === "Paid" ? "Apenas plano pago" : "Uso grátis disponível"}
                              </span>

                              <div className="flex items-center">
                                {/* Share on WhatsApp Button */}
                                <button
                                  onClick={() => shareOnWhatsApp(tool.name)}
                                  className="mr-2 bg-[#F5F5F5] text-black hover:bg-green-500 hover:text-white border-2 border-black p-2 cursor-pointer transition-all active:translate-y-1"
                                  title="Compartilhar no WhatsApp"
                                >
                                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.859-4.42 9.863-9.864.002-2.637-1.019-5.117-2.875-6.976C16.606 1.83 14.135.8 11.5.8 6.062.8 1.642 5.22 1.638 10.663c-.001 1.67.45 3.298 1.306 4.7l-.986 3.6 3.692-.97z" />
                                  </svg>
                                </button>

                                <a
                                  href={tool.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-[#e2e2e2] text-black hover:bg-brand-blue hover:text-[#e2e2e2] font-black uppercase text-xs py-2 px-3.5 border-2 border-black tracking-tight inline-flex items-center gap-1.5 transition-all neo-shadow-sm active:shadow-none hover:translate-y-[-1px]"
                                >
                                  <span>Acessar IA</span>
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      {/* Integrated Demand Lead Capture Card inside results grid if matchEspecifico is false */}
                      {recommendations.matchEspecifico === false && (
                        <LeadCaptureCard />
                      )}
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
                        className="mt-4 bg-[#F5F5F5] text-black font-black uppercase text-xs px-4 py-2 border-2 border-black inline-block cursor-pointer neo-shadow-sm hover:shadow-none"
                      >
                        Limpar Filtros Recusados
                      </button>
                    </div>
                  )}

                  {/* Suggest Diagnostic flow */}
                  <div className="bg-zinc-900 border-4 border-black p-6 font-mono text-center flex flex-col items-center justify-center neo-shadow-sm">
                    <h4 className="font-bold uppercase text-brand-blue mb-1 text-sm md:text-base">
                      Ainda com dúvidas de qual é a IA ideal para sua empresa ou tese?
                    </h4>
                    <p className="text-xs text-zinc-400 mb-4 max-w-xl">
                      Nosso algoritmo interativo estendido analisa seu limite técnico, objetivos finais e preferências para te fornecer um diagnóstico perfeito.
                    </p>
                    <button
                      onClick={() => setShowDiagnostic(true)}
                      className="bg-[#e2e2e2] text-black font-black uppercase text-xs py-3 px-6 border-4 border-black neo-shadow-sm active:shadow-none transition-all hover:translate-y-[-1px] cursor-pointer inline-flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4 text-brand-blue" />
                      <span>Iniciar Diagnóstico Avançado</span>
                    </button>
                  </div>

                </div>
              )}

              {/* Active Tab: TOTAL SYSTEM CATALOG DIRECTORY LISTINGS */}
              {activeTab === "catalog" && !isLoading && (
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
                          className="bg-[#e2e2e2] text-black border-[4px] border-black p-5 neo-shadow-sm flex flex-col justify-between"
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

        {/* ===== Footer (from code01_gemini style) ===== */}
        <footer className="relative z-10 w-full text-center pb-8 font-['JetBrains_Mono'] text-xs tracking-wider text-[#c6c6cd] max-w-7xl mx-auto px-4 md:px-12">
          <div className="flex flex-wrap justify-center gap-4">
            <span>© 2026 QualAI</span>
            <span className="hidden md:inline">—</span>
            <button
              onClick={() => navigateTo("/sobre")}
              className="hover:text-white underline decoration-2 underline-offset-4 cursor-pointer"
            >
              Sobre o QualAI
            </button>
            <span className="hidden md:inline">—</span>
            <button
              onClick={() => {
                setShowDiagnostic(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-white underline decoration-2 underline-offset-4 cursor-pointer"
            >
              Diagnóstico
            </button>
            <span className="hidden md:inline">—</span>
            <button
              onClick={() => navigateTo("/termos")}
              className="hover:text-white underline decoration-2 underline-offset-4 cursor-pointer"
            >
              Termos
            </button>
            <span className="hidden md:inline">—</span>
            <button
              onClick={() => navigateTo("/privacidade")}
              className="hover:text-white underline decoration-2 underline-offset-4 cursor-pointer"
            >
              Privacidade
            </button>
          </div>
        </footer>

      </div>
    </div>
  );
}
