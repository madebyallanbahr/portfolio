# PRD — Portfolio SPA Brutalista

> **Versão:** 1.0
> **Data:** 2026-02-05
> **Status:** Draft

---

## 1. Visão Geral do Produto

Portfolio pessoal single-page application (SPA) com estética **Experimental/Brutalist**, desenvolvido para apresentar informações profissionais, projetos, formação e experiência de forma impactante e memorável. O site deve transmitir personalidade técnica e criativa, rompendo com layouts convencionais.

### 1.1 Objetivos

- Servir como vitrine profissional online
- Comunicar identidade visual forte e diferenciada (brutalismo digital)
- Centralizar informações de carreira, projetos e contato
- Permitir download do currículo em PDF
- Ser performático, responsivo e acessível

### 1.2 Público-Alvo

| Persona | Descrição |
|---|---|
| Recrutadores/RH | Buscam avaliar competências, experiência e fit cultural |
| Tech Leads / CTOs | Avaliam profundidade técnica e projetos realizados |
| Colegas de área | Networking e referência profissional |
| Clientes potenciais | Avaliam portfólio para contratação freelance |

---

## 2. Stack Tecnológica

| Camada | Tecnologia | Justificativa |
|---|---|---|
| Framework | React 18+ | Ecossistema maduro, componentização |
| Linguagem | TypeScript | Type safety, DX, manutenibilidade |
| Build Tool | Vite | HMR rápido, build otimizado |
| Styling | CSS Modules | Escopo isolado, controle granular para brutalismo |
| Animações | GSAP + Framer Motion | Glitch effects, scroll animations, transições experimentais |
| Routing | React Router v6 | SPA navigation com scroll-based sections |
| Linting | ESLint + Prettier | Consistência de código |
| Deploy | Vercel ou Netlify | Static hosting, CI/CD integrado, preview deploys |

---

## 3. Referências de Design

| Referência | Estilo | URL |
|---|---|---|
| Verdo Agency | Clean/Moderno (estrutura) | https://www.behance.net/gallery/142936425/Verdo-Agency-Website-Design |
| Experimental Brutalist | Brutalist/Glitch (estética) | https://www.behance.net/gallery/134951577/Experimental-Brutalist-Website/modules/764989755 |

Assets e referências visuais adicionais devem ser organizados em `docs/references/`.

---

## 4. Design System — Brutalist

> **Filosofia:** Brutalismo digital rejeita polish e decoração gratuita. A estrutura é a estética. Tipografia crua, layouts intencionalmente desalinhados, elementos que parecem "quebrados" mas são deliberados. Inspirado em terminais, zines punk, arte glitch e o Behance Experimental Brutalist reference. Cada pixel deve parecer que foi colocado com raiva controlada.

### 4.1 Princípios Visuais

| Princípio | Descrição |
|---|---|
| Raw over polished | Nada de gradientes suaves, bordas arredondadas ou sombras difusas. Tudo é flat, duro, direto. |
| Structure as decoration | A grid, as bordas e a tipografia são o ornamento. Sem ícones decorativos fofos. |
| Tension & contrast | Elementos grandes ao lado de pequenos. Preto contra branco. Mono contra display. |
| Controlled chaos | Rotações, overlaps e offsets são intencionais — nunca aleatórios. |
| Typography is king | O texto domina. Fontes enormes, tracking agressivo, textos que sangram a tela. |
| Digital imperfection | Glitch, noise, scanlines — imperfeições simuladas que dão vida crua. |

### 4.2 Paleta de Cores

```
/* === CORE === */
--color-bg-primary:      #0A0A0A       /* Preto profundo — fundo principal */
--color-bg-secondary:    #111111       /* Preto ligeiramente mais claro — cards, seções alternadas */
--color-bg-invert:       #F5F5F5       /* Branco sujo — seções de contraste invertido */
--color-text-primary:    #F5F5F5       /* Branco off-white — corpo de texto sobre fundo escuro */
--color-text-secondary:  #888888       /* Cinza — labels, metadata, texto secundário */
--color-text-invert:     #0A0A0A       /* Preto — texto sobre fundo claro invertido */

/* === ACCENT — usados com moderação cirúrgica === */
--color-accent:          #FF3B3B       /* Vermelho raw — CTAs, links ativos, highlights */
--color-accent-alt:      #00FF88       /* Verde terminal — tags de tech, status "ativo" */
--color-glitch-r:        #FF0000       /* Canal R — glitch split */
--color-glitch-g:        #00FF00       /* Canal G — glitch split */
--color-glitch-b:        #0000FF       /* Canal B — glitch split */
--color-noise:           rgba(255,255,255,0.03)  /* Textura noise overlay */

/* === BORDERS === */
--color-border-hard:     #F5F5F5       /* Bordas de alto contraste */
--color-border-subtle:   #222222       /* Divisores sutis */
--color-border-accent:   #FF3B3B       /* Bordas de destaque */
```

