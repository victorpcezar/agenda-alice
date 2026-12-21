import { config } from "@/config/app";
import { indexarPorId } from "@/lib/indice";
import type { Agendamento, Servico } from "@/lib/tipos";
import { sobrepoe, type Intervalo } from "@/lib/intervalo";
export { sobrepoe } from "@/lib/intervalo";

export const MS_POR_MINUTO = 60_000;

/** Duração usada nos conflitos: a do serviço, se válida; senão `config.duracaoPadraoMinutos`. */
export function duracaoEfetivaMinutos(
  servico: Pick<Servico, "duracaoMinutos">,
): number {
  const duracao = servico.duracaoMinutos;
  return typeof duracao === "number" && Number.isFinite(duracao) && duracao > 0
    ? duracao
    : config.duracaoPadraoMinutos;
}

export type { Intervalo } from "@/lib/intervalo";

/**
 * Intervalos ocupados por agendamentos pendentes.
 * Na edição, passe o id do próprio agendamento em `ignorarId` para ele não conflitar consigo mesmo.
 */
export function intervalosOcupados(
  agendamentos: readonly Agendamento[],
  servicos: readonly Servico[],
  ignorarId?: string,
): Intervalo[] {
  const servicoPorId = indexarPorId(servicos);
  return agendamentos.flatMap((a): Intervalo[] => {
    if (a.id === ignorarId || a.status !== "pendente") return [];
    const servico = servicoPorId.get(a.servicoId);
    if (!servico) return [];
    const inicio = new Date(a.dataHora).getTime();
    return [
      { inicio, fim: inicio + duracaoEfetivaMinutos(servico) * MS_POR_MINUTO },
    ];
  });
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
    if (sobrepoe(inicio, inicio + duracaoMinutos * MS_POR_MINUTO, ocupados))
      resultado.add(horario);
  }
  return resultado;
}
