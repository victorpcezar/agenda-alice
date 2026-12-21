import { toast } from "sonner";
import { formatarDataCurta, formatarDataHora } from "@/lib/format";

/**
 * Único ponto de contato com a biblioteca de toasts (sonner).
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
  exportado() {
    toast.success("Backup exportado. Guarde o arquivo em um local seguro.");
  },
  apagado() {
    toast.success("Dados apagados deste aparelho.");
  },
  erro(mensagem: string): void {
    toast.error(mensagem);
  },

  clienteSalvo(): void {
    toast.success("Cliente salva");
  },

  servicoSalvo(): void {
    toast.success("Serviço salvo");
  },

  clienteRemovido(): void {
    toast.success("Remoção de cliente concluída");
  },

  servicoRemovido(): void {
    toast.success("Serviço removido");
  },

  agendamentoCancelado(): void {
    toast.success("Agendamento cancelado");
  },

  serieCancelada(): void {
    toast.success("Agendamentos da série cancelados");
  },

  dadosImportados(): void {
    toast.success("Dados importados");
  },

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

  serieAtualizada(total: number, datasPuladas: readonly string[]): void {
    toast.success("Horário fixo atualizado", {
      description:
        `${total} ${total === 1 ? "atendimento" : "atendimentos"} na série.` +
        (datasPuladas.length === 0
          ? ""
          : ` Datas puladas por conflito de horário: ${datasPuladas.map(formatarDataCurta).join(", ")}.`),
      duration: datasPuladas.length === 0 ? undefined : 8000,
    });
  },

  recorrenciaRemovida(removidos: number): void {
    toast.success("Horário fixo removido", {
      description:
        removidos === 0
          ? "Este agendamento não se repete mais."
          : removidos === 1
            ? "1 agendamento futuro da série foi excluído."
            : `${removidos} agendamentos futuros da série foram excluídos.`,
    });
  },

  agendamentoReaberto() {
    toast.success("Agendamento reaberto");
  },

  agendamentoConcluido(
    detalhes: DetalhesAgendamento,
    desfazer: () => void,
  ): void {
    toast.success("Agendamento concluído", {
      description: resumo(detalhes),
      duration: 6500,
      action: { label: "Desfazer", onClick: desfazer },
    });
  },

  agendamentoEditado(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento atualizado", { description: resumo(detalhes) });
  },

  agendamentoExcluido(detalhes: DetalhesAgendamento): void {
    toast.success("Agendamento excluído", { description: resumo(detalhes) });
  },

  agendamentosExcluidos(total: number): void {
    toast.success(
      total === 1
        ? "1 agendamento excluído"
        : `${total} agendamentos excluídos`,
    );
  },

  canceladosExcluidos(total: number): void {
    toast.success(
      total === 1
        ? "1 agendamento cancelado excluído"
        : `${total} agendamentos cancelados excluídos`,
    );
  },
};