**Regras de uso:**
- Nunca usar mais de 2 accent colors visíveis simultaneamente na viewport
- Background é sempre extremo: preto profundo ou branco sujo. Nunca cinza médio.
- O accent vermelho é reservado para interações e CTAs — nunca decorativo
- Verde terminal só aparece em contexto de "código" ou "tech stack"

### 4.3 Tipografia

| Uso | Font | Fallback | Peso | Tratamento |
|---|---|---|---|---|
| Display/Hero | `Clash Display` | `Impact, sans-serif` | 900 | UPPERCASE, letter-spacing: -0.04em, line-height: 0.9 |
| Headlines | `Space Mono` | `Courier New, monospace` | 700 | UPPERCASE, letter-spacing: 0.08em |
| Body | `Space Mono` | `Courier New, monospace` | 400 | Normal case, line-height: 1.7 |
| Labels/Meta | `JetBrains Mono` | `monospace` | 400 | UPPERCASE, letter-spacing: 0.15em, font-size menor |
| Code/Tags | `JetBrains Mono` | `monospace` | 400 | Background com borda, padding inline |

```
/* === SCALE — brutalist = extremos === */
--font-size-xs:    0.6875rem   /* 11px — metadata, fine print */
--font-size-sm:    0.8125rem   /* 13px — labels, captions */
--font-size-base:  1rem        /* 16px — body text */
--font-size-lg:    1.25rem     /* 20px — subheadings */
--font-size-xl:    1.75rem     /* 28px — section intros */
--font-size-2xl:   2.5rem      /* 40px — section titles */
--font-size-3xl:   4rem        /* 64px — statements */
--font-size-hero:  clamp(4rem, 12vw, 12rem)  /* hero name — absurdamente grande */

/* === TRACKING === */
--tracking-tight:   -0.04em    /* display/hero */
--tracking-normal:  0em        /* body */
--tracking-wide:    0.08em     /* headlines mono */
--tracking-ultra:   0.15em     /* labels/meta */
```

**Regras tipográficas:**
- Monospace domina. Tudo que não é hero/display usa monospace.
- Headlines são sempre UPPERCASE
- Hero text deve "sangrar" as margens — oversized, cortado pela viewport
- Nunca usar font-weight intermediário (300, 500). Apenas 400 ou 700/900.
- Line-height em headlines é menor que 1 (0.85-0.95) para pressão visual

### 4.4 Layout & Grid

```
/* === CONTAINER === */
--container-max:      1400px
--container-padding:  clamp(1rem, 4vw, 4rem)

/* === GRID BRUTALIST === */
/* A grid NÃO é simétrica. Colunas variam por seção. */
--grid-cols-main:     repeat(12, 1fr)
--grid-gap:           0px          /* sem gap — elementos colam ou overlap */
```

**Princípios de layout:**
- **Sem border-radius.** Nunca. Zero. Cantos são sempre 0.
- **Overlap intencional:** elementos podem sobrepor usando `position: relative` + offsets negativos ou `grid` com áreas sobrepostas
- **Bleeding:** textos e elementos devem "vazar" para fora do container em momentos-chave (hero, marquee, section titles)
- **Rotação controlada:** cards e elementos decorativos com `rotate(-2deg)` a `rotate(3deg)` — nunca mais que 5deg
- **Whitespace assimétrico:** margens generosas de um lado, apertadas do outro. Nunca centralizado simétrico.
- **Seções full-bleed:** alternando entre contained (com padding) e edge-to-edge

### 4.5 Bordas e Sombras

