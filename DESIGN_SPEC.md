# DESIGN_SPEC — NailsJacone

> Fonte oficial de design do projeto. Consolidação, sem alterações de conteúdo, de dois arquivos do pacote `stitch_nails_jacone_design_system.zip`:
> **Parte 1** = `diretrizes_de_design_nailsjacone_c1a2db.md` (regras de repaginação e checklist) e
> **Parte 2** = `nailsjacone_design_system.md` (design system: cores, tipografia, layout, elevação, formas, motion, voz).
> Em caso de divergência entre as partes, vale a Parte 1 (diretrizes); divergências conhecidas estão registradas no plano de execução.

---

# PARTE 1 — Diretrizes de Design e Repaginação


## 1. Objetivo e Direção Criativa
Repaginar a interface do sistema de agendamento **NailsJacone** para transmitir uma estética **feminina, leve, charmosa e acolhedora** (alinhada ao universo de nail design / estúdio de beleza), **mantendo 100% da estrutura funcional, fluxo de telas e layout já construídos** (Cabeçalho superior, página de Agenda, página de Clientes e página de Serviços).

> **Regra de Ouro:** Não alterar rotas, lógica de estado, estrutura dos formulários ou regras de negócio. A transformação deve acontecer através da paleta de cores (tokens do tema), tipografia, bordas, sombras suaves e micro-interações.

---

## 2. Identidade Visual e Atmosfera
- **Personalidade:** Editorial suave, delicado e sofisticado — evitando aparência corporativa/fria (cinza azulado e preto pesado) ou visual exagerado/infantil.
- **Sensação:** Limpeza, organização, cuidado artesanal e charme (como um estúdio boutique de unhas moderno).
- **Contraste e Legibilidade:** Manter contraste confortável para uso diário no celular e desktop durante atendimentos rápidos.

---

## 3. Paleta de Cores (Tokens para `styled-components` / Tema)
Substituir os tons atuais de cinza frio (`#f8fafc`), verde-escuro técnico e preto azulado (`#0f172a`) por uma paleta quente, rosada e refinada:

| Token Semântico | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| `fundo` (Background) | `#FDF8F6` | Fundo geral da página (off-white rosado / pêssego muito suave) |
| `superficie` (Surface) | `#FFFFFF` | Fundo dos cards de formulário, listas e cabeçalho |
| `superficieSuave` | `#FAF0ED` | Fundo de estado vazio (*empty state*), hover sutil e pills inativas |
| `primaria` (Primary) | `#B85D6F` | Botão principal (*Agendar*, *Adicionar*), aba ativa do menu e filtro selecionado |
| `primariaHover` | `#9E4859` | Estado `:hover` dos botões principais |
| `destaque` (Accent) | `#E8B4B8` | Barra superior decorativa do header (`border-top`), foco de inputs e detalhes sutis |
| `tinta` (Text Primary) | `#3D2C2E` | Títulos principais (`Agenda`, `Clientes`, `Serviços`) e textos de destaque (marrom-ameixa escuro, mais suave que preto puro) |
| `tintaSuave` (Text Muted) | `#7D6669` | Subtítulos, labels de apoio, telefones e duração dos serviços |
| `linha` (Border) | `#EFE0DC` | Bordas de cards, inputs e divisórias suaves |
| `perigo` (Danger) | `#C94A5A` | Texto e borda do botão *Remover* (tom framboesa suave em vez de vermelho vivo) |
| `perigoFundo` | `#FDF2F4` | Hover suave do botão *Remover* |

---

## 4. Tipografia
Combinar uma fonte editorial delicada para títulos principais com uma fonte geométrica/humanista limpa para formulários, números e listas:

- **Títulos de Página e Marca (`NailsJacone`, `Agenda`, `Clientes`, `Serviços`):**
  - Sugestão Google Fonts: **`Playfair Display`** ou **`Cormorant Garamond`** (peso `600` ou `700`), trazendo elegância feminina imediata sem comprometer a leitura.
  - Na marca `NailsJacone` no cabeçalho: pode receber um pequeno detalhe visual delicado (ex: um ponto `•` ou ícone minimalista em `#B85D6F`).
- **Interface, Labels, Inputs, Preços e Botões:**
  - Sugestão Google Fonts: **`Plus Jakarta Sans`** ou **`DM Sans`** (pesos `400`, `500`, `600`, `700`), mantendo legibilidade impecável em campos de data, hora e valores em `R$`.

---

