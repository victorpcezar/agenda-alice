/** Minúsculas e sem acentos, para a busca ignorar "Á" x "a". */
export function normalizarTexto(texto: string): string {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/** Verdadeiro se o termo (vazio = tudo) aparece em qualquer um dos campos. */
export function correspondeBusca(termo: string, ...campos: readonly string[]): boolean {
  const procurado = normalizarTexto(termo);
  if (procurado === "") return true;
  return campos.some((campo) => normalizarTexto(campo).includes(procurado));
}