```
/* === BORDERS — a decoração do brutalismo === */
--border-thin:       1px solid var(--color-border-subtle)
--border-brutal:     3px solid var(--color-border-hard)
--border-heavy:      5px solid var(--color-border-hard)
--border-accent:     3px solid var(--color-border-accent)
--border-double:     6px double var(--color-border-hard)

/* === SHADOWS — flat, sem blur === */
--shadow-brutal:     8px 8px 0px var(--color-border-hard)
--shadow-brutal-sm:  4px 4px 0px var(--color-border-hard)
--shadow-brutal-lg:  12px 12px 0px var(--color-border-hard)
--shadow-accent:     8px 8px 0px var(--color-accent)
--shadow-hover:      12px 12px 0px var(--color-accent)
--shadow-inset:      inset 4px 4px 0px var(--color-border-subtle)
```

**Regras:**
- Sombras são SEMPRE flat (0px blur). Nunca box-shadow difuso.
- Border-radius é SEMPRE 0. Em todo lugar. Sem exceção.
- Bordas são parte do design, não enfeite — usadas para criar hierarquia e tensão
- Double borders para emphasis em elementos de destaque

### 4.6 Efeitos & Animações Brutalist

#### Glitch Text (Hero, Hovers)
```css
/* RGB channel split com pseudo-elements */
.glitch::before {
  content: attr(data-text);
  position: absolute;
  left: 2px; top: -2px;
  color: var(--color-glitch-r);
  clip-path: inset(random);  /* animado via keyframes */
  mix-blend-mode: screen;
}
.glitch::after {
  content: attr(data-text);
  position: absolute;
  left: -2px; top: 2px;
  color: var(--color-glitch-b);
  clip-path: inset(random);
  mix-blend-mode: screen;
}
/* Keyframe: clip-path muda a cada 100-300ms em steps irregulares */
```

#### Noise Overlay
```css
/* SVG noise texture como overlay em seções */
.noise::after {
  content: '';
  position: fixed; inset: 0;
  background: url('/noise.svg');
  opacity: 0.04;
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: overlay;
}
/* O noise é GLOBAL e SUTIL — quase subliminar */
```

#### Scanlines
```css
/* Linhas horizontais CRT sobre imagens e seções escuras */
.scanlines::before {
  background: repeating-linear-gradient(
    transparent,
    transparent 2px,
    rgba(0,0,0,0.15) 2px,
    rgba(0,0,0,0.15) 4px
  );
}
```

#### Marquee / Ticker
```css
/* Texto infinito horizontal entre seções */
/* Conteúdo: frases repetidas com bullet separators */
/* Velocidade: 30-60s para uma repetição completa */
/* Tipografia: UPPERCASE, letter-spacing ultra-wide, font-size-2xl */
/* Cor: accent ou text-secondary sobre bg-secondary */
/* Direção: alternada entre seções (esquerda/direita) */
```

#### Hover States
```css
/* TODOS os elementos interativos devem ter hover agressivo */
.brutal-hover:hover {
  transform: translate(-4px, -4px);
  box-shadow: var(--shadow-hover);
  /* Transição: 150ms ease-out — rápido, snap */
}
/* Links: underline muda de border-bottom para background highlight */
/* Botões: shadow shift + possível color invert */
/* Cards: translate + shadow + sutil skew(-1deg) */
```

#### Cursor Customizado
```css
/* Cursor: círculo outline + dot center */
/* Trail: últimas 3-5 posições com fade */
/* Sobre interativos: escala aumenta, muda cor para accent */
/* Mobile: desativado */
```

#### Page Transitions / Scroll
- Scroll-triggered reveals: elementos entram com `translateY(40px)` + `opacity: 0` → posição final
- Sem bounce, sem elastic. Easing: `cubic-bezier(0.16, 1, 0.3, 1)` — rápido in, suave out
- Parallax sutil (máx 20px offset) em elementos decorativos
- `prefers-reduced-motion`: desativa TUDO exceto fades simples

### 4.7 Componentes Visuais

#### Botões (BrutalButton)
```
- Background: transparent ou solid accent
- Border: --border-brutal ou --border-heavy
- Shadow: --shadow-brutal
- Padding: assimétrico (mais horizontal que vertical)
- Text: UPPERCASE, letter-spacing wide, monospace
- Hover: translate(-4px, -4px), shadow aumenta, possível color invert
- Active: translate(0,0), shadow desaparece (pressed)
- Variantes: primary (accent bg), secondary (transparent), ghost (só texto + underline)
```

