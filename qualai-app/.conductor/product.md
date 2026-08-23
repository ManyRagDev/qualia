# 🎨 Documento do Produto — QualAI

Este é o documento de produto definitivo do **QualAI**, o motor inteligente de recomendação e curadoria de Inteligência Artificial para o mercado brasileiro.

---

## 1. Visão Estratégica

**Nossa Visão:**
> *Tornar o QualAI o aplicativo de curadoria mais consultado do Brasil para tirar dúvidas sobre qual inteligência artificial usar para qualquer tarefa profissional, acadêmica ou pessoal.*

Diferente de agregadores estáticos que paralisam o usuário com milhares de opções obsoletas, o QualAI foca em **Curadoria Humana + Inteligência Natural (Groq)**, entregando as 3 melhores soluções sob medida, com justificativas claras do porquê aquela ferramenta é ideal para o caso específico do usuário, tudo adaptado à realidade brasileira (pricing em BRL com IOF e aceitação de pagamentos locais).

---

## 2. Os 7 Pilares de Autoralidade

1. **Matching Baseado em Resultado (Job-to-be-Done):** O usuário descreve o resultado desejado (*"criar slides para meu TCC"*), não a categoria técnica.
2. **Curadoria Pragmática de Elite:** Catálogo inicial de 30 a 50 ferramentas de ponta altamente testadas, evitando lixo no banco.
3. **Comparação Contextual Humanizada:** Justificativas que integram a dor do usuário com a habilidade técnica da ferramenta.
4. **Learning Loop Baseado em Feedback:** Coleta de 👍/👎 dos usuários que recalibram dinamicamente as tags de busca no banco de dados.
5. **Contextualização Brasileira Real:** Exibição de preços convertidos para BRL e badges de aceitação de meios de pagamentos locais.
6. **Transparência Radical (Modo Curador):** Exibição opcional de "Como chegamos a esta resposta" para gerar confiança cega no app.
7. **Personalização Progressiva:** Lembretes inteligentes baseados em buscas passadas.

---

## 3. A Jornada do Usuário no MVP

```
[Busca de Usuário] ──► [Groq Classificador] ──► Match de IDs do Catálogo?
                                                      │
                       ┌──────────────────────────────┴──────────────────────────────┐
                       ▼ SIM (Match Forte)                                           ▼ NÃO (Match Fraco)
          [Groq Sintetizador (Veredito)]                                [ChatGPT de Fallback Versátil]
                       │                                                             │
        [Exibe 3 Cards Personalizados]                                [Ativa Caixa de Captura de Lead]
                       │                                                             │
                       ▼                                                             ▼
           [Compartilhar no WhatsApp]                                    [Salva Query na Fila do Admin]
                       │                                                             │
                       ▼ (Se interagir com 👍)                                       ▼ (Admin Homologa Nova IA)
           [Auto-atualização de Tags]                                    [Dispara E-mail com Link Afiliado]
```

---

## 4. Funcionalidades do MVP (Escopo Fechado)

1. **Barra de Busca com Linguagem Natural:** O usuário digita qualquer texto livre.
2. **Diagnóstico Rápido:** Formulário curto com filtros opcionais de orçamento, nível de experiência e categoria.
3. **Cards de Resposta Premium:** Contendo Nome da IA, Score de Match dinâmico, Justificativa do Match, Pontos Fortes, Fraquezas e botão com Link de Afiliado.
4. **Gatilho de Captura de Lead (Wizard of Oz):** Caixa de e-mail transacional para consultas nichadas sem match imediato.
5. **Páginas Legais (/privacidade, /termos, /sobre):** Conexão com o footer para total conformidade com a LGPD.
6. **Métricas e Analytics:** Rastreamento de conversão (clique em Acessar IA vs Visualização).

---

## 5. Backlog Pós-MVP (Horizonte de Escala)

1. **Agente Especializado de Sincronização de Tags (Daily Tag Sync):** Roda diariamente via Gemini 3.5 Flash para ler novidades do mercado e sugerir atualizações nas tags de habilidades do banco.
2. **Pipeline Automático Sonar (Perplexity + n8n):** Automação total de descoberta e monitoramento de saúde das URLs (health check).
3. **Monetização Pro:** Planos pagos com histórico de buscas, recomendações integradas e alertas de novas ferramentas por categoria.
