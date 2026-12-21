# CLAUDE.md — NailsJacone (agenda)

## Fonte oficial de design

@DESIGN_SPEC.md

Toda decisão visual (paleta, tipografia, raios, sombras, motion, tom de voz) segue o `DESIGN_SPEC.md`.
Regra de ouro dele: **não alterar rotas, lógica de estado, estrutura dos formulários nem regras de negócio** ao
mexer no visual. Se algo no código contradizer o spec, o spec vence; se o spec for ambíguo ou tiver
divergência interna, pergunte antes de decidir.

## Stack e padrões técnicos

- **Next.js 15** (App Router) + **React 19** + **TypeScript** com `"strict": true`.
- **framer-motion v12**, **sonner** (toasts) e **Capacitor 8** (Android). Detalhes em "Movimento, toasts e Android".
- **styled-components v6** para todo estilo. Sem CSS Modules, Tailwind ou CSS inline além do necessário.
  - Cores, raios e demais valores de design vivem no tema (`styles/foundation/theme.ts`) e são lidos via `theme`.
    Não escreva hex solto em componentes; se faltar token, crie-o no tema.
  - Props de estilo transitórias usam o prefixo `$` (ex.: `$ativo`, `$variante`).
  - Tipagem do tema: `styles/foundation/styled.d.ts` estende `DefaultTheme` a partir de `typeof tema`.
- **Proibido `any`** (incluindo `as any`, `@ts-ignore` e `@ts-expect-error` sem justificativa). Use `unknown` + type
  guards (padrão em `lib/guards.ts`) ou tipos explícitos.
- Gerenciador de pacotes: **pnpm** (`pnpm install`, `pnpm run dev`, `pnpm run build`).
  O README menciona npm e há dois lockfiles; considere `pnpm-lock.yaml` como o oficial.
- Idioma: nomes de domínio, textos de UI e comentários em **português (pt-BR)**.

## Arquitetura (respeitar)

    app/                       rotas: / (Agenda), /clientes, /servicos; layout.tsx e providers.tsx
    components/layout/         estrutura de navegação e cabeçalho
    components/agenda/         filtros, busca, formulário e apresentação dos agendamentos
    components/feedback/       modais de confirmação e notificações
    components/providers/      providers de React e integração com styled-components
    components/pwa/            registro do service worker
    styles/components/         estilos de componentes, separados dos arquivos de componente
    styles/foundation/         tema, tipagem do tema e estilos globais
    styles/primitives/         primitives visuais compartilhadas (ui.tsx)
    styles/pages/              estilos específicos de páginas
    styles/animations/         tokens de animação
    config/app.ts              ponto único de adaptação do negócio (nome, rótulos, serviços iniciais)
    context/                   AgendaProvider.tsx (estado e regras de negócio) e useLocalStorage.ts (persistência)
    lib/                       tudo que não é tela nem estado: tipos.ts (modelos de dados), funções puras
                               (format, guards, id, recorrencia, serie, agrupamento, busca, conflitos, ordenacao, notificacoes)

- Regras de negócio e mutações de estado ficam no **contexto**; páginas só consomem `useAgenda()`.
- Lógica pura e reutilizável (ordenação, formatação, datas) vai em `lib/`, sem dependência de React.
- Componentes de UI compartilhados ficam em `styles/primitives/ui.tsx`. Código de componente fica em `components/`
  e arquivos de estilo ficam apenas em `styles/`; mantenha-os em arquivos distintos, sem estilos em `index.ts(x)`.
- Importe com o alias `@/` (não use caminhos relativos como `../../config/app`).
- Páginas e componentes com hooks/estado têm `"use client"` no topo.
- **Nunca mutar o estado**: ao ordenar ou filtrar, trabalhe em cópia (`[...lista].sort(...)`, `.filter(...)`).
- Dados persistem em `localStorage` com prefixo `config.prefixoStorage`; qualquer novo dado persistido precisa de
  type guard em `lib/guards.ts`.

## Movimento, toasts e Android