#### Cards (Project/Experience)
```
- Background: --color-bg-secondary
- Border: --border-brutal (topo e esquerda) ou full
- Shadow: --shadow-brutal-sm
- Rotação: rotate(-1deg a 2deg) — varia por card
- Hover: straighten (rotate(0)), shadow-hover, translate
- Conteúdo: título bold mono, tags com border, descrição compacta
- Imagens: grayscale por padrão, color no hover, scanlines overlay
```

#### Tags / Badges (Tech Stack)
```
- Border: 1px solid text-primary
- Background: transparent
- Text: JetBrains Mono, UPPERCASE, font-size-xs, tracking-ultra
- Padding: 2px 8px
- Sem border-radius
- Hover: invert (bg branco, text preto)
```

#### Section Titles
```
- Font: Clash Display ou Space Mono, font-size-3xl
- UPPERCASE, tracking-wide
- Posição: pode sangrar margem esquerda
- Decoração: linha horizontal grossa antes ou depois
- Numbering: "01/", "02/" prefix em JetBrains Mono, font-size-sm, text-secondary
```

#### Navigation
```
- Posição: fixed top, full-width
- Background: --color-bg-primary com 95% opacity + backdrop-blur(4px)
- Links: Space Mono, UPPERCASE, tracking-wide, sem decoração
- Active state: underline grossa (3px) ou highlight accent
- CV button: BrutalButton variant no nav
- Mobile: hamburger brutalista (3 linhas grossas), menu fullscreen overlay
```

### 4.8 Breakpoints & Responsividade

```
--bp-mobile:   480px
--bp-tablet:   768px
--bp-desktop:  1024px
--bp-wide:     1440px
```

**Adaptações mobile:**
- Hero text escala drasticamente via clamp() mas continua grande
- Grid colapsa para single column
- Rotações de cards desativadas
- Cursor customizado desativado
- Marquee mantém mas pode reduzir velocidade
- Shadows reduzem (brutal-sm em vez de brutal)
- Touch targets mínimo 44x44px
- Menu hamburger fullscreen com tipografia oversized

---

## 5. Arquitetura de Seções

### 5.1 Hero / Landing

**Objetivo:** Primeira impressão agressiva. O visitante deve sentir o impacto antes de ler.

- Nome em `Clash Display` 900, `font-size-hero`, UPPERCASE — sangra as margens laterais
- Efeito glitch RGB split ativo no nome (animação contínua sutil, intensifica no hover)
- Headline abaixo em `Space Mono` 400, `font-size-lg`, UPPERCASE, tracking-wide
- Background: `--color-bg-primary` com noise overlay global
- Elementos decorativos: linhas horizontais grossas, número de seção "01/" no canto
- Scroll indicator: seta ou texto "SCROLL" em mono, animação bounce vertical sutil
- Altura: 100vh (full viewport)

**Dados:**
```
nome:     "Allan Bahr"
headline: "Software Developer | Laravel, PHP, TypeScript & Golang"
```

### 5.2 Sobre Mim

**Objetivo:** Contexto pessoal e técnico. Quem é o cara por trás do código.

- Foto/avatar com scanlines overlay + grayscale (color no hover)
- Bio em `Space Mono`, parágrafo único denso
- Info cards brutalistas: idade, localização — layout assimétrico com bordas grossas
- Stack: grid de tags brutalistas (`JetBrains Mono`, UPPERCASE, border 1px, sem radius)
- Links sociais: ícones monocromáticos com hover accent, alinhados em linha
- Seção numerada: "02/ ABOUT" no topo

**Dados:**
```
nome:         "Allan Bahr"
idade:        "21"
localizacao:  "Pelotas, Rio Grande do Sul — Brasil"
bio:          "Software Developer with 2+ years building scalable back-end solutions at Melhor Envio. Specialized in post-shipment logistics, package tracking, and high-performance systems. Security Champion bridging dev and security teams with a Security-First culture. Passionate about solving complex real-world problems with clean code, architectural thinking, and cross-functional collaboration."
stack:        ["PHP (Laravel)", "TypeScript (NestJS)", "Golang", "AWS", "Docker", "CI/CD", "MongoDB", "MySQL", "Datadog", "Bugsnag"]
languages:    ["Português (Nativo)", "Inglês (Profissional)"]
links:
  github:     "https://github.com/madebyallanbahr"
  linkedin:   "https://www.linkedin.com/in/madebyallanbahr"
  email:      "allanbsbahr@icloud.com"
```

