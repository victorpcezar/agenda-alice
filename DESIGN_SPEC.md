# DESIGN_SPEC — NailsJacone

> Fonte oficial de design do projeto. Consolidação, sem alterações de conteúdo, de dois arquivos do pacote `stitch_nails_jacone_design_system.zip`:
> **Parte 1** = `diretrizes_de_design_nailsjacone_c1a2db.md` (regras de repaginação e checklist) e
> **Parte 2** = `nailsjacone_design_system.md` (design system: cores, tipografia, layout, elevação, formas, motion, voz).
> Em caso de divergência entre as partes, vale a Parte 1 (diretrizes); divergências conhecidas estão registradas no plano de execução.

---

# PARTE 1 — Diretrizes de Design e Repaginação


## 1. Objetivo e Direção Criativa
Estabelecer para o sistema de agendamento **NailsJacone** uma identidade visual **clara, minimalista e contemporânea**, com superfícies quase brancas, tipografia escura e preto como cor de ação. A direção usa produtos digitais minimalistas como referência de simplicidade e contraste, sem reproduzir marcas ou elementos proprietários. Preservar a estrutura funcional, rotas e fluxos existentes.

> **Regra de Ouro:** Não alterar rotas, lógica de estado, estrutura dos formulários ou regras de negócio. A identidade visual muda por meio dos tokens, tipografia, bordas e estados dos componentes.

---

## 2. Identidade Visual e Atmosfera
- **Personalidade:** Minimalista, precisa e acolhedora, com hierarquia tipográfica clara e poucos adornos.
- **Sensação:** Limpeza, organização e confiança durante o atendimento.
- **Contraste e Legibilidade:** Preto carvão para ações e conteúdo principal; cinzas neutros para apoio e divisórias; contraste confortável em celular e desktop.

---

## 3. Paleta de Cores (Tokens para `styled-components` / Tema)
Usar uma paleta clara neutra com preto carvão como cor primária:

| Token Semântico | Valor Hex | Uso Principal |
| :--- | :--- | :--- |
| `fundo` (Background) | `#F7F7F5` | Fundo geral claro, levemente aquecido |
| `superficie` (Surface) | `#FFFFFF` | Fundo dos cards de formulário, listas e cabeçalho |
| `superficieSuave` | `#F0F0EE` | Superfície secundária, hover sutil e pills inativas |
| `primaria` (Primary) | `#111111` | Botões principais, aba ativa do menu e filtro selecionado |
| `primariaHover` | `#30302F` | Estado `:hover` dos botões principais |
| `primariaFundo` | `#E9E9E6` | Fundo suave de estado ativo e seleção |
| `destaque` (Accent) | `#D6D6D2` | Destaque neutro para seleção e detalhes sutis |
| `tinta` (Text Primary) | `#111111` | Títulos e textos principais |
| `tintaSuave` (Text Muted) | `#5B5B57` | Subtítulos, labels de apoio, telefones e duração dos serviços |
| `linha` (Border) | `#E1E1DD` | Bordas de cards, inputs e divisórias suaves |
| `perigo` (Danger) | `#A12A2A` | Texto e borda de ações destrutivas |
| `perigoFundo` | `#FDF2F4` | Hover suave do botão *Remover* |

---

## 4. Tipografia
Usar uma família sans-serif limpa e consistente, com pesos distintos para separar títulos, dados e ações:

- **Títulos e Marca:** `system-ui` / sans-serif, pesos `600` ou `700`, sem ornamento decorativo.
- **Interface, Labels, Inputs, Preços e Botões:** a mesma família sans-serif, pesos `400` a `700`, com números tabulares quando fizer sentido.

---

## 5. Formas, Bordas e Elevação
- **Raio de Borda (`border-radius`):**
  - Cards principais (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço` e itens de lista): aumentar para **`16px`** (mais orgânico e acolhedor que cantos retos).
  - Inputs e Selects: **`10px`**.
  - Botões principais (`Agendar`, `Adicionar`) e filtros (`Pendentes`, `Concluídos`, etc.): **`9999px` (formato pílula / pill)** ou **`12px`** com cantos bem suaves.
- **Sombras (`box-shadow`):**
  - Substituir bordas marcadas por sombras difusas com subtom quente:
    `0 4px 20px -2px rgba(61, 44, 46, 0.05)` nos cards principais.
- Nos cards de lista (`Clientes` e `Serviços`), manter hover discreto com borda neutra e elevação mínima.

---

## 6. Ajustes Específicos por Elemento (Mantendo a Estrutura Atual)

### A. Cabeçalho (`Cabecalho.tsx` / `Cabecalho.styles.ts`)
- Usar cabeçalho limpo, sem faixa decorativa; separar por espaçamento e borda neutra.
- Manter o alinhamento da marca à esquerda e links (`Agenda`, `Clientes`, `Serviços`) à direita.
- O indicador da aba ativa (`$ativo`) deve usar preto carvão e texto de alto contraste.

### B. Títulos e Resumo Superior
- Manter o título (`Agenda`, `Clientes`, `Serviços`) e o subtítulo descritivo logo abaixo.
- Na tela **Agenda**, destacar o resumo (*"Hoje: 0 pendentes e R$ 0,00 recebidos"*) em uma superfície neutra suave, com texto secundário legível.

### C. Cards de Formulário (`Novo agendamento`, `Adicionar cliente`, `Adicionar serviço`)
- Manter exatamente os mesmos campos, grid e alinhamentos atuais.
- Inputs devem ter borda neutra `1px solid #E1E1DD`, fundo `#FFFFFF` e estado `:focus` com borda preta e anel suave.
- Botões primários (`Agendar` e `Adicionar`): fundo `#111111`, texto branco `#FFFFFF` e hover `#30302F`.

### D. Filtros e Estado Vazio (`Agenda`)
- Pills de filtro (`Pendentes`, `Concluídos`, `Cancelados`, `Todos`):
  - Ativo: fundo `#111111`, texto `#FFFFFF`.
  - Inativo: fundo `#FFFFFF`, borda `#E1E1DD`, texto `#5B5B57`, hover em `#F0F0EE`.
- Caixa de lista vazia (*"Nenhum agendamento nesta lista."*): borda tracejada neutra, fundo `#F0F0EE` e texto `#5B5B57`.

### E. Cards de Listagem (`Clientes` e `Serviços`)
- Manter o layout horizontal (informações à esquerda, valor e botão `Remover` à direita).
- Botão `Remover`: estilo *ghost/outlined* com borda neutra e texto de perigo `#A12A2A`.

---

## 7. Checklist de Implementação para o Agente
1. Localizar o arquivo de configuração de tema (`styles/foundation/theme.ts`) e atualizar os tokens de cores conforme a **Seção 3**.
2. Manter tipografia sans-serif do sistema com pesos e tamanhos consistentes.
3. Atualizar `Cabecalho.styles.ts` e os estilos globais/componentes de cards, inputs, botões e pills seguindo as **Seções 5 e 6**.
4. Garantir responsividade mobile sem quebrar o alinhamento dos formulários e listas existentes.
5. Executar `npm run build` / `pnpm run build` ao final para validar que não há erros de TypeScript ou estilização.

---

# PARTE 2 — Referência Histórica do Design System

> Esta seção veio do pacote de design original e descreve uma direção rosada que foi substituída pela identidade visual clara e neutra da Parte 1. Para implementação, os tokens atuais em `styles/foundation/theme.ts` são a fonte de verdade.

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
