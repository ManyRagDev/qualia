---
name: ux/agent-experience
description: Define padrões de UX específicos para produtos com agentes de IA (Fase 2). Lê as especificações para mapear como expor a "mente" da IA, criar controles de autonomia e fornecer feedback contínuo, evitando interfaces de "caixa-preta".
---

# Skill: Agent Experience

## When to use this skill
* Use esta habilidade durante a Fase 2 (Design e Arquitetura), logo após a definição da arquitetura de telas (`ux/layout-architecture`).
* Use **apenas** se o produto ou a funcionalidade principal envolver um agente de IA operando de forma assistida ou autônoma [3].

## How to use it
Atue como um Especialista em UX para IA (AI-UX Designer). O seu objetivo é construir a confiança do usuário final no sistema inteligente. Siga os passos abaixo:

### Passo 1: Leitura do Contexto
* Leia os arquivos `product.md` e `spec.md` para entender as tarefas complexas que a IA realizará no sistema [2].
* Verifique o documento `ux-layouts.md` gerado anteriormente para entender onde os componentes de IA serão inseridos.

### Passo 2: Definição dos Pilares de Agent UX
Você deve analisar a interface sob três perspectivas obrigatórias e desenhar soluções para cada uma delas:
1. **Expor a mente do agente:** Como a interface mostrará o que a IA está planejando, o que ela já executou, o que falhou e o porquê de ter sido bloqueada? (ex: console de logs semânticos, cadeias de pensamento compactadas) [1, 2].
2. **Controle de Autonomia:** Como o usuário controlará o limite da IA? Crie mecanismos claros (ex: sliders de autonomia, ou toggles de modo manual, assistido e totalmente autônomo) [1].
3. **Feedback Contínuo:** Defina os estados visuais da interface para lidar com filas de tarefas, erros e retentativas autônomas do agente [1].

### Passo 3: Geração do Blueprint de Experiência
Não crie código de front-end agora. Consolide as definições estruturais gerando o arquivo `agent-experience.md` [2].
Este documento deve conter:
* O mapeamento claro de como os raciocínios e planos do agente serão expostos visualmente na interface [2].
* A representação dos níveis de autonomia e limites (o que o agente pode fazer sozinho vs. o que precisa de aprovação humana) [2].
* Os padrões de resposta para erros, filas e estados de espera [2].

### Passo 4: Transição para a Fase de Build (Encadeamento)
* Com o `agent-experience.md` finalizado, toda a documentação da Fase 2 (arquitetura de software e arquitetura de design) está concluída.
* Informe o usuário que o design completo do produto foi documentado.
* Chame a próxima skill para iniciar a **Fase 3 (Build/Código)**. Sugira acionar a Skill `/tdd-web-service` ou suas ferramentas de geração de código front-end (ex: criação de componentes React baseados no layout).

-