### 5.3 Experiência Profissional

**Objetivo:** Trajetória profissional crua e direta. Sem floreios.

- Layout: timeline vertical com linha grossa (5px) à esquerda, nodes quadrados (sem radius)
- Cards com `--border-brutal` no topo, `--shadow-brutal-sm`
- Cargo em `Space Mono` 700 UPPERCASE, empresa em accent
- Período em `JetBrains Mono` `font-size-xs` com tracking-ultra
- Descrição compacta, bullet points sem decoração
- Tech tags inline no rodapé do card
- Hover: card translate(-4px, -4px) + shadow-hover
- Ordem cronológica inversa
- Seção numerada: "03/ EXPERIENCE"
- Marquee separator antes da seção: "EXPERIENCE * CAREER * WORK *" (repetido)

**Dados:**
```
experiencias:
  - cargo:       "Software Developer"
    empresa:     "Melhor Envio"
    periodo:     "Mai 2025 — Presente"
    descricao:   "Logistics sector — post-shipment & package tracking. Feature development & enhancement with PHP/Laravel. API integrations with carriers and third-party platforms. Process automation for real-time tracking and carrier communication. Distributed services architecture and observability tooling."
    tecnologias: ["PHP", "Laravel", "AWS", "Datadog", "Bugsnag", "Docker", "CI/CD"]

  - cargo:       "Software Developer (Security Squad)"
    empresa:     "Melhor Envio"
    periodo:     "Nov 2024 — Mai 2025"
    descricao:   "Security-focused role protecting platform and user data. Data anonymization & PII protection (LGPD compliance). Vulnerability remediation via bug bounty and internal audits. WAF configuration and application hardening. Secure coding practices and security-focused code reviews."
    tecnologias: ["PHP", "Laravel", "WAF", "OWASP", "API Security"]

  - cargo:       "JA (Junior Associate)"
    empresa:     "Melhor Envio"
    periodo:     "Set 2023 — Nov 2024"
    descricao:   "Entry-level development role, contributing to the logistics platform."
    tecnologias: ["PHP", "Laravel"]
```

### 5.4 Projetos

**Objetivo:** Showcase visual com impacto. Cada projeto é uma peça.

- Grid assimétrico: tamanhos variados de cards (featured = 2 cols, regular = 1 col)
- Cards com rotação leve (`rotate(-1deg)` a `rotate(2deg)`), varia por card
- Imagem: grayscale + scanlines por padrão, full color no hover
- Título em `Space Mono` 700 UPPERCASE sobre a imagem (posição absolute, bottom)
- Tech tags no rodapé do card
- Links (live/repo): ícones com `--border-brutal`, hover accent
- Hover: card straightens (`rotate(0)`), shadow-hover, imagem ganha cor
- Seção numerada: "04/ PROJECTS"
- Filtro por tecnologia (opcional): botões tag-style no topo da seção

**Dados:**
```
# [TODO] Preencher com projetos do GitHub ou projetos pessoais/profissionais.
# Verificar repositórios em https://github.com/madebyallanbahr
projetos:
  - titulo:      "[TODO]"
    descricao:   "[TODO]"
    imagem:      "[TODO]"
    tecnologias: "[TODO]"
    link_live:   "[TODO]"
    link_repo:   "[TODO]"
```

### 5.5 Educação & Cursos

**Objetivo:** Formação e aprendizado contínuo. Compacto e funcional.

- Seção numerada: "05/ EDUCATION"
- Dividido em: **Formação Acadêmica** (destaque maior) e **Cursos & Certificações** (lista compacta)
- Formação: card com `--border-heavy`, instituição em accent, curso em headline mono
- Cursos: lista vertical, cada item com `--border-thin` bottom, layout inline (nome | plataforma | ano)
- Hover nos cursos: background sutil + translate
- Certificados com link externo (ícone arrow brutalista)