## 5. Formas, Bordas e Elevação
- **Raio de Borda (`border-radius`):**
  - Cards principais (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço` e itens de lista): aumentar para **`16px`** (mais orgânico e acolhedor que cantos retos).
  - Inputs e Selects: **`10px`**.
  - Botões principais (`Agendar`, `Adicionar`) e filtros (`Pendentes`, `Concluídos`, etc.): **`9999px` (formato pílula / pill)** ou **`12px`** com cantos bem suaves.
- **Sombras (`box-shadow`):**
  - Substituir bordas marcadas por sombras difusas com subtom quente:
    `0 4px 20px -2px rgba(61, 44, 46, 0.05)` nos cards principais.
  - Nos cards de lista (`Clientes` e `Serviços`), aplicar leve elevação no hover (`translateY(-1px)` e borda `#E8B4B8`).

---

## 6. Ajustes Específicos por Elemento (Mantendo a Estrutura Atual)

### A. Cabeçalho (`Cabecalho.tsx` / `Cabecalho.styles.ts`)
- Manter a faixa superior decorativa (`border-top: 5px solid`), alterando a cor para um degradê suave ou tom sólido de rosé (`#E8B4B8` / `#B85D6F`).
- Manter o alinhamento da marca à esquerda e links (`Agenda`, `Clientes`, `Serviços`) à direita.
- O indicador da aba ativa (`$ativo`) deve usar `#B85D6F` com borda inferior arredondada de `3px` e texto em `#3D2C2E`.

### B. Títulos e Resumo Superior
- Manter o título (`Agenda`, `Clientes`, `Serviços`) e o subtítulo descritivo logo abaixo.
- Na tela **Agenda**, destacar o resumo (*"Hoje: 0 pendentes e R$ 0,00 recebidos"*) em um badge/faixa discreta com fundo `#FAF0ED` e texto `#7D6669`, dando mais charme visual.

### C. Cards de Formulário (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço`)
- Manter exatamente os mesmos campos, grid e alinhamentos atuais.
- Inputs devem ter borda `1px solid #EFE0DC`, fundo `#FFFFFF` e estado `:focus` com borda `#B85D6F` e anel suave `0 0 0 3px rgba(184, 93, 111, 0.12)`.
- Botões primários (`Agendar` e `Adicionar`): fundo `#B85D6F`, texto branco `#FFFFFF`, sem aparência pesada de bloco preto.

### D. Filtros e Estado Vazio (`Agenda`)
- Pills de filtro (`Pendentes`, `Concluídos`, `Cancelados`, `Todos`):
  - Ativo: fundo `#B85D6F`, texto `#FFFFFF`.
  - Inativo: fundo `#FFFFFF`, borda `#EFE0DC`, texto `#7D6669`, hover em `#FAF0ED`.
- Caixa de lista vazia (*"Nenhum agendamento nesta lista."*): borda tracejada suave (`1.5px dashed #E8B4B8`), fundo `#FAF0ED` e texto `#7D6669`.

### E. Cards de Listagem (`Clientes` e `Serviços`)
- Manter o layout horizontal (informações à esquerda, valor e botão `Remover` à direita).
- Botão `Remover`: estilo *ghost/outlined* delicado com borda `#E8B4B8`, texto `#C94A5A` e `border-radius: 10px`, evitando sensação agressiva.

---

## 7. Checklist de Implementação para o Agente
1. Localizar o arquivo de configuração de tema (ex: `styles/theme.ts` ou equivalente) e atualizar os tokens de cores conforme a **Seção 3**.
2. Configurar as fontes **`Playfair Display`** (títulos) e **`Plus Jakarta Sans`** (corpo/UI) via `next/font/google` no `layout.tsx`.
3. Atualizar `Cabecalho.styles.ts` e os estilos globais/componentes de cards, inputs, botões e pills seguindo as **Seções 5 e 6**.
4. Garantir responsividade mobile sem quebrar o alinhamento dos formulários e listas existentes.
5. Executar `npm run build` / `pnpm run build` ao final para validar que não há erros de TypeScript ou estilização.

---

# PARTE 2 — Design System

---
name: "NailsJacone — Estúdio Boutique"
description: "Warm, feminine, editorial-soft design system for the NailsJacone nail studio scheduling application (Agenda, Clientes, Serviços)."
---

## Overview

**NailsJacone** is a scheduling and studio management interface for a boutique nail design studio. Its visual identity balances **editorial warmth and delicate femininity** with **crisp, everyday operational clarity**—allowing fast appointment booking, client lookup, and service management on both desktop and mobile without feeling cold or corporate.

The design direction pairs an **Editorial Soft Minimalism** aesthetic with warm rose-blush surfaces, deep plum-brown typography, and generous `16px` rounded containers. Every structural layout, route, and form flow from the existing application (`Agenda`, `Clientes`, `Serviços`) is preserved while transforming the atmosphere through warm rose-tinted tokens, serif display headings, and gentle micro-interactions.

---

## Colors

The palette replaces cold slate grays and heavy black with a warm, rosy, refined spectrum anchored by **Rosewood (`#B85D6F`)** and **Blush Petal (`#E8B4B8`)** on a soft **Porcelain Blush (`#FDF8F6`)** canvas.

- **Background (`fundo` / `surface`):** `#FDF8F6` creates a warm, inviting off-white canvas, while `#FFFFFF` (`superficie`) elevates form cards, list items, and the top header.
- **Soft Surface (`superficie-suave` / `surface-container-low`):** `#FAF0ED` provides a delicate blush tint for empty-state boxes, summary badges, and subtle hover states.
- **Primary (`primaria` / `primary`):** `#B85D6F` (hover `#9E4859`) drives primary actions (*Agendar*, *Adicionar*), active navigation indicators, and selected filter pills. Note: paired with dark plum text or a deeper contrast-safe fill when required for WCAG AA compliance.
- **Accent (`destaque` / `secondary`):** `#E8B4B8` highlights the 5px decorative top border of the header, input focus accents, list-card hover borders, and empty-state dashed outlines.
- **Ink (`tinta` / `on-surface` & `tinta-suave` / `on-surface-variant`):** `#3D2C2E` (deep plum-brown) replaces harsh pure black for headings and primary text; `#7D6669` softens subtitles, helper labels, phone numbers, and service durations.
- **Border (`linha` / `outline-variant`):** `#EFE0DC` defines subtle card, input, and divider hairlines.
- **Danger (`perigo` / `error` & `perigo-fundo` / `error-container`):** `#C94A5A` (soft raspberry) with `#FDF2F4` hover background styles destructive actions (*Remover*) without feeling aggressive.

```yaml
colors:
  fundo: "#FDF8F6"
  superficie: "#FFFFFF"
  superficie-suave: "#FAF0ED"
  primaria: "#B85D6F"
  primaria-hover: "#9E4859"
  destaque: "#E8B4B8"
  tinta: "#3D2C2E"
  tinta-suave: "#7D6669"
  linha: "#EFE0DC"
  perigo: "#C94A5A"
  perigo-fundo: "#FDF2F4"

  primary: "#9E4859"
  on-primary: "#FFFFFF"
  primary-hover: "#873B4B"
  primary-container: "#FFD9DE"
  on-primary-container: "#5C1528"
  secondary: "#E8B4B8"
  on-secondary: "#3D2C2E"
  surface: "#FDF8F6"
  surface-container-lowest: "#FFFFFF"
  surface-container-low: "#FAF0ED"
  on-surface: "#3D2C2E"
  on-surface-variant: "#7D6669"
  outline: "#7D6669"
  outline-variant: "#EFE0DC"
  error: "#C94A5A"
  on-error: "#FFFFFF"
  error-container: "#FDF2F4"
  on-error-container: "#89192E"
```

---

## Typography

A dual-font strategy pairs a refined editorial serif for brand and page titles with a clean, humanist sans-serif for forms, schedules, phone numbers, and currency values (`R$`).

- **Display & Page Titles (`Playfair Display`, weights 600–700):** Used for the `NailsJacone` header brand mark (accented with a delicate `#B85D6F` dot) and page headings (`Agenda`, `Clientes`, `Serviços`).
- **UI, Forms, Prices & Lists (`Plus Jakarta Sans`, weights 400–700):** Used for navigation links, section headings (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço`), form labels, inputs, filter pills, list rows, and buttons.
- **Monospace (`Spline Sans Mono`, weight 400–500):** Reserved for optional technical or reference codes.

```yaml
typography:
  display-lg:
    fontFamily: "Playfair Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.4px
  display-lg-mobile:
    fontFamily: "Playfair Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.2px
  headline-lg:
    fontFamily: "Playfair Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Playfair Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 13px
    fontWeight: 600
    lineHeight: 18px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
```

---

## Layout & Spacing

The layout preserves the existing centered single-column workspace (`max-width: 960px` on desktop) anchored by a full-width top navigation bar (`Cabecalho`) with a `5px` decorative rose top border (`#E8B4B8` to `#B85D6F`).

- **Desktop & Tablet (`>= 768px`):** Centered content column with `24px` horizontal page padding. Form cards use a responsive multi-column grid (3 columns for `Novo agendamento` and `Adicionar serviço`, 2 inputs + action button for `Adicionar cliente`). List cards (`Clientes`, `Serviços`) use a horizontal flex layout with primary info on the left and price + `Remover` action on the right.
- **Mobile (`< 768px`):** Form grids collapse cleanly to a single column (`16px` vertical gap), primary action buttons expand to full width, and filter pills wrap gracefully without horizontal overflow.
- **Spacing Rhythm:** Built on an `8px` base unit with `4px` micro-adjustments. Keep internal component padding (`12px–24px`) distinct from inter-section gaps (`24px–40px`).

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 24px
```

---

## Elevation & Depth

Hierarchy relies on **tonal surface contrast and extra-diffused warm ambient shadows** rather than heavy drop shadows or stark borders.

- **Main Cards (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço`):** Crisp `#FFFFFF` surface, `1px solid #EFE0DC` hairline border, and a soft plum-tinted ambient shadow (`0 4px 20px -2px rgba(61, 44, 46, 0.05)`).
- **List Item Cards (`Clientes`, `Serviços`):** `#FFFFFF` surface with `1px solid #EFE0DC` border; on hover, they gently lift (`translateY(-1px)`) and shift border color to `#E8B4B8`.
- **Empty State Containers:** Recessed `#FAF0ED` fill framed by a `1.5px dashed #E8B4B8` border, clearly distinguishing empty lists from interactive cards.
- **Focus Rings:** Inputs and interactive controls display a `#B85D6F` border with a soft `0 0 0 3px rgba(184, 93, 111, 0.12)` halo.

---

## Shapes

Organic, welcoming corner radii soften every interactive surface and replace sharp rectangular geometry.

- **Cards & List Rows (`16px` / `lg`):** Form containers and client/service list cards.
- **Inputs, Selects & Outlined Danger Buttons (`10px` / `DEFAULT`):** Text fields, dropdowns, date/time pickers, and the `Remover` ghost button.
- **Primary Buttons & Filter Pills (`9999px` / `full`):** Pill-shaped `Agendar` and `Adicionar` primary buttons as well as status filter pills (`Pendentes`, `Concluídos`, `Cancelados`, `Todos`).
- **Active Tab Indicator (`3px`):** Rounded bottom bar under the active navigation link (`Agenda`, `Clientes`, `Serviços`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

---

## Motion & Micro-interaction

Motion is gentle, tactile, and restrained—enhancing responsiveness during quick salon bookings without distracting from daily tasks.

- **Interactive Feedback (`state-change`):** Button hovers, filter pill selections, and input focus rings transition smoothly in `150ms`.
- **Card Hover (`card-hover`):** Client and service list items lift `1px` vertically with a border tint shift over `180ms`.
- **Surface Transitions (`surface-enter` / `surface-exit`):** List additions and empty-state swaps decelerate softly on entry (`220ms`) and exit briskly (`150ms`).
- **Accessibility:** Honor `prefers-reduced-motion: reduce` by disabling translate/transform animations while preserving color/opacity feedback.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

---

## Voice & Content Strategy

Copy is written in warm, clear, natural **Brazilian Portuguese (`pt-BR`)**, tailored to a boutique nail studio owner managing daily appointments.

- **Tone of Voice:** Welcoming, organized, and concise—never robotic or overly formal. Example: *"Cadastre os contatos para agendar em poucos toques."*
- **Capitalisation:** Sentence case across page titles, form labels, buttons, and helper text (`Novo agendamento`, `Horário fixo (repetir)`).
- **Terminology:** Consistent domain terms—`Agenda`, `Clientes`, `Serviços`, `Agendar`, `Adicionar`, `Remover`.
- **Action Labels:** Clear, single-verb or concise outcome labels (`Agendar`, `Adicionar`, `Remover`).
- **Empty & Summary States:** Helpful, calm phrasing (`Nenhum agendamento nesta lista.`, `Hoje: 0 pendentes e R$ 0,00 recebidos.`).
- **Numbers, Dates & Units:** Brazilian currency format (`R$ 80,00`), `DD/MM/AAAA` dates (`10/11/2026`), 24-hour times (`14:30`), and minute durations (`30 min`, `120 min`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
