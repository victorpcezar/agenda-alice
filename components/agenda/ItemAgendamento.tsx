"use client";
import {
  formatarHora,
  formatarMoeda,
  horaFinalEstimada,
  formatarDataBR,
} from "@/lib/format";
import { duracaoEfetivaMinutos } from "@/lib/conflitos";
import { Etiqueta, Selo } from "@/styles/primitives/ui";
import { Preco, Detalhe } from "@/styles/components/listas";
import { Atendimento } from "@/styles/components/agenda/ItemAgendamento.styles";
import { Menu } from "@/components/listas/Controles";
import type { Agendamento, Cliente, Servico } from "@/lib/tipos";

export interface ItemAgendamentoProps {
  agendamento: Agendamento;
  cliente?: Cliente;
  servico?: Servico;
  conflito: boolean;
  onReabrir: (id: string) => void;
  onConcluir: (id: string) => void;
  onEditar: (id: string) => void;
  onCancelar: (id: string) => void;
  onCancelarSerie: (id: string) => void;
  onExcluir: (id: string) => void;
  onExcluirSerie: (id: string) => void;
}

export default function ItemAgendamento({
  agendamento,
  cliente,
  servico,
  conflito,
  onReabrir,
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
  const fim = horaFinalEstimada(dataHora, duracaoEfetivaMinutos(servico ?? {}));
  const valor = servico ? formatarMoeda(servico.preco) : "—";
  return (
    <Atendimento
      data-pendente={pendente}
      data-cancelado={cancelado}
      className={valor.length > 12 ? "grande" : undefined}
    >
      <time dateTime={dataHora}>
        {hora}
        <span>–{fim}</span>
      </time>
      <Detalhe>
        <strong title={nomeCliente}>{nomeCliente}</strong>
        <small title={nomeServico}>{nomeServico}</small>
      </Detalhe>
      <div className="sinais">
        {conflito && (
          <span
            className="conflito"
            aria-label="Conflito de horário"
            title="Conflito de horário"
          >
            ⚠<span> Conflito</span>
          </span>
        )}
        {recorrente && <Etiqueta>↻ {frequencia ?? "Fixo"}</Etiqueta>}
        <Selo status={status} />
      </div>
      <Preco className="valor">{valor}</Preco>
      <div className="acoes">
        {pendente && (
          <button
            className="concluir"
            aria-label={"Concluir agendamento de " + contexto}
            title="Concluir"
            onClick={() => onConcluir(id)}
          >
            <svg
              width="19"
              height="19"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              aria-hidden
            >
              <path d="m4 12 5 5L20 6" />
            </svg>
            <span>Concluir</span>
          </button>
        )}
        <Menu
          titulo={contexto}
          detalhe={[
            formatarDataBR(dataHora),
            nomeServico,
            valor,
            cliente?.telefone,
            conflito ? "Horário sobreposto a outra pendência" : "",
          ]
            .filter(Boolean)
            .join(" · ")}
          acoes={[
            ...(pendente
              ? [
                  { texto: "Editar", acao: () => onEditar(id) },
                  { texto: "Cancelar agendamento", acao: () => onCancelar(id) },
                ]
              : [{ texto: "Reabrir", acao: () => onReabrir(id) }]),
            ...(pendente && serieId
              ? [
                  {
                    texto: "Cancelar daqui em diante",
                    acao: () => onCancelarSerie(id),
                  },
                ]
              : []),
            { texto: "Excluir", acao: () => onExcluir(id), perigo: true },
            ...(serieId
              ? [
                  {
                    texto: "Excluir esta e as próximas",
                    acao: () => onExcluirSerie(id),
                    perigo: true,
                  },
                ]
              : []),
          ]}
        />
      </div>
    </Atendimento>
  );
}
