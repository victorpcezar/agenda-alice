import { correspondeCadastro } from "@/lib/busca";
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
): Agendamento[] {
  const inicio = opcoes.proximosDias
    ? opcoes.data || formatarDataCampo(hoje)
    : opcoes.data;
  const fim = opcoes.proximosDias
    ? formatarDataCampo(
        new Date(
          Number(inicio.slice(0, 4)),
          Number(inicio.slice(5, 7)) - 1,
          Number(inicio.slice(8, 10)) + 6,
        ),
      )
    : "";
  const busca = opcoes.buscaCliente.trim();
  const ids = busca
    ? new Set(
        clientes.filter((c) => correspondeCadastro(c, busca)).map((c) => c.id),
      )
    : null;
  const filtrados = agendamentos.filter(
    (agendamento) =>
      (!inicio ||
        (opcoes.proximosDias
          ? agendamento.dataHora.slice(0, 10) >= inicio &&
            agendamento.dataHora.slice(0, 10) <= fim
          : agendamento.dataHora.startsWith(inicio))) &&
      (opcoes.status === "todos" || agendamento.status === opcoes.status) &&
      (!ids || ids.has(agendamento.clienteId)),
  );
  const historico =
    opcoes.status === "concluido" || opcoes.status === "cancelado";
  return filtrados.sort((a, b) =>
    historico
      ? b.dataHora.localeCompare(a.dataHora)
      : a.dataHora.localeCompare(b.dataHora),
  );
}
