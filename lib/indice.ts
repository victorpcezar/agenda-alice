/** Cria um índice de leitura por ID sem modificar a lista original. */
export function indexarPorId<T extends { id: string }>(
  itens: readonly T[],
): ReadonlyMap<string, T> {
  return new Map(itens.map((item) => [item.id, item]));
}
