# Código e Estilos
- Use TypeScript estrito; nunca use `any`.
- Prefira `interface` para props, entidades e contratos de dados, e `type` para unions, interseções e aliases.
- Use `styled-components` seguindo os tokens e padrões definidos em `DESIGN_SPEC.md`.
- Evite alterar componentes base ou utilitários compartilhados sem necessidade explícita para a tarefa atual.
- Ao concluir alterações de código, rode `pnpm exec tsc --noEmit` e `pnpm run build` para validar tipos e build.