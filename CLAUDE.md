# CLAUDE.md — NailsJacone (agenda)

## Fonte oficial de design

@DESIGN_SPEC.md

Toda decisão visual (paleta, tipografia, raios, sombras, motion, tom de voz) segue o `DESIGN_SPEC.md`.
Regra de ouro dele: **não alterar rotas, lógica de estado, estrutura dos formulários nem regras de negócio** ao
mexer no visual. Se algo no código contradizer o spec, o spec vence; se o spec for ambíguo ou tiver
divergência interna, pergunte antes de decidir.

## Stack e padrões técnicos

- **Next.js 15** (App Router) + **React 19** + **TypeScript** com `"strict": true`.
- **styled-components v6** para todo estilo. Sem CSS Modules, Tailwind ou CSS inline além do necessário.
  - Cores, raios e demais valores de design vivem no tema (`styles/theme.ts`) e são lidos via `theme`.
    Não escreva hex solto em componentes; se faltar token, crie-o no tema.
  - Props de estilo transitórias usam o prefixo `$` (ex.: `$ativo`, `$variante`).
  - Tipagem do tema: `styles/styled.d.ts` estende `DefaultTheme` a partir de `typeof tema`.
- **Proibido `any`** (incluindo `as any`, `@ts-ignore` e `@ts-expect-error` sem justificativa). Use `unknown` + type
  guards (padrão em `lib/guards.ts`) ou tipos explícitos.
- Gerenciador de pacotes: **pnpm** (`pnpm install`, `pnpm run dev`, `pnpm run build`).
  O README menciona npm e há dois lockfiles; considere `pnpm-lock.yaml` como o oficial.
- Idioma: nomes de domínio, textos de UI e comentários em **português (pt-BR)**.

## Arquitetura (respeitar)

    app/                       rotas: / (Agenda), /clientes, /servicos; layout.tsx e providers.tsx
    components/<nome>/         componentes reutilizáveis (ex.: cabecalho/Cabecalho.tsx + Cabecalho.styles.ts)
    config/app.ts              ponto único de adaptação do negócio (nome, rótulos, serviços iniciais)
    context/AgendaProvider.tsx estado e regras de negócio (clientes, serviços, agendamentos)
    hooks/useLocalStorage.ts   persistência segura para SSR (valida com type guards)
    lib/                       funções puras: format, guards, id, recorrencia, registry
    styles/                    theme, GlobalStyle e componentes de UI compartilhados (ui.tsx)
    types/agendamento.ts       modelos de dados

- Regras de negócio e mutações de estado ficam no **contexto**; páginas só consomem `useAgenda()`.
- Lógica pura e reutilizável (ordenação, formatação, datas) vai em `lib/`, sem dependência de React.
- Componentes de UI compartilhados ficam em `styles/ui.tsx`; componentes específicos em `components/<nome>/`.
- Importe com o alias `@/` (não use caminhos relativos como `../../config/app`).
- Páginas e componentes com hooks/estado têm `"use client"` no topo.
- **Nunca mutar o estado**: ao ordenar ou filtrar, trabalhe em cópia (`[...lista].sort(...)`, `.filter(...)`).
- Dados persistem em `localStorage` com prefixo `config.prefixoStorage`; qualquer novo dado persistido precisa de
  type guard em `lib/guards.ts`.

## Armadilhas conhecidas

- Existem **cópias duplicadas na raiz** do repositório (`AgendaProvider.tsx`, `ui.tsx`, `format.ts`, `guards.ts`,
  `recorrencia.ts`, `agendamento.ts`, `app.ts`, `page.tsx`). Elas **não são usadas**, mas o `tsconfig` as inclui
  na checagem de tipos. Edite sempre as versões dentro das pastas (`context/`, `styles/`, `lib/`, `types/`,
  `config/`, `app/`).
- Fontes via `next/font/google` exigem acesso à internet durante o `build`.

## Validação antes de concluir qualquer tarefa

1. `pnpm exec tsc --noEmit` — sem erros de tipo.
2. `pnpm run build` — compila sem erros.
3. Conferir manualmente as três telas (Agenda, Clientes, Serviços) em largura mobile (~375px) e desktop.
