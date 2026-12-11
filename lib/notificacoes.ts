import { toast } from "sonner";
import { formatarDataCurta, formatarDataHora } from "@/lib/format";

/**
 * Único ponto de contato com a biblioteca de toasts (sonner).
 * Os textos ficam aqui e as chamadas partem do AgendaProvider, nunca das páginas.
 * Chame sempre a partir de handlers de evento (não dentro de efeitos nem de updaters de setState).
 */
export interface DetalhesAgendamento {
  cliente: string;
  servico: string;
  dataHora: string;
}

const resumo = ({ cliente, servico, dataHora }: DetalhesAgendamento): string =>
  `${cliente} - ${servico} (${formatarDataHora(dataHora)})`;

export const notificar = {
  agendamentoCriado(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento criado", { description: resumo(detalhes) });
  },

  serieCriada(total: number, datasPuladas: readonly string[]): void {
    toast.success(`${total} agendamentos criados`, {
      description:
        datasPuladas.length === 0
          ? undefined
          : `Datas puladas por conflito de horário: ${datasPuladas.map(formatarDataCurta).join(", ")}.`,
      duration: datasPuladas.length === 0 ? undefined : 8000,
    });
  },

  agendamentoConcluido(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento concluído", { description: resumo(detalhes) });
  },

  agendamentoEditado(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento atualizado", { description: resumo(detalhes) });
  },

  agendamentoExcluido(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento excluído", { description: resumo(detalhes) });
  },

  canceladosExcluidos(total: number): void {
    toast.success(total === 1 ? "1 agendamento cancelado excluído" : `${total} agendamentos cancelados excluídos`);
  },
};