**Dados:**
```
formacao:
  - instituicao: "UniCesumar"
    curso:       "Tecnólogo em Análise e Desenvolvimento de Sistemas"
    periodo:     "Fev 2024 — Fev 2027"
    descricao:   ""

cursos:
  - nome:        "Segurança em Tecnologia da Informação"
    plataforma:  "[TODO: Plataforma]"
    ano:         "[TODO]"
    certificado: "[TODO]"
  - nome:        "Aprenda Go (Golang)"
    plataforma:  "Otávio Augusto Gallego"
    ano:         "[TODO]"
    certificado: "[TODO]"
  - nome:        "AI Product Week"
    plataforma:  "[TODO: Plataforma]"
    ano:         "[TODO]"
    certificado: "[TODO]"
  - nome:        "Desenvolvimento Web Avançado com PHP, Laravel e Vue.JS"
    plataforma:  "[TODO: Plataforma]"
    ano:         "[TODO]"
    certificado: "[TODO]"
```

### 5.6 Contato

**Objetivo:** Call to action final. Direto e impossível de ignorar.

- Seção numerada: "06/ CONTACT"
- Headline gigante: "LET'S TALK." em `Clash Display` 900, `font-size-3xl`, glitch effect
- Email exibido em monospace grande com botão copy-to-clipboard (feedback visual: "COPIED!" com flash accent)
- Links sociais: dispostos em linha, ícones com `--border-brutal`, hover invert (bg branco, ícone preto)
- Seção pode usar `--color-bg-invert` (fundo branco, texto preto) para contraste com o resto do site
- Marquee separator: "LET'S BUILD SOMETHING * GET IN TOUCH *" (repetido)

### 5.7 Download CV

**Objetivo:** Acesso direto ao currículo. Sem fricção.

- Botão `BrutalButton` primary: `--border-heavy`, `--shadow-brutal`, texto "DOWNLOAD CV" em mono UPPERCASE
- Hover: translate(-4px, -4px), shadow-accent, possível glitch flash
- Active/pressed: translate(0,0), shadow desaparece
- Arquivo PDF estático em `public/cv.pdf` com atributo `download`
- Presente em dois lugares: nav (versão compacta) e seção contato (versão destacada)
- Metadata opcional abaixo do botão: "PDF * 120KB * Updated Feb 2026" em `font-size-xs`, `text-secondary`

---

## 6. Estrutura de Componentes

```
src/
├── assets/
│   ├── fonts/
│   ├── images/
│   └── noise.svg
├── components/
│   ├── common/
│   │   ├── GlitchText/
│   │   ├── BrutalButton/
│   │   ├── CustomCursor/
│   │   ├── Marquee/
│   │   ├── NoiseOverlay/
│   │   └── SectionDivider/
│   ├── layout/
│   │   ├── Header/
│   │   ├── Footer/
│   │   └── Navigation/
│   └── sections/
│       ├── Hero/
│       ├── About/
│       ├── Experience/
│       ├── Projects/
│       ├── Education/
│       └── Contact/
├── data/
│   └── portfolio.ts          /* Dados pessoais centralizados */
├── hooks/
│   ├── useGlitchEffect.ts
│   ├── useScrollSpy.ts
│   └── useCustomCursor.ts
├── styles/
│   ├── global.css
│   ├── variables.css          /* Design tokens */
│   ├── reset.css
│   └── animations.css         /* Keyframes glitch, noise, etc. */
├── App.tsx
├── main.tsx
└── vite-env.d.ts
public/
├── cv.pdf                     /* CV para download */
└── favicon.ico
```

---

## 7. Requisitos Funcionais

| ID | Requisito | Prioridade |
|---|---|---|
| RF-01 | Exibir seção Hero com nome e headline com efeito glitch | Alta |
| RF-02 | Exibir seção Sobre Mim com bio, idade, localização e stack | Alta |
| RF-03 | Exibir seção Experiência Profissional em timeline/grid | Alta |
| RF-04 | Exibir seção Projetos com cards, imagens e links | Alta |
| RF-05 | Exibir seção Educação com formação e cursos | Alta |
| RF-06 | Exibir seção Contato com links e email | Alta |
| RF-07 | Botão de download do CV em PDF | Alta |
| RF-08 | Navegação SPA com scroll suave entre seções | Alta |
| RF-09 | Efeitos visuais brutalistas (glitch, noise, distortion) | Média |
| RF-10 | Cursor customizado | Baixa |
| RF-11 | Marquee text nos separadores de seção | Baixa |
| RF-12 | Responsividade mobile-first | Alta |
| RF-13 | Filtro de projetos por tecnologia | Baixa |

