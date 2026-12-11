import type { Agendamento, Cliente, Servico } from "@/lib/tipos";

const STATUS_VALIDOS: readonly string[] = ["pendente", "concluido", "cancelado"];
const FREQUENCIAS_VALIDAS: readonly string[] = ["semanal", "quinzenal", "mensal"];

function ehObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null;
}

export function ehServico(v: unknown): v is Servico {
  return (
    ehObjeto(v) &&
    typeof v.id === "string" &&
    typeof v.nome === "string" &&
    typeof v.preco === "number" &&
    typeof v.duracaoMinutos === "number"
  );
}

export function ehCliente(v: unknown): v is Cliente {
  return (
    ehObjeto(v) &&
    typeof v.id === "string" &&
    typeof v.nome === "string" &&
    typeof v.telefone === "string"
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
      (typeof v.frequencia === "string" && FREQUENCIAS_VALIDAS.includes(v.frequencia))) &&
    (v.serieId === undefined || typeof v.serieId === "string")
  );
}

function listaDe<T>(guarda: (v: unknown) => v is T) {
  return (v: unknown): v is T[] => Array.isArray(v) && v.every(guarda);
}

/**
 * Filtra os itens válidos de uma lista persistida.
 * Garante resiliência: se um item estiver corrompido, os demais são preservados.
 */
export function sanitizarLista<T>(v: unknown, guarda: (item: unknown) => item is T): T[] | null {
  if (!Array.isArray(v)) return null;
  return v.filter(guarda);
}

// Definidos no escopo do módulo para manter a identidade estável entre renders.
export const ehListaServicos = listaDe(ehServico);
export const ehListaClientes = listaDe(ehCliente);
export const ehListaAgendamentos = listaDe(ehAgendamento);

export const sanitizarServicos = (v: unknown): Servico[] | null => sanitizarLista(v, ehServico);
export const sanitizarClientes = (v: unknown): Cliente[] | null => sanitizarLista(v, ehCliente);
export const sanitizarAgendamentos = (v: unknown): Agendamento[] | null => sanitizarLista(v, ehAgendamento);

