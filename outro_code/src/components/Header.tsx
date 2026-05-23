import { useState } from "react";
import { Settings, User, Check, Sparkles, HelpCircle, Flame } from "lucide-react";

interface HeaderProps {
  freeOnly: boolean;
  setFreeOnly: (val: boolean) => void;
  neoShadows: boolean;
  setNeoShadows: (val: boolean) => void;
  geminiActive: boolean;
}

export default function Header({
  freeOnly,
  setFreeOnly,
  neoShadows,
  setNeoShadows,
  geminiActive
}: HeaderProps) {
  const [showSettings, setShowSettings] = useState(false);

  return (
    <header className="relative z-30 w-full bg-transparent px-4 py-6 md:px-12 max-w-7xl mx-auto flex justify-between items-center selection:bg-brand-blue">
      {/* Brand logo in neobrutalism theme */}
      <div 
        className={`font-mono text-lg font-bold text-black bg-[#F5F5F5] border-4 border-black p-3 hover:rotate-[-1deg] transition-all cursor-pointer select-none
          ${neoShadows ? "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" : "shadow-md"}
        `}
        title="QualAI - O Motor de Decisão de IA"
      >
        QualAI
      </div>

      <div className="flex items-center gap-3">
        {/* Gemini Engine Active badge */}
        <div 
          className={`hidden sm:flex items-center gap-2 bg-black border-2 border-black px-3 py-1 text-xs font-mono font-bold
            ${geminiActive ? "text-green-400" : "text-amber-400"}
          `}
        >
          <div className={`h-2.5 w-2.5 rounded-full ${geminiActive ? "bg-green-400 animate-pulse" : "bg-amber-400"}`} />
          {geminiActive ? "GEMINI ONLINE" : "LOCAL ACTIVED"}
        </div>

        {/* Action button: Settings */}
        <button
          onClick={() => setShowSettings(!showSettings)}
          className={`bg-[#F5F5F5] text-black border-4 border-black p-2 hover:translate-y-[-2px] active:translate-y-[2px] transition-all cursor-pointer
            ${neoShadows ? "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] active:shadow-none" : "shadow-md"}
          `}
          aria-label="Configurações"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Sample Profile trigger */}
        <div
          className={`bg-[#F5F5F5] text-black border-4 border-black p-2 hover:translate-y-[-2px] hover:bg-brand-blue hover:text-white transition-all cursor-pointer hidden md:flex items-center gap-2 font-mono font-bold text-xs
            ${neoShadows ? "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]" : "shadow-md"}
          `}
        >
          <User className="w-4 h-4" />
          <span>PAINEL</span>
        </div>
      </div>

      {/* Slide-out Settings Menu */}
      {showSettings && (
        <div className={`absolute top-24 right-4 md:right-12 z-50 w-72 bg-[#F5F5F5] text-black border-4 border-black p-5 font-mono text-sm
          ${neoShadows ? "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]" : "shadow-lg"}
        `}>
          <div className="flex justify-between items-center mb-4 border-b-2 border-black pb-2">
            <h3 className="font-bold uppercase tracking-wider text-sm flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-blue" /> Configurações
            </h3>
            <button 
              onClick={() => setShowSettings(false)} 
              className="font-bold hover:text-rose-600 text-sm cursor-pointer"
            >
              [FECHAR]
            </button>
          </div>

          <div className="space-y-4">
            {/* Filter Free Only Toggle */}
            <div className="flex items-center justify-between">
              <span className="font-semibold text-xs">Excluir IAs Pagas:</span>
              <button
                onClick={() => setFreeOnly(!freeOnly)}
                className={`w-12 h-6 border-2 border-black transition-all flex items-center p-0.5 cursor-pointer
                  ${freeOnly ? "bg-green-400 justify-end" : "bg-zinc-300 justify-start"}
                `}
              >
                <div className="w-5 h-4.5 bg-black border border-black" />
              </button>
            </div>

            {/* Heavy Outlines Toggle */}
            <div className="flex items-center justify-between">
              <span className="font-semibold text-xs">Sombras Brutalistas:</span>
              <button
                onClick={() => setNeoShadows(!neoShadows)}
                className={`w-12 h-6 border-2 border-black transition-all flex items-center p-0.5 cursor-pointer
                  ${neoShadows ? "bg-green-400 justify-end" : "bg-zinc-300 justify-start"}
                `}
              >
                <div className="w-5 h-4.5 bg-black border border-black" />
              </button>
            </div>

            <div className="border-t-2 border-black pt-4 text-[10px] text-zinc-600 space-y-2">
              <p className="flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <b>QualAI Decision Engine v1.0</b>
              </p>
              <p>Mapeamento de banco de dados robusto de mais de 24 IAs populares no Brasil.</p>
              {process.env.GEMINI_API_KEY ? (
                <p className="text-emerald-700 font-bold">✓ IA Gemini ativa para consultas flexíveis.</p>
              ) : (
                <p className="text-amber-700">💡 Chave Gemini ausente - usando algoritmo de semântica local.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
