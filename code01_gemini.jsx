import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, Settings, UserCircle, X, Terminal, Code, FileText, Image as ImageIcon } from 'lucide-react';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showDiagnostic, setShowDiagnostic] = useState(false);
  const [diagnosticStep, setDiagnosticStep] = useState(0);

  // Previne rolagem do body quando o modal estiver aberto
  useEffect(() => {
    if (showDiagnostic) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [showDiagnostic]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    // Simula uma busca
    setTimeout(() => {
      setIsSearching(false);
      alert(`Em desenvolvimento: Resultados para "${searchQuery}" seriam mostrados aqui (Fase 2).`);
    }, 1500);
  };

  const diagnosticOptions = [
    { id: 'text', label: 'Gerar ou Resumir Textos', icon: <FileText size={20} /> },
    { id: 'code', label: 'Escrever ou Analisar Código', icon: <Code size={20} /> },
    { id: 'data', label: 'Análise de Dados e Planilhas', icon: <Terminal size={20} /> },
    { id: 'image', label: 'Criação ou Edição de Imagens', icon: <ImageIcon size={20} /> },
  ];

  return (
    <div className="relative min-h-screen bg-[#020817] text-[#F5F5F5] font-['Inter',sans-serif] overflow-hidden selection:bg-[#3B82F6] selection:text-white">
      {/* Importação de Fontes e Animação CSS */}
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,700&family=Inter:wght@400;500&family=JetBrains+Mono:wght@600;700&display=swap');
        
        @keyframes satelliteOrbit {
          0% { transform: scale(1.35) translate(8%, 3%); }
          100% { transform: scale(1.35) translate(-8%, -3%); }
        }
        
        .cinematic-bg {
          animation: satelliteOrbit 240s linear infinite alternate;
          will-change: transform;
        }

        /* Neobrutalist Utils */
        .neo-shadow {
          box-shadow: 6px 6px 0px 0px #000000;
        }
        .neo-shadow-sm {
          box-shadow: 4px 4px 0px 0px #000000;
        }
        .neo-shadow-lg {
          box-shadow: 8px 8px 0px 0px #000000;
        }
        .neo-button-hover {
          transition: all 0.1s ease-in-out;
        }
        .neo-button-hover:hover {
          transform: translate(2px, 2px);
          box-shadow: 4px 4px 0px 0px #000000;
        }
        .neo-button-hover:active {
          transform: translate(6px, 6px);
          box-shadow: 0px 0px 0px 0px #000000;
        }
      `}} />

      {/* Fundo Cinemático com Imagem de Satélite */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div 
          className="absolute inset-0 cinematic-bg bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=3544&auto=format&fit=crop')" }}
        />
        {/* Overlay Escuro para Legibilidade e Tom Noturno */}
        <div className="absolute inset-0 bg-[#020817]/70 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-[#020817]/40" />
      </div>

      {/* Navegação de Topo */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        {/* Logotipo */}
        <div className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-4 py-2 font-['JetBrains_Mono'] font-bold text-xl tracking-tighter uppercase">
          QualAI
        </div>

        {/* Botões Secundários (Conforme screenshot) */}
        <div className="flex gap-4 font-['JetBrains_Mono'] text-sm">
          <button className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-3 py-2 neo-button-hover flex items-center gap-2">
            settings
          </button>
          <button className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-3 py-2 neo-button-hover flex items-center gap-2">
            account_circle
          </button>
        </div>
      </nav>

      {/* Conteúdo Principal */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-180px)] px-4">
        
        {/* Título Principal */}
        <h1 className="text-3xl md:text-5xl font-['DM_Sans'] font-bold text-center mb-12 leading-[1.2] tracking-[-0.02em] max-w-4xl text-[#F5F5F5] drop-shadow-md">
          Descubra a melhor IA para a sua<br className="hidden md:block"/> tarefa em 30 segundos.
        </h1>

        {/* Barra de Pesquisa */}
        <form onSubmit={handleSearch} className="w-full max-w-4xl mb-8">
          <div className="flex flex-col md:flex-row gap-0">
            <div className="flex-1 relative group">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ex: resumir PDF, criar prova infantil, gerar código Python"
                className="w-full h-16 md:h-20 bg-[#F5F5F5] text-black border-[4px] border-black border-b-0 md:border-b-[4px] md:border-r-0 neo-shadow-lg md:neo-shadow-none md:shadow-[0px_8px_0px_0px_#000] px-6 text-lg md:text-xl font-['Inter'] placeholder-black/40 focus:outline-none focus:bg-white transition-colors"
                disabled={isSearching}
              />
            </div>
            
            <button 
              type="submit"
              disabled={isSearching}
              className="h-16 md:h-20 bg-[#3B82F6] text-white border-[4px] border-black px-10 flex items-center justify-center gap-3 text-lg font-bold uppercase tracking-wide neo-shadow-lg neo-button-hover hover:bg-[#2563eb] disabled:opacity-80"
            >
              {isSearching ? (
                <div className="animate-spin h-6 w-6 border-[3px] border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  Buscar <Search size={24} strokeWidth={3} />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Call to Action Secundário */}
        <button 
          onClick={() => setShowDiagnostic(true)}
          className="bg-[#F5F5F5] text-black border-[4px] border-black neo-shadow-sm px-6 py-3 font-['JetBrains_Mono'] text-sm font-bold flex items-center gap-3 neo-button-hover mt-4"
        >
          Não encontrou? Quero diagnóstico <ArrowRight size={18} strokeWidth={3} />
        </button>

      </main>

      {/* Rodapé Simples */}
      <footer className="relative z-10 w-full text-center pb-8 font-['JetBrains_Mono'] text-xs tracking-wider text-[#c6c6cd]">
        <div className="flex flex-wrap justify-center gap-4">
          <span>© 2024 QualAI</span>
          <span className="hidden md:inline">-</span>
          <span>Motor de Decisão</span>
          <a href="#" className="hover:text-white underline decoration-2 underline-offset-4">Diagnóstico</a>
          <a href="#" className="hover:text-white underline decoration-2 underline-offset-4">Termos</a>
          <a href="#" className="hover:text-white underline decoration-2 underline-offset-4">Privacidade</a>
        </div>
      </footer>

      {/* Modal de Diagnóstico (Phase 1) */}
      {showDiagnostic && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-[#020817]/80">
          <div className="bg-[#F5F5F5] border-[4px] border-black neo-shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto text-black relative flex flex-col">
            
            {/* Cabecalho Modal */}
            <div className="border-b-[4px] border-black p-4 flex justify-between items-center bg-[#3B82F6] text-white">
              <h2 className="font-['DM_Sans'] font-bold text-xl uppercase tracking-tight">
                Motor de Diagnóstico
              </h2>
              <button 
                onClick={() => setShowDiagnostic(false)}
                className="bg-black text-white p-1 hover:bg-white hover:text-black transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Conteudo Modal */}
            <div className="p-6 md:p-10 font-['Inter']">
              
              {/* Progresso Node */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-4 h-4 bg-[#3B82F6] border-2 border-black" />
                <div className="h-[2px] flex-1 bg-black" />
                <div className="w-4 h-4 bg-white border-2 border-black" />
                <div className="h-[2px] flex-1 bg-black" />
                <div className="w-4 h-4 bg-white border-2 border-black" />
              </div>

              <h3 className="text-2xl font-bold mb-2">Qual é o objetivo principal da sua tarefa?</h3>
              <p className="text-black/70 mb-8 font-['JetBrains_Mono'] text-sm">
                Selecione a categoria que melhor descreve a sua necessidade.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {diagnosticOptions.map((opt) => (
                  <button 
                    key={opt.id}
                    onClick={() => setDiagnosticStep(1)}
                    className="border-[3px] border-black p-4 text-left font-bold flex flex-col gap-3 neo-button-hover bg-white hover:bg-[#3B82F6] hover:text-white group"
                  >
                    <div className="bg-black text-white p-2 w-fit group-hover:bg-white group-hover:text-[#3B82F6]">
                      {opt.icon}
                    </div>
                    {opt.label}
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}