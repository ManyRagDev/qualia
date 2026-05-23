# QualAI — Documentação do Design System

O **QualAI** utiliza uma identidade visual única que funde o **Neobrutalismo Moderno** (bordas espessas, sombras duras projetadas, tipografia monocompassada e alto contraste) com uma **Estética Cinematográfica/Sci-Fi Espacial** (imagens de satélite da Terra à noite e gradientes de profundidade cósmica).

Esta documentação detalha os pilares visuais, classes utilitárias, tokens de design e regras de comportamento para manter a consistência visual em todo o ecossistema do QualAI.

---

## 1. Paleta de Cores (Color Tokens)

Nossas cores combinam o escuro do espaço sideral com tons de papel de alta visibilidade e acentos vibrantes de destaque.

### Cores Principais
* **Brand Dark (`#020817` / `--color-brand-dark`):** O azul cósmico ultra-escuro utilizado como base do corpo da página (`bg-[#020817]`).
* **Brand Paper (`#F5F5F5` / `--color-brand-paper`):** Um off-white de alta claridade utilizado para os corpos de inputs, painéis e botões interativos de destaque claro.
* **Brand Blue (`#3B82F6` / `--color-brand-blue`):** Azul vibrante elétrico para ações primárias, botões de submissão e links cruciais.
* **Highlighter Yellow (`#FACC15` / `bg-yellow-400`):** Amarelo puro brilhante usado estritamente para badges de topo e marcação de palavras-chave cruciais em títulos (`IA Perfeita`).

### Cores Semânticas (Status das IAs)
* **Preço - Free (`bg-emerald-300`):** Verde suave para indicar acesso 100% gratuito.
* **Preço - Freemium (`bg-amber-300`):** Amarelo/laranja suave para uso gratuito com limitações de créditos.
* **Preço - Paid (`bg-rose-300`):** Vermelho/rosa suave para ferramentas exclusivamente pagas.

---

## 2. Tipografia (Typography System)

A estrutura tipográfica separa a voz conceitual (display), o texto funcional (sans) e o metadado técnico (mono).

* **Display Font (Títulos e Logos):** `"DM Sans"`, `"Inter"`, sans-serif.
  * Usada em `h1`, `h2` e `h3`.
  * *Diretriz:* Sempre em peso `font-bold` ou `font-extrabold` com espaçamento de letras ligeiramente reduzido (`tracking-tight` ou `tracking-[-0.03em]`).
* **Sans Font (Textos de leitura e descrições):** `"Inter"`, sans-serif.
  * Usada em parágrafos, inputs e corpos de descrição.
  * *Diretriz:* Usada com peso `font-medium` ou `font-semibold` para garantir ótima legibilidade mesmo sob fundos escuros complexos.
* **Mono Font (Metadados, Status e Chips):** `"JetBrains Mono"`, monospace.
  * Usada em badges, atalhos populares, rodapé e informações de veredito.
  * *Diretriz:* Traz o tom técnico/computacional ao projeto.

---

## 3. Elementos do Neobrutalismo (Borders & Shadows)

O coração do design system reside na eliminação de sombras suaves borradas (Gaussian blurs) e na adoção de bordas escuras rígidas e sombras de bloco sólidas.

### Bordas Rígidas
* **Borda Padrão de Blocos:** `border-[4px] border-black`
* **Borda de Chips e Inputs Pequenos:** `border-2 border-black`

### Sombras de Bloco (Shadows)
Definidas no `src/index.css` para manter consistência sem borrões:

```css
.neo-shadow {
  box-shadow: 6px 6px 0px 0px #000000;
}
.neo-shadow-sm {
  box-shadow: 4px 4px 0px 0px #000000;
}
.neo-shadow-lg {
  box-shadow: 8px 8px 0px 0px #000000;
}
```

---

## 4. Estados Interativos e Botões (Interactions)

Nenhum elemento interativo deve ser plano ou sem resposta ao hover. No Neobrutalismo, os botões respondem afundando fisicamente na página à medida que são pressionados, reduzindo o deslocamento da sombra.

### Classe `.neo-button-hover`
Aplicada a botões e chips interativos importantes:

```css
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
```

### Atalhos Populares (Suggested Chips)
Micro-interações aplicadas aos chips de atalho sugeridos na home:
* **Estado Normal:** Fundo preto translúcido, borda preta fina, texto monospaced claro com sombra leve.
* **Hover:** O chip gira levemente para cima (`translate-y-[-2px]`), ganha fundo amarelo puro (`bg-yellow-400`), texto preto e projeta uma sombra em bloco preta sólida de `4px`.
* **Classe:** `"bg-zinc-900/90 text-zinc-100 hover:bg-yellow-400 hover:text-black border-2 border-black px-3.5 py-2 font-mono text-xs font-bold cursor-pointer transition-all hover:translate-y-[-2px] active:translate-y-0 neo-shadow-sm hover:shadow-none"`

---

## 5. Efeitos Espaciais e Movimento (Cinematic Motion)

Para equilibrar a agressividade das bordas pretas brutais, a página inicial utiliza um plano de fundo animado em paralaxe de satélite que simula o movimento lento da órbita terrestre.

### Animação de Fundo
* **Estilo:** `cinematic-bg`
* **Comportamento:** A imagem sofre um zoom sutil de escala `1.35` e se move lentamente em coordenadas diagonais alternadas ao longo de um ciclo longo de `240 segundos` para evitar distrair o usuário durante a pesquisa.

```css
@keyframes satelliteOrbit {
  0% { transform: scale(1.35) translate(8%, 3%); }
  100% { transform: scale(1.35) translate(-8%, -3%); }
}

.cinematic-bg {
  animation: satelliteOrbit 240s linear infinite alternate;
  will-change: transform;
}
```

* **Overlay de Leitura:** Um gradiente de máscara escura (`bg-[#020817]/70 mix-blend-multiply`) é aplicado diretamente sobre o fundo para garantir que todos os elementos e textos neobrutalistas permaneçam 100% legíveis.

---

## 6. Diretrizes para Novos Componentes

Ao criar novos cards de IA, modais ou filtros no projeto, siga estas regras rígidas:
1. **Sem Bordas Arredondadas (Curvas):** O design system do QualAI preza por quinas perfeitamente retas e ângulos retos (`rounded-none`).
2. **Evite Gradientes Suaves em Texto:** Use cores puras sólidas de alto contraste. Para destacar, utilize caixas de texto com inclinação suave (`rotate-[-1.5deg]`) e fundo amarelo/azul sólidos.
3. **Impedir "Double Borders" (Bordas Duplas):** Ao encostar elementos adjacentes (ex: o campo de input e o botão de Buscar), remova a borda de junção correspondente (ex: `border-r-0` no input ou `border-l-0` no botão) para que a interface pareça soldada e consistente.