- **Movimento:** use `m.*` (nunca `motion.*`; o `LazyMotion` está em modo `strict`) e os tempos/curvas de
  `styles/animations/movimento.ts`, que espelham o DESIGN_SPEC (150/180/220ms). Componentes estilizados animados são
  `styled(m.li)` etc. `MotionConfig reducedMotion="user"` já respeita "reduzir movimento".
  Nunca use `transform: none !important` no CSS global: quebra o Framer Motion e os toasts.
- **Edição de agendamento:** acontece no formulário principal da Agenda (`editandoId` na página; ação
  `editarAgendamento` no `AgendaProvider`). Só agendamentos pendentes. Cliente, serviço, data/hora e recorrência são
  editáveis. A página só envia uma nova `RegraRecorrencia` se o usuário a alterou; o cálculo (o que sai, o que
  entra, conflitos) é puro e vive em `lib/serie.ts` (`planejarEdicao`): as ocorrências futuras **pendentes** da série
  são substituídas, nunca duplicadas, e histórico (concluídos, cancelados, passado) não é tocado. A regra de conflito
  vive em `lib/conflitos.ts`. Atalhos de horário ficam em `config.horariosRapidos`.
- **Campos opcionais e retrocompatibilidade:** `Cliente.telefone` e `Servico.duracaoMinutos` são opcionais; os
  guards aceitam dados antigos (com o campo) e novos (sem). Nunca exiba `duracaoMinutos` direto: use
  `formatarDuracao` (vazio se ausente) e, para conflitos, `duracaoEfetivaMinutos` (cai em
  `config.duracaoPadraoMinutos`). Telefone ausente: não renderize nada (não há botão de contato).
- **Data e hora do formulário:** usam `<input type="date">` e `<input type="time">` nativos. O estado da tela guarda
  a data como `AAAA-MM-DD`; `montarDataHoraISO` (lib/format) só reordena texto e valida, gerando o `dataHora`
  interno (`AAAA-MM-DDTHH:MM`, formato salvo no localStorage). Nunca converta data com `new Date("AAAA-MM-DD")` nem
  `toISOString()` (UTC desloca o dia): use os getters locais (`dataRelativaCampo`) ou texto. O formato exibido
  (`dd/mm/aaaa`) vem do idioma do sistema; resumos e listas formatam à mão com `isoParaDataBR`.
- **Toasts:** só `lib/notificacoes.ts` importa `toast` do sonner; as chamadas partem do `AgendaProvider`
  (handlers de evento, nunca dentro de `setState` updater nem de `useEffect`). Páginas não disparam toast.
  Erros de validação de formulário continuam inline, perto dos campos.
- **Build estático:** `output: "export"` + `trailingSlash: true`. Não use recursos que exijam servidor
  (route handlers dinâmicos, Server Actions, `cookies()`, `next/image` otimizado). `usePathname()` vem com
  barra final (`/clientes/`): normalize antes de comparar.
- **PWA/Android:** `app/manifest.ts`, `public/sw.js` (registro só em produção e fora do Capacitor),
  `capacitor.config.ts` e `docs/ANDROID.md`. Use `env(safe-area-inset-*)` em elementos junto às bordas da tela
  e alvos de toque de pelo menos 44px (`@media (pointer: coarse)`).

## Armadilhas conhecidas

- Não deixe arquivos de código soltos na raiz: o `tsconfig` compila `**/*.ts(x)`, então cópias esquecidas ali
  entram na checagem de tipos (já houve 8 duplicados antigos, removidos).
- Fontes via `next/font/google` exigem acesso à internet durante o `build`.
- Há um único lockfile oficial: `pnpm-lock.yaml`. Não gere `package-lock.json`.

## Validação antes de concluir qualquer tarefa

1. `pnpm install` (se o `package.json` mudou) e `pnpm exec tsc --noEmit` — sem erros de tipo.
2. `pnpm run build` — compila sem erros.
3. Conferir manualmente as três telas (Agenda, Clientes, Serviços) em largura mobile (~375px) e desktop.
