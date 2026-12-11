# Arquitetura e Design (agenda / NailsJacone)
- Consulte `CLAUDE.md` e `DESIGN_SPEC.md` antes de mexer em UI ou estilos.
- Regra visual: não altere rotas, lógica de estado, estrutura de formulários nem regras de negócio ao ajustar o visual. Se houver conflito com o spec, o spec vence; se houver ambiguidade, pergunte antes de decidir.
- Preserve `AgendaProvider` e a persistência em `localStorage`, bem como as rotas existentes.
- Mantenha o código compatível com exportação estática (`output: 'export'`) e com Capacitor Android (`pnpm run build:android`).
- Não coloque lógica de agente Node/API dentro de `app/`, `components/` ou `context/`.
