/**
 * Devolve uma cópia ordenada por nome (A → Z), ignorando acentos e maiúsculas/minúsculas.
 * Não altera o array recebido, então é seguro usar com o estado do React.
 */
export function ordenarPorNome<T extends { nome: string }>(
  itens: readonly T[],
): T[] {
  return [...itens].sort((a, b) =>
    a.nome.localeCompare(b.nome, "pt-BR", { sensitivity: "base" }),
  );
}
