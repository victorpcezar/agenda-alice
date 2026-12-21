import type { Agendamento } from "@/lib/tipos";

export interface GrupoDia {
  /** Dia no formato "AAAA-MM-DD". */
  chave: string;
  agendamentos: Agendamento[];
}

export interface RotuloDia {
  /** "Hoje", "Amanhã" ou "Ontem"; null para os demais dias. */
  referencia: string | null;
  /** Ex.: "seg., 10/11/2026". */
  data: string;
}

export type OrdemDias = "crescente" | "decrescente";

/** O ISO local ("2026-11-10T14:30") já carrega o dia nos 10 primeiros caracteres. */
export function chaveDia(iso: string): string {
  return iso.slice(0, 10);
}

/**
 * Agrupa por dia sem alterar o array recebido.
 * Dentro de cada dia os atendimentos ficam sempre em ordem de horário; `ordem` define a ordem dos dias.
 */
export function agruparPorDia(
  agendamentos: readonly Agendamento[],
  ordem: OrdemDias = "crescente",
): GrupoDia[] {
  const porDia = new Map<string, Agendamento[]>();
  const ordenados = [...agendamentos].sort((a, b) =>
    a.dataHora.localeCompare(b.dataHora),
  );

  for (const agendamento of ordenados) {
    const chave = chaveDia(agendamento.dataHora);
    const lista = porDia.get(chave);
    if (lista) lista.push(agendamento);
    else porDia.set(chave, [agendamento]);
  }

  const grupos = Array.from(porDia, ([chave, itens]): GrupoDia => ({
    chave,
    agendamentos: itens,
  }));
  return ordem === "crescente" ? grupos : grupos.reverse();
}

function paraData(chave: string): Date {
  const [ano, mes, dia] = chave.split("-").map(Number);
  return new Date(ano, mes - 1, dia);
}

export function rotuloDia(chave: string, hoje: Date = new Date()): RotuloDia {
  const dia = paraData(chave);
  if (Number.isNaN(dia.getTime())) return { referencia: null, data: chave };

  const inicioDeHoje = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    hoje.getDate(),
  );
  const diferenca = Math.round(
    (dia.getTime() - inicioDeHoje.getTime()) / 86_400_000,
  );

  const referencia =
    diferenca === 0
      ? "Hoje"
      : diferenca === 1
        ? "Amanhã"
        : diferenca === -1
          ? "Ontem"
          : null;
  const diasDaSemana = ["dom.", "seg.", "ter.", "qua.", "qui.", "sex.", "sáb."];
  const data = `${diasDaSemana[dia.getDay()]}, ${String(dia.getDate()).padStart(2, "0")}/${String(dia.getMonth() + 1).padStart(2, "0")}/${dia.getFullYear()}`;
  return { referencia, data };
}
