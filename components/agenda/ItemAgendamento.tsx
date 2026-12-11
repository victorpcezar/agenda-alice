"use client";

import { formatarHora, formatarMoeda } from "@/lib/format";
import { ROTULOS_FREQUENCIA } from "@/lib/recorrencia";
import { ANIMACAO_ITEM } from "@/styles/movimento";
import { Botao, Selo } from "@/styles/ui";
import type { Agendamento, Cliente, Servico } from "@/lib/tipos";
import {
  AcaoPrincipal, Acoes, Cartao, Dados, Detalhe, Fixo, GrupoDestrutivo, Hora, NomeCliente, Rodape, Sinais,
  Topo, Valor, VisualmenteOculto,
} from "./ItemAgendamento.styles";

export interface ItemAgendamentoProps {
  agendamento: Agendamento;
  cliente?: Cliente;
  servico?: Servico;
  /** Este card está carregado no formulário em modo de edição. */
  editando?: boolean;
  onConcluir: (id: string) => void;
  onEditar: (id: string) => void;
  onCancelar: (id: string) => void;
  onCancelarSerie: (id: string) => void;
  onExcluir: (id: string) => void;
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
  onConcluir,
  onEditar,
  onCancelar,
  onCancelarSerie,
  onExcluir,
}: ItemAgendamentoProps) {
  const { id, status, dataHora, recorrente, frequencia, serieId } = agendamento;

  const nomeCliente = cliente?.nome ?? "(removido)";
  const nomeServico = servico?.nome ?? "(removido)";
  const hora = formatarHora(dataHora);
  const pendente = status === "pendente";
  const cancelado = status === "cancelado";
  const contexto = `${nomeCliente}, ${hora}`;

  return (
    <Cartao $status={status} $editando={editando} {...ANIMACAO_ITEM}>
      <Topo>
        <Hora dateTime={dataHora} $apagado={cancelado}>{hora}</Hora>
        <Dados>
          <NomeCliente $apagado={cancelado}>{nomeCliente}</NomeCliente>
          <Detalhe>{servico ? `${nomeServico}, ${servico.duracaoMinutos} min` : nomeServico}</Detalhe>
        </Dados>
        {servico && <Valor $apagado={cancelado}>{formatarMoeda(servico.preco)}</Valor>}
      </Topo>

      <Rodape>
        <Sinais>
          <Selo status={status} />
          {recorrente && frequencia && (
            <Fixo>
              <IconeRepeticao />
              <VisualmenteOculto>Horário fixo: </VisualmenteOculto>
              {ROTULOS_FREQUENCIA[frequencia]}
            </Fixo>
          )}
        </Sinais>

        <Acoes>
          {pendente && (
            <AcaoPrincipal>
              <Botao $pequeno aria-label={`Concluir agendamento de ${contexto}`} onClick={() => onConcluir(id)}>
                Concluir
              </Botao>
              <Botao
                $variante="neutro"
                $pequeno
                disabled={editando}
                aria-label={`Editar agendamento de ${contexto}`}
                onClick={() => onEditar(id)}
              >
                {editando ? "Editando" : "Editar"}
              </Botao>
            </AcaoPrincipal>
          )}
          <GrupoDestrutivo $separado={pendente}>
            {pendente && (
              <Botao
                $variante="neutro"
                $pequeno
                aria-label={`Cancelar agendamento de ${contexto}`}
                onClick={() => onCancelar(id)}
              >
                Cancelar
              </Botao>
            )}
            {pendente && serieId && (
              <Botao
                $variante="neutro"
                $pequeno
                aria-label={`Cancelar daqui em diante a série de ${nomeCliente}`}
                onClick={() => onCancelarSerie(id)}
              >
                Cancelar daqui em diante
              </Botao>
            )}
            <Botao
              $variante="perigo"
              $pequeno
              aria-label={`Excluir agendamento de ${contexto}`}
              onClick={() => onExcluir(id)}
            >
              Excluir
            </Botao>
          </GrupoDestrutivo>
        </Acoes>
      </Rodape>
    </Cartao>
  );
}
