import {
  duracaoEfetivaMinutos,
  intervalosOcupados,
  MS_POR_MINUTO,
  sobrepoe,
  type Intervalo,
} from "@/lib/conflitos";
import { gerarDatas, LIMITE_OCORRENCIAS } from "@/lib/recorrencia";
import type { Agendamento, RegraRecorrencia, Servico } from "@/lib/tipos";

export type CamposEdicao = Pick<
  Agendamento,
  "clienteId" | "servicoId" | "dataHora"
>;

export interface EntradaPlanoEdicao {
  alvo: Agendamento;
  campos: CamposEdicao;
  /** Omita para manter a recorrência como está. */
  regra?: RegraRecorrencia;
  agendamentos: readonly Agendamento[];
  servicos: readonly Servico[];
  permitirSobreposicao: boolean;
  novoId: () => string;
}

export interface PlanoEdicao {
  /** O agendamento editado, já com os novos campos e a nova recorrência. */
  atualizado: Agendamento;
  /** Ocorrências novas geradas pela regra (não inclui `atualizado`). */
  novas: Agendamento[];
  /** Ocorrências futuras pendentes da série antiga, a serem substituídas. */
  idsRemovidos: string[];
  /** Datas da regra que não couberam por conflito de horário. */
  puladas: string[];
}

export type ResultadoPlanoEdicao =
  { ok: true; plano: PlanoEdicao } | { ok: false; erro: string };

/** Ocorrências pendentes da mesma série que vêm depois do agendamento `alvo`. */
export function futurasDaSerie(
  alvo: Agendamento,
  agendamentos: readonly Agendamento[],
): Agendamento[] {
  if (alvo.serieId === undefined) return [];
  return agendamentos.filter(
    (a) =>
      a.serieId === alvo.serieId &&
      a.status === "pendente" &&
      a.id !== alvo.id &&
      a.dataHora > alvo.dataHora,
  );
}

/** Quantos atendimentos pendentes restam na série a partir de `alvo` (ele incluso). 1 se não for série. */
export function contarOcorrenciasRestantes(
  alvo: Agendamento,
  agendamentos: readonly Agendamento[],
): number {
  return 1 + futurasDaSerie(alvo, agendamentos).length;
}

function semRecorrencia(a: Agendamento): Agendamento {
  return {
    id: a.id,
    clienteId: a.clienteId,
    servicoId: a.servicoId,
    dataHora: a.dataHora,
    status: a.status,
  };
}

/**
 * Calcula (sem alterar nada) o que muda ao editar um agendamento, inclusive a recorrência:
 * - sem `regra`: só os campos do próprio agendamento;
 * - `regra` recorrente: as ocorrências futuras pendentes da série antiga saem e a série é recriada a partir
 *   deste horário (uma série nova se ele era avulso), então nada fica duplicado;
 * - `regra` não recorrente: este agendamento vira avulso e as futuras pendentes da série saem.
 * Histórico (concluídos, cancelados e ocorrências passadas) nunca é tocado.
 */
export function planejarEdicao(
  entrada: EntradaPlanoEdicao,
): ResultadoPlanoEdicao {
  const {
    alvo,
    campos,
    regra,
    agendamentos,
    servicos,
    permitirSobreposicao,
    novoId,
  } = entrada;

  const servico = servicos.find((s) => s.id === campos.servicoId);
  if (!servico) return { ok: false, erro: "Serviço não encontrado." };

  const futuras = regra ? futurasDaSerie(alvo, agendamentos) : [];
  const idsRemovidos = futuras.map((a) => a.id);
  const ignorados = new Set<string>([alvo.id, ...idsRemovidos]);
  const ocupados = intervalosOcupados(
    agendamentos.filter((a) => !ignorados.has(a.id)),
    servicos,
  );

  const duracaoMs = duracaoEfetivaMinutos(servico) * MS_POR_MINUTO;
  const inicio = new Date(campos.dataHora).getTime();
  const fim = inicio + duracaoMs;
  if (!permitirSobreposicao && sobrepoe(inicio, fim, ocupados)) {
    return {
      ok: false,
      erro: "Já existe um agendamento pendente que ocupa esse horário.",
    };
  }

  let atualizado: Agendamento = { ...alvo, ...campos };
  const novas: Agendamento[] = [];
  const puladas: string[] = [];

  if (regra?.recorrente === true) {
    const serieId = alvo.serieId ?? novoId();
    atualizado = {
      ...atualizado,
      recorrente: true,
      frequencia: regra.frequencia,
      serieId,
    };

    const quantidade = Math.min(
      Math.max(Math.trunc(regra.ocorrencias), 1),
      LIMITE_OCORRENCIAS,
    );
    const ocupadosNovas: Intervalo[] = [...ocupados, { inicio, fim }];
    // A primeira data é o próprio agendamento editado.
    for (const dataHora of gerarDatas(
      campos.dataHora,
      regra.frequencia,
      quantidade,
    ).slice(1)) {
      const i = new Date(dataHora).getTime();
      if (!permitirSobreposicao && sobrepoe(i, i + duracaoMs, ocupadosNovas)) {
        puladas.push(dataHora);
        continue;
      }
      novas.push({
        id: novoId(),
        clienteId: campos.clienteId,
        servicoId: campos.servicoId,
        dataHora,
        status: "pendente",
        recorrente: true,
        frequencia: regra.frequencia,
        serieId,
      });
    }
  } else if (regra?.recorrente === false) {
    atualizado = semRecorrencia(atualizado);
  }

  return { ok: true, plano: { atualizado, novas, idsRemovidos, puladas } };
}
