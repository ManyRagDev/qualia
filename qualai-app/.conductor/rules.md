# 📜 Protocolo e Regras do Conductor — QualAI

Este documento é a diretriz absoluta de qualidade, design e governança do projeto **QualAI**. Qualquer agente ou desenvolvedor que atue no repositório deve seguir rigidamente estas regras para garantir consistência operacional, integridade do código e conformidade de negócios.

---

## 1. Regras de Ouro do Produto

1. **A Ditadura do Plano (Com Override):**
   * **Padrão:** Para qualquer alteração arquitetural, nova funcionalidade ou refatoração profunda, um arquivo `plan.md` deve ser criado/atualizado na trilha de tarefas e aprovado pelo usuário antes de qualquer digitação de código.
   * **Exceção (Override):** Se o usuário solicitar explicitamente uma "Mudança Rápida", "Ajuste Simples", "Direto" ou "Sem Plano", pule o planejamento e execute imediatamente, registrando o impacto de forma concisa após a conclusão.
2. **Sincronia Absoluta (Código vs. Docs):**
   * O código em produção nunca pode estar mais atualizado do que a documentação técnica. 
   * Se uma nova funcionalidade for adicionada, modifique imediatamente o `.conductor/product.md` ou o `.conductor/tech-stack.md`.
3. **Definição de Pronto (DoD):**
   * Uma tarefa só é considerada pronta quando:
     * O status da tarefa no `plan.md` ou `task.md` é atualizado para `[x]`.
     * Foi gerado um diff legível das alterações para revisão.
     * Passou em testes manuais ou automatizados básicos sem quebras colaterais.

---

## 2. Padrões de Design e UX (Aesthetics First)

1. **Premium Neobrutalismo:**
   * Respeitar rigorosamente a identidade visual definida em `DESIGN_SYSTEM.md`.
   * Sombras pretas grossas sem desfoque (`box-shadow: 4px 4px 0px #000`).
   * Bordas pretas sólidas marcantes (`border: 2px solid #000`).
   * Cores vibrantes em HSL e sleeks dark modes.
   * Micro-animações no clique dos botões (efeito de "afundar" ao pressionar) e hover sutil.
2. **Simplicidade de Diagnóstico:**
   * O formulário de busca/diagnóstico deve ser extremamente limpo. Nunca sobrecarregue o usuário com dados excessivos de cara.
3. **Acessibilidade:**
   * Garantir contraste de texto legível (nunca usar tons de cinza muito claros sobre fundos escuros).
   * Todos os botões interativos devem conter `aria-label` descritivos.

---

## 3. Diretrizes Técnicas e de Código

1. **Arquitetura Enxuta:**
   * Minimizar o uso de bibliotecas externas redundantes.
   * Manter o backend Express focado em rotas limpas, delegando a complexidade semântica para as LLMs.
2. **Fluxo do Groq em Duas Etapas:**
   * Sempre separar chamadas lógicas (Classificação de IDs) de chamadas estilísticas (Síntese e redação de vereditos).
   * Isso evita quebra de JSON no parser e melhora a qualidade da linguagem.
3. **Segurança Crítica:**
   * NUNCA trafegar ou expor credenciais administrativas (`SUPABASE_SERVICE_ROLE_KEY`) no frontend ou no repositório público.
   * Toda entrada de usuário na busca deve ser higienizada para evitar injeção de prompt de sistema nas chamadas da IA.
4. **LGPD por Padrão:**
   * Anônimos por padrão: hashes de IPs nos logs para auditoria de limite de cota sem armazenar dados pessoais identificáveis dos visitantes.
