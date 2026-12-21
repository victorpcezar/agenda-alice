import type { Agendamento, Cliente, Servico } from "@/lib/tipos";

const STATUS_VALIDOS: readonly string[] = [
  "pendente",
  "concluido",
  "cancelado",
];
const FREQUENCIAS_VALIDAS: readonly string[] = [
  "semanal",
  "quinzenal",
  "mensal",
];

function ehObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export function ehServico(v: unknown): v is Servico {
  return (
    ehObjeto(v) &&
    typeof v.id === "string" &&
    typeof v.nome === "string" &&
    typeof v.preco === "number" &&
    (v.duracaoMinutos === undefined || typeof v.duracaoMinutos === "number")
  );
}

export function ehCliente(v: unknown): v is Cliente {
  return (
    ehObjeto(v) &&
    typeof v.id === "string" &&
    typeof v.nome === "string" &&
    (v.telefone === undefined || typeof v.telefone === "string")
  );
}

export function ehAgendamento(v: unknown): v is Agendamento {
  return (
    ehObjeto(v) &&
    typeof v.id === "string" &&
    typeof v.clienteId === "string" &&
    typeof v.servicoId === "string" &&
    typeof v.dataHora === "string" &&
    typeof v.status === "string" &&
    STATUS_VALIDOS.includes(v.status) &&
    (v.recorrente === undefined || typeof v.recorrente === "boolean") &&
    (v.frequencia === undefined ||
      (typeof v.frequencia === "string" &&
        FREQUENCIAS_VALIDAS.includes(v.frequencia))) &&
    (v.serieId === undefined || typeof v.serieId === "string")
  );
}

function listaDe<T>(guarda: (v: unknown) => v is T) {
  return (v: unknown): v is T[] => Array.isArray(v) && v.every(guarda);
}

// Definidos no escopo do módulo para manter a identidade estável entre renders.
export const ehListaServicos = listaDe(ehServico);
export const ehListaClientes = listaDe(ehCliente);
export const ehListaAgendamentos = listaDe(ehAgendamento);
