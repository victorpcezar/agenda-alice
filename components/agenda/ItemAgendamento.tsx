"use client";

import { formatarDuracao, formatarHora, formatarMoeda } from "@/lib/format";
import { ROTULOS_FREQUENCIA } from "@/lib/recorrencia";
import { ANIMACAO_ITEM } from "@/styles/movimento";
import { Botao, Selo } from "@/styles/ui";
import type { MouseEvent } from "react";
import type { Agendamento, Cliente, Servico } from "@/lib/tipos";
import {
  AcaoMenu, AcaoPrincipal, Acoes, Cartao, ConteudoMenu, Dados, Detalhe, Fixo, Hora, MenuOpcoes,
  NomeCliente, ResumoMenu, Rodape, Sinais, Topo, Valor, VisualmenteOculto,
} from "./ItemAgendamento.styles";

export interface ItemAgendamentoProps {
  agendamento: Agendamento;
  cliente?: Cliente;
  servico?: Servico;
  /** Este card está carregado no formulário em modo de edição. */
  editando?: boolean;
  exibirStatus?: boolean;
  onConcluir: (id: string) => void;
  onEditar: (id: string) => void;
  onCancelar: (id: string) => void;
  onCancelarSerie: (id: string) => void;
  onExcluir: (id: string) => void;
  onExcluirSerie: (id: string) => void;
}

function IconeRepeticao() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M3 7V6a3 3 0 0 1 3-3h6.5M10.5 1l2 2-2 2M13 9v1a3 3 0 0 1-3 3H3.5M5.5 15l-2-2 2-2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Item da lista de agendamentos: só apresentação. Quem decide o que fazer é a página (via callbacks). */
export default function ItemAgendamento({
  agendamento,
  cliente,
  servico,
  editando = false,
  exibirStatus = true,
  onConcluir,
  onEditar,
  onCancelar,
  onCancelarSerie,
  onExcluir,
  onExcluirSerie,
}: ItemAgendamentoProps) {
  const { id, status, dataHora, recorrente, frequencia, serieId } = agendamento;

  const nomeCliente = cliente?.nome ?? "(removido)";
  const nomeServico = servico?.nome ?? "(removido)";
  const hora = formatarHora(dataHora);
  const pendente = status === "pendente";
  const cancelado = status === "cancelado";
  const contexto = `${nomeCliente}, ${hora}`;
  const executarOpcao = (event: MouseEvent<HTMLButtonElement>, acao: () => void) => {
    event.currentTarget.closest("details")?.removeAttribute("open");
    acao();
  };

  return (
    <Cartao $status={status} $editando={editando} {...ANIMACAO_ITEM}>
      <Topo>
        <Hora dateTime={dataHora} $apagado={cancelado}>{hora}</Hora>
        <Dados>
          <NomeCliente $apagado={cancelado}>{nomeCliente}</NomeCliente>
          <Detalhe>{[nomeServico, formatarDuracao(servico?.duracaoMinutos)].filter(Boolean).join(", ")}</Detalhe>
        </Dados>
        {servico && <Valor $apagado={cancelado}>{formatarMoeda(servico.preco)}</Valor>}
      </Topo>

      <Rodape>
        <Sinais>
          {exibirStatus && <Selo status={status} />}
          {recorrente && frequencia && (
            <Fixo>
              <IconeRepeticao />
              <VisualmenteOculto>Horário fixo: </VisualmenteOculto>
              {ROTULOS_FREQUENCIA[frequencia]}
            </Fixo>
          )}
        </Sinais>

        <Acoes>
          {pendente && <AcaoPrincipal>
            <Botao aria-label={`Concluir agendamento de ${contexto}`} onClick={() => onConcluir(id)}>Concluir</Botao>
          </AcaoPrincipal>}
          <MenuOpcoes>
            <ResumoMenu aria-label={`Mais opções para ${contexto}`}>Mais opções</ResumoMenu>
            <ConteudoMenu>
              {pendente && <>
                <AcaoMenu type="button" disabled={editando} onClick={event => executarOpcao(event, () => onEditar(id))}>
                  {editando ? "Editando" : "Editar"}
                </AcaoMenu>
                <AcaoMenu type="button" onClick={event => executarOpcao(event, () => onCancelar(id))}>Cancelar</AcaoMenu>
                {serieId && <AcaoMenu type="button" onClick={event => executarOpcao(event, () => onCancelarSerie(id))}>Cancelar daqui em diante</AcaoMenu>}
              </>}
              <AcaoMenu type="button" $perigo onClick={event => executarOpcao(event, () => onExcluir(id))}>Excluir</AcaoMenu>
              {serieId && <AcaoMenu type="button" $perigo onClick={event => executarOpcao(event, () => onExcluirSerie(id))}>Excluir esta e as próximas</AcaoMenu>}
            </ConteudoMenu>
          </MenuOpcoes>
        </Acoes>
      </Rodape>
    </Cartao>
  );
}
