import {
  duracaoEfetivaMinutos,
  MS_POR_MINUTO,
  intervalosOcupados,
  sobrepoe,
  type Intervalo,
} from "@/lib/conflitos";
import { futurasDaSerie } from "@/lib/serie";
import { config } from "@/config/app";
import { gerarDatas, LIMITE_OCORRENCIAS } from "@/lib/recorrencia";
import type { Agendamento, Servico, Frequencia } from "@/lib/tipos";

// A edição do formulário substitui as pendências futuras da mesma série.
export function ocupacaoNaEdicao(
  agenda: Agendamento[],
  servicos: Servico[],
  id: string | null,
) {
  const alvo = agenda.find((a) => a.id === id);
  if (!alvo) return intervalosOcupados(agenda, servicos);
  const futuras = new Set(futurasDaSerie(alvo, agenda));
  return intervalosOcupados(
    agenda.filter((a) => !futuras.has(a)),
    servicos,
    alvo.id,
  );
}

// Varre a base inteira, inclusive horários fora da página e do filtro atual.
export function sobreposicoes(
  agenda: readonly Agendamento[],
  servicos: ReadonlyMap<string, Servico>,
) {
  const ids = new Set<string>();
  let anterior: { id: string; fim: number } | undefined;
  for (const a of agenda
    .filter((a) => a.status === "pendente")
    .sort((a, b) => a.dataHora.localeCompare(b.dataHora))) {
    const servico = servicos.get(a.servicoId);
    const inicio = new Date(a.dataHora).getTime();
    if (!servico || !Number.isFinite(inicio)) continue;
    const fim = inicio + duracaoEfetivaMinutos(servico) * MS_POR_MINUTO;
    if (anterior && inicio < anterior.fim) {
      ids.add(a.id);
      ids.add(anterior.id);
    }
    if (!anterior || fim > anterior.fim) anterior = { id: a.id, fim };
  }
  return ids;
}

// Apenas a prévia. O contexto continua decidindo quais datas salvar ou pular.
export function preverConflitos({
  dataHora,
  frequencia,
  ocorrencias,
  duracao,
  intervalos,
  editando,
}: {
  dataHora: string | null;
  frequencia?: Frequencia;
  ocorrencias: number;
  duracao: number;
  intervalos: readonly Intervalo[];
  editando: boolean;
}) {
  const datas = dataHora
    ? frequencia
      ? gerarDatas(
          dataHora,
          frequencia,
          Math.min(ocorrencias, LIMITE_OCORRENCIAS),
        )
      : [dataHora]
    : [];
  const conflitos = datas.filter((d) => {
    const inicio = new Date(d).getTime();
    return sobrepoe(inicio, inicio + duracao * MS_POR_MINUTO, intervalos);
  });
  const bloqueado =
    !config.permitirSobreposicao &&
    conflitos.length > 0 &&
    (conflitos.length === datas.length ||
      (editando && conflitos[0] === dataHora));

  return { conflitos, bloqueado };
}
