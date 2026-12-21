export interface Servico {
  id: string;
  nome: string;
  preco: number;
  /** Opcional: serviços novos não pedem duração; serviços antigos salvos podem ter. */
  duracaoMinutos?: number;
}

export interface Cliente {
  id: string;
  nome: string;
  /** Opcional: clientes antigos salvos têm; novos podem ser cadastrados sem telefone. */
  telefone?: string;
}

export type Frequencia = "semanal" | "quinzenal" | "mensal";

export interface Agendamento {
  id: string;
  clienteId: string;
  servicoId: string;
  dataHora: string; // Ex: "2026-11-10T14:30"
  status: "pendente" | "concluido" | "cancelado";
  recorrente?: boolean; // Se é um horário fixo
  frequencia?: Frequencia; // Preenchido quando recorrente
  serieId?: string; // Liga as ocorrências da mesma série (permite cancelar "daqui em diante")
}

export type StatusAgendamento = Agendamento["status"];
export type NovoServico = Omit<Servico, "id">;
export type NovoCliente = Omit<Cliente, "id">;
export type NovoAgendamento = Omit<Agendamento, "id" | "status" | "serieId">;
/** Regra de recorrência (horário fixo) de um agendamento. */
export type RegraRecorrencia =
  | { recorrente: false }
  /** `ocorrencias` conta este atendimento e os seguintes. */
  | { recorrente: true; frequencia: Frequencia; ocorrencias: number };

/** Campos editáveis de um agendamento existente (o status não muda na edição). */
export interface DadosEdicaoAgendamento extends Pick<
  Agendamento,
  "clienteId" | "servicoId" | "dataHora"
> {
  /** Omita para manter a recorrência como está; informe para alterá-la. */
  recorrencia?: RegraRecorrencia;
}

export type Resultado =
  { ok: true; mensagem?: string } | { ok: false; erro: string };
