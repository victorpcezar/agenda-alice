import { agruparPorDia, type GrupoDia } from "@/lib/agrupamento";
import { formatarDataCampo } from "@/lib/format";
import type { Agendamento, Cliente, StatusAgendamento } from "@/lib/tipos";

export type FiltroStatusAgenda = "todos" | StatusAgendamento;

export interface OpcoesFiltroAgenda {
  status: FiltroStatusAgenda;
  buscaCliente: string;
  data: string;
  proximosDias?: boolean;
}

/** Lista apresentada na agenda: filtra por dia, status e nome; sempre ordena os horários. */
export function filtrarAgendamentos(
  agendamentos: readonly Agendamento[],
  clientes: readonly Cliente[],
  opcoes: OpcoesFiltroAgenda,
  hoje: Date = new Date(),
): GrupoDia[] {
  const inicio = opcoes.proximosDias ? (opcoes.data || formatarDataCampo(hoje)) : opcoes.data;
  const fim = opcoes.proximosDias ? formatarDataCampo(new Date(
    Number(inicio.slice(0, 4)), Number(inicio.slice(5, 7)) - 1, Number(inicio.slice(8, 10)) + 6,
  )) : "";
  const nomes = new Map(clientes.map((cliente) => [cliente.id, cliente.nome.toLocaleLowerCase("pt-BR")]));
  const busca = opcoes.buscaCliente.trim().toLocaleLowerCase("pt-BR");
  const filtrados = agendamentos.filter((agendamento) =>
    (!inicio || (opcoes.proximosDias
      ? agendamento.dataHora.slice(0, 10) >= inicio && agendamento.dataHora.slice(0, 10) <= fim
      : agendamento.dataHora.startsWith(inicio))) &&
    (opcoes.status === "todos" || agendamento.status === opcoes.status) &&
    (!busca || (nomes.get(agendamento.clienteId) ?? "").includes(busca)),
  );
  return agruparPorDia(filtrados, "crescente");
}