---

## 8. Requisitos Não-Funcionais

| ID | Requisito | Meta |
|---|---|---|
| RNF-01 | Performance | Lighthouse Performance > 90 |
| RNF-02 | Acessibilidade | Lighthouse Accessibility > 80, navegação por teclado |
| RNF-03 | SEO | Meta tags, Open Graph, título descritivo |
| RNF-04 | Responsividade | Funcional em 320px — 2560px |
| RNF-05 | Compatibilidade | Chrome, Firefox, Safari, Edge (últimas 2 versões) |
| RNF-06 | Bundle Size | < 500KB gzipped (initial load) |
| RNF-07 | First Contentful Paint | < 1.5s |
| RNF-08 | Animações | 60fps, `prefers-reduced-motion` respeitado |

---

## 9. User Flow

```
[Acessa URL]
    ↓
[Hero — Impacto visual, nome + glitch]
    ↓ scroll
[Sobre Mim — Bio, stack, links]
    ↓ scroll
[Experiência — Timeline profissional]
    ↓ scroll
[Projetos — Grid de trabalhos]
    ↓ scroll
[Educação — Formação e cursos]
    ↓ scroll
[Contato — Email, social, CTA]

[Nav fixa] → scroll para qualquer seção
[Botão CV] → download do PDF (disponível no nav e em contato)
```

---

## 10. Critérios de Aceite

- [ ] Todas as 7 seções renderizam corretamente
- [ ] Efeito glitch funciona no hero headline
- [ ] Noise overlay visível em pelo menos 2 seções
- [ ] Navegação SPA funcional com scroll suave
- [ ] Botão de download do CV baixa o PDF corretamente
- [ ] Layout responsivo em mobile (375px), tablet (768px) e desktop (1440px)
- [ ] `prefers-reduced-motion` desativa animações pesadas
- [ ] Lighthouse Performance > 90
- [ ] Dados pessoais centralizados em `src/data/portfolio.ts`
- [ ] Todas as imagens com lazy loading
- [ ] Links externos com `target="_blank"` e `rel="noopener noreferrer"`

---

## 11. Dados Pessoais (Preencher)

> **Status:** Dados principais preenchidos via LinkedIn. Campos `[TODO]` restantes: projetos (seção 5.4), plataformas/anos dos cursos (seção 5.5).

```yaml
# Informações Pessoais
nome:         "Allan Bahr"
idade:        "21"
localizacao:  "Pelotas, RS — Brasil"
headline:     "Software Developer | Laravel, PHP, TypeScript & Golang"
bio:          "Software Developer with 2+ years building scalable back-end solutions at Melhor Envio. Security Champion. Passionate about clean code and architectural thinking."

# Links
github:       "https://github.com/madebyallanbahr"
linkedin:     "https://www.linkedin.com/in/madebyallanbahr"
email:        "allanbsbahr@icloud.com"

# Experiência Profissional
experiencias: "3 cargos @ Melhor Envio (Set 2023 — Presente) — Ver seção 5.3"

# Projetos
projetos:     "[TODO] — Preencher com repos do GitHub — Ver seção 5.4"

# Educação
formacao:     "Tecnólogo ADS @ UniCesumar (2024-2027) — Ver seção 5.5"
cursos:       "4 certificações listadas — Ver seção 5.5"
```

---

## 12. Roadmap de Desenvolvimento

| Fase | Escopo | Estimativa |
|---|---|---|
| 1 — Setup | Vite + React + TS, estrutura de pastas, design tokens, reset CSS | 1 dia |
| 2 — Layout Base | Header, nav, footer, seções skeleton, routing | 1 dia |
| 3 — Conteúdo | Implementar todas as 7 seções com dados estáticos | 2-3 dias |
| 4 — Efeitos | Glitch, noise, cursor, marquee, hover states | 2 dias |
| 5 — Responsividade | Mobile-first adjustments, breakpoints | 1 dia |
| 6 — Polish | Performance, a11y, SEO, testes cross-browser | 1 dia |
| 7 — Deploy | CI/CD, domínio, analytics (opcional) | 0.5 dia |
