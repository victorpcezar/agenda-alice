"use client";

import { config } from "@/config/app";
import { mascararData } from "@/lib/format";
import { Botao, Campo, Input } from "@/styles/primitives/ui";
import { Ajuda, Busca } from "@/styles/components/agenda/BuscaAgenda.styles";

export interface BuscaAgendaProps {
  busca: string;
  /** Data digitada (DD/MM/AAAA, com máscara). */
  data: string;
  /** Data completa (10 caracteres), mas inexistente. */
  dataInvalida: boolean;
  filtrosAtivos: boolean;
  onBusca: (valor: string) => void;
  onData: (valor: string) => void;
  onLimpar: () => void;
}

const { rotulos } = config;

/** Busca por nome e filtro por data. Refinam a aba de status ativa; não a substituem. */
export default function BuscaAgenda({
  busca,
  data,
  dataInvalida,
  filtrosAtivos,
  onBusca,
  onData,
  onLimpar,
}: BuscaAgendaProps) {
  return (
    <Busca role="search" aria-label="Filtrar agendamentos">
      <Campo>
        Buscar
        <Input
          type="search"
          value={busca}
          onChange={(e) => onBusca(e.target.value)}
          placeholder={`${rotulos.cliente.singular} ou ${rotulos.servico.singular.toLowerCase()}`}
          autoComplete="off"
          enterKeyHint="search"
        />
      </Campo>
      <Campo>
        Data
        <Input
          value={data}
          onChange={(e) => onData(mascararData(e.target.value))}
          inputMode="numeric"
          placeholder="10/11/2026"
          maxLength={10}
          aria-invalid={dataInvalida}
        />
      </Campo>
      <Botao
        type="button"
        $variante="neutro"
        onClick={onLimpar}
        disabled={!filtrosAtivos}
      >
        Limpar
      </Botao>
      {dataInvalida && (
        <Ajuda role="alert">Use uma data válida, como 10/11/2026.</Ajuda>
      )}
    </Busca>
  );
}
