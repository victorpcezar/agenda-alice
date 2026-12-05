"use client";

import { AnimatePresence } from "framer-motion";
import { useId, type ReactNode } from "react";
import { rotuloDia } from "@/lib/agrupamento";
import { ANIMACAO_BLOCO } from "@/styles/movimento";
import { CabecalhoDia, Contagem, DataDia, ListaDia, Referencia, Secao, TituloDia } from "./GrupoDia.styles";

export interface GrupoDiaProps {
  /** Dia no formato "AAAA-MM-DD". */
  chave: string;
  total: number;
  /** Itens (ItemAgendamento) com `key` própria. */
  children: ReactNode;
}

/** Cabeçalho do dia (com contagem) e a lista de atendimentos daquele dia. */
export default function GrupoDia({ chave, total, children }: GrupoDiaProps) {
  const idTitulo = useId();
  const { referencia, data } = rotuloDia(chave);

  return (
    <Secao aria-labelledby={idTitulo} {...ANIMACAO_BLOCO}>
      <CabecalhoDia>
        <TituloDia id={idTitulo}>
          {referencia && <Referencia>{referencia}</Referencia>}
          <DataDia>{data}</DataDia>
        </TituloDia>
        <Contagem>{total === 1 ? "1 atendimento" : `${total} atendimentos`}</Contagem>
      </CabecalhoDia>
      <ListaDia>
        <AnimatePresence initial={false}>{children}</AnimatePresence>
      </ListaDia>
    </Secao>
  );
}
