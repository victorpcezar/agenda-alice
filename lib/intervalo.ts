/** Intervalo de tempo em milissegundos, com fim exclusivo. */
export interface Intervalo {
  inicio: number;
  fim: number;
}

/** Verdadeiro se [inicio, fim) invade algum intervalo ocupado. Encostar na borda é permitido. */
export function sobrepoe(
  inicio: number,
  fim: number,
  ocupados: readonly Intervalo[],
): boolean {
  return ocupados.some(
    (ocupado) => inicio < ocupado.fim && ocupado.inicio < fim,
  );
}
