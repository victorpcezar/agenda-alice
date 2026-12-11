import type { Agendamento, Servico } from "@/lib/tipos";

export const MS_POR_MINUTO = 60_000;

export interface Intervalo {
  inicio: number;
  fim: number;
}

/**
 * Intervalos ocupados por agendamentos pendentes.
 * Na edição, passe o id do próprio agendamento em `ignorarId` para ele não conflitar consigo mesmo.
 */
export function intervalosOcupados(
  agendamentos: readonly Agendamento[],
  servicos: readonly Servico[],
  ignorarId?: string,
): Intervalo[] {
  return agendamentos.flatMap((a): Intervalo[] => {
    if (a.id === ignorarId || a.status !== "pendente") return [];
    const servico = servicos.find((s) => s.id === a.servicoId);
    if (!servico) return [];
    const inicio = new Date(a.dataHora).getTime();
    return [{ inicio, fim: inicio + servico.duracaoMinutos * MS_POR_MINUTO }];
  });
}

/** Verdadeiro se [inicio, fim) invade algum intervalo ocupado (encostar na borda não conta). */
export function sobrepoe(inicio: number, fim: number, ocupados: readonly Intervalo[]): boolean {
  return ocupados.some((o) => inicio < o.fim && o.inicio < fim);
}

/**
 * Dos `horarios` ("HH:MM") de uma data ("AAAA-MM-DD"), quais invadiriam um intervalo já ocupado.
 * Só leitura: a decisão de aceitar ou recusar continua no AgendaProvider.
 */
export function horariosOcupados(
  dataCampo: string,
  horarios: readonly string[],
  duracaoMinutos: number,
  ocupados: readonly Intervalo[],
): ReadonlySet<string> {
  const resultado = new Set<string>();
  if (!dataCampo) return resultado;
  for (const horario of horarios) {
    const inicio = new Date(`${dataCampo}T${horario}`).getTime();
    if (Number.isNaN(inicio)) continue;
    if (sobrepoe(inicio, inicio + duracaoMinutos * MS_POR_MINUTO, ocupados)) resultado.add(horario);
  }
  return resultado;
}
