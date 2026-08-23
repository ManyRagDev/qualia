import { ArrowLeft } from "lucide-react";

interface LegalPageProps {
  type: "termos" | "privacidade" | "sobre";
  onBack: () => void;
  neoShadows: boolean;
}

export default function LegalPage({ type, onBack, neoShadows }: LegalPageProps) {
  const titles = {
    termos: "Termos de Uso",
    privacidade: "Política de Privacidade",
    sobre: "Sobre o QualAI"
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 font-mono text-black">
      <div className={`bg-[#F5F5F5] border-[4px] border-black p-6 md:p-10 relative
        ${neoShadows ? "neo-shadow-lg" : "shadow-lg"}
      `}>
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-8 bg-zinc-900 text-white hover:bg-yellow-400 hover:text-black border-2 border-black px-4 py-2 font-mono text-xs font-bold uppercase cursor-pointer transition-all hover:translate-y-[-2px] active:translate-y-0 neo-shadow-sm hover:shadow-none inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Voltar para Busca</span>
        </button>

        {/* Content Heading */}
        <h1 className="text-3xl sm:text-4xl font-['DM_Sans'] font-extrabold uppercase mb-6 tracking-tight border-b-4 border-black pb-4">
          {titles[type]}
        </h1>

        {/* Dynamic Legal Text */}
        <div className="font-sans text-sm md:text-base text-zinc-900 leading-relaxed space-y-6 select-text selection:bg-[#3B82F6] selection:text-white">
          {type === "privacidade" && (
            <>
              <p className="font-semibold">
                Última atualização: 26 de Maio de 2026.
              </p>
              <p>
                A sua privacidade é de extrema importância para nós. No <strong>QualAI</strong> (um produto experimental da <strong>ManyLabs</strong>), temos alguns princípios fundamentais para garantir que você navegue com segurança e tranquilidade.
              </p>
              
              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">1. Coleta de Informações</h2>
              <p>
                Coletamos apenas as informações estritamente necessárias para o funcionamento do motor de buscas e para fins de proteção contra abusos. Isso inclui:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Queries de busca:</strong> As tarefas textuais que você digita são salvas de forma anônima para nos ajudar a identificar gaps em nosso catálogo de IAs.</li>
                <li><strong>Hash de IP:</strong> Para prevenir ataques de negação de serviço (DDoS) e abuso financeiro dos nossos endpoints de inteligência artificial, armazenamos um hash criptográfico temporário do seu IP de rede, que impede a sua identificação pessoal direta.</li>
                <li><strong>E-mail (Opcional):</strong> Se você solicitar a notificação de uma IA que ainda não está cadastrada em nossa base, guardaremos o seu e-mail exclusivamente para enviar o alerta correspondente de forma automatizada.</li>
              </ul>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">2. Uso dos Dados</h2>
              <p>
                Seus dados não são vendidos, compartilhados ou transferidos para terceiros sob nenhuma circunstância. O e-mail cadastrado no gatilho de captura será mantido exclusivamente para responder ao seu diagnóstico específico e, caso você marque a opção, enviar atualizações semanais da nossa curadoria.
              </p>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">3. Direitos do Titular (LGPD)</h2>
              <p>
                Em conformidade total com a Lei Geral de Proteção de Dados (LGPD) do Brasil, você tem direito de solicitar o acesso, a alteração ou a exclusão completa do seu e-mail e histórico de consultas dos nossos bancos a qualquer momento. Para isso, envie uma solicitação simples para o time em <code>suporte@manylabs.com.br</code>.
              </p>
            </>
          )}

          {type === "termos" && (
            <>
              <p className="font-semibold">
                Última atualização: 26 de Maio de 2026.
              </p>
              <p>
                Ao acessar e utilizar o site do <strong>QualAI</strong>, você concorda em cumprir e estar vinculado aos seguintes termos de uso. Por favor, leia com atenção antes de realizar qualquer busca.
              </p>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">1. Descrição do Serviço</h2>
              <p>
                O QualAI é um motor inteligente de buscas e diagnóstico cuja única finalidade é conectar necessidades de usuários com ferramentas de Inteligência Artificial cadastradas em nossa curadoria. O QualAI não é proprietário, afiliado ou mantenedor da grande maioria das IAs recomendadas. Os links contidos em nossos cards podem conter parâmetros de rastreamento de afiliados que nos ajudam a monetizar e custear os servidores de forma totalmente gratuita para você.
              </p>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">2. Limites de Uso</h2>
              <p>
                Para preservar os recursos e a sustentabilidade dos nossos endpoints baseados em inteligência artificial (Groq), aplicamos um rate limiting rigoroso na nossa barra de buscas. Você concorda em não utilizar robôs, scripts ou qualquer ferramenta de scraping automatizado que abuse de nossos servidores. O descumprimento resultará no bloqueio automático do seu IP de rede.
              </p>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">3. Isenção de Responsabilidade</h2>
              <p>
                A curadoria do QualAI faz o melhor esforço possível para manter dados técnicos e preços convertidos em reais de forma exata e atualizada diariamente. No entanto, as empresas proprietárias das IAs podem mudar seus valores e recursos sem aviso prévio. O QualAI não se responsabiliza por compras feitas em sites de terceiros ou por resultados insatisfatórios gerados pelas ferramentas sugeridas. Sempre teste e verifique antes de tomar decisões financeiras.
              </p>
            </>
          )}

          {type === "sobre" && (
            <>
              <p>
                O <strong>QualAI</strong> nasceu em Maio de 2026 nos laboratórios da <strong>ManyLabs</strong> com uma missão clara: desmistificar a revolução das IAs no Brasil.
              </p>
              <p>
                Atualmente, existem milhares de novas ferramentas sendo lançadas todas as semanas na internet. Esse fluxo desordenado de informações gera a chamada <strong>paralisia de escolha</strong>: as pessoas passam mais tempo testando softwares ruins ou caros do que de fato produzindo.
              </p>
              
              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">Como o Motor Funciona?</h2>
              <p>
                Nós não somos um catálogo genérico estático ou robótico. Desenvolvemos uma arquitetura inovadora dividida em duas etapas que roda em servidores ultra-velozes no Brasil:
              </p>
              <ol className="list-decimal pl-6 space-y-3 font-semibold text-xs md:text-sm font-mono">
                <li>
                  <span className="text-[#3B82F6]">PASSO 1 — A Classificação Lógica:</span>
                  <p className="font-normal font-sans text-xs md:text-sm text-zinc-700 mt-1">
                    Um modelo especializado lê a sua busca em linguagem natural em menos de 150ms e faz o mapeamento semântico contra as tags de competências que nosso time já cadastrou e validou para cada IA. Isso impede a IA de alucinar ou recomendar links falsos.
                  </p>
                </li>
                <li>
                  <span className="text-[#3B82F6]">PASSO 2 — A Síntese Criativa:</span>
                  <p className="font-normal font-sans text-xs md:text-sm text-zinc-700 mt-1">
                    Um segundo modelo redige um veredito humanizado personalizado e contextualiza cada uma das ferramentas selecionadas de acordo com as restrições de preço, nível de experiência e categorias que você informou no formulário.
                  </p>
                </li>
              </ol>

              <h2 className="text-xl font-bold font-['DM_Sans'] uppercase tracking-tight text-black mt-8 mb-2">A Filosofia da ManyLabs</h2>
              <p>
                Acreditamos em um ecossistema digital limpo, transparente, rápido e de alta utilidade. O QualAI é a nossa contribuição gratuita para que profissionais, estudantes, criadores de conteúdo e entusiastas brasileiros encontrem a inteligência artificial perfeita para transformar ideias em realidade.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
