import type { Servico } from "@/lib/tipos";

interface Rotulo {
  singular: string;
  plural: string;
  /** Texto de exemplo exibido nos campos de cadastro. */
  exemplo: string;
}

interface ConfigApp {
  nomeNegocio: string;
  descricao: string;
  /** Prefixo das chaves do localStorage. Mude ao reutilizar o projeto para não misturar dados. */
  prefixoStorage: string;
  /** false = um único profissional: dois agendamentos pendentes não podem ocupar o mesmo horário. */
  permitirSobreposicao: boolean;
  /**
   * Tempo (min) usado para serviços legados sem duração cadastrada.
   */
  duracaoPadraoMinutos: number;
  /** Atalhos de horário ("HH:MM") exibidos abaixo do campo Hora do formulário de agendamento. */
  horariosRapidos: string[];
  rotulos: {
    agenda: string;
    cliente: Rotulo;
    servico: Rotulo;
  };
  /** Serviços criados na primeira abertura do app (antes de existir algo salvo). */
  servicosIniciais: Servico[];
}

/**
 * Ponto único de adaptação do app.
 *
 * Exemplo para manicure:
 *   nomeNegocio: "Studio da Ana"
 *   servico.exemplo: "Esmaltação em gel"
 *   servicosIniciais: [{ id: "srv-1", nome: "Mão", preco: 35 }, ...]
 *
 * Exemplo para clínica: cliente -> { singular: "Paciente", plural: "Pacientes", ... }
 */
export const config: ConfigApp = {
  nomeNegocio: "NailsJacone",
  descricao: "Agendamentos, clientes e serviços.",
  prefixoStorage: "agenda",
  permitirSobreposicao: false,
  duracaoPadraoMinutos: 60,
  horariosRapidos: Array.from(
    { length: 23 },
    (_, i) =>
      String(8 + Math.floor(i / 2)).padStart(2, "0") + (i % 2 ? ":30" : ":00"),
  ),
  rotulos: {
    agenda: "Agenda",
    cliente: {
      singular: "Cliente",
      plural: "Clientes",
      exemplo: "Maria Eduarda Gonçalves de Oliveira",
    },
    servico: {
      singular: "Serviço",
      plural: "Serviços",
      exemplo: "Atendimento completo",
    },
  },
  servicosIniciais: [
    {
      id: "srv-exemplo-1",
      nome: "Manicure clássica com esmaltação",
      preco: 75,
      duracaoMinutos: 60,
    },
    {
      id: "srv-exemplo-2",
      nome: "Alongamento em gel e acabamento",
      preco: 220,
      duracaoMinutos: 150,
    },
  ],
};
