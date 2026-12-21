"use client";
import { useState, type ReactNode } from "react";
import { Modal } from "@/components/feedback/ConfirmacaoModal";
import { Barra, Busca } from "@/components/listas/Controles";
import Data from "@/components/listas/Data";
import { Campo, Botao, Mensagem, Titulo } from "@/styles/primitives/ui";
import { Opcoes } from "@/styles/components/listas";
import {
  Chips,
  Filtros,
  Resumo,
} from "@/styles/components/agenda/BarraFiltros.styles";
import { dataRelativaCampo, dataBRParaISO, formatarDataBR } from "@/lib/format";
import type { FiltroStatusAgenda } from "@/lib/filtrarAgendamentos";
import type { useBusca } from "@/components/listas/hooks";
import { notificar } from "@/lib/notificacoes";

const nomes = {
  pendente: "Pendentes",
  concluido: "Concluídos",
  cancelado: "Cancelados",
  todos: "Todos",
};
export type FiltrosAgenda = { status: FiltroStatusAgenda; periodo: string };
export const padrao: FiltrosAgenda = { status: "pendente", periodo: "semana" };
export default function BarraFiltros({
  busca,
  valor,
  alterar,
  children,
}: {
  busca: ReturnType<typeof useBusca>;
  valor: FiltrosAgenda;
  alterar: (v: FiltrosAgenda) => void;
  children: ReactNode;
}) {
  const { status, periodo } = valor;
  const [aberto, abrir] = useState(false);
  const [rascunho, editar] = useState(valor);
  const [texto, digitar] = useState("");
  const [erro, errou] = useState(false);
  const [anterior, lembrar] = useState("semana");
  const contar = Number(status !== "todos") + Number(!!periodo);
  const rotulo =
    periodo === "semana"
      ? "Próximos 7 dias"
      : formatarDataBR(periodo) || "Todos os períodos";
  function mostrar() {
    editar(valor);
    digitar(formatarDataBR(periodo));
    errou(false);
    abrir(true);
  }
  function limpar() {
    lembrar("semana");
    busca.alterar("");
    alterar(padrao);
    abrir(false);
  }
  function opcoes(v: FiltrosAgenda, mudar: typeof alterar) {
    return (Object.keys(nomes) as FiltroStatusAgenda[]).map((s) => (
      <button
        key={s}
        aria-pressed={s === v.status}
        onClick={() => mudar({ ...v, status: s })}
      >
        {nomes[s]}
      </button>
    ));
  }
  const removerPeriodo = () => {
    if (periodo) lembrar(periodo);
    alterar({ ...valor, periodo: "" });
  };
  const mudou =
    !!busca.texto || periodo !== padrao.periodo || status !== padrao.status;
  return (
    <Barra>
      <Filtros>
        <Titulo>Agenda</Titulo>
        <Busca busca={busca} rotulo="Nome ou telefone" />
        <Chips className="desktop">{opcoes(valor, alterar)}</Chips>
        <Chips className="desktop">
          <button onClick={mostrar}>{rotulo} ▾</button>
          {periodo && (
            <button aria-label="Remover período" onClick={removerPeriodo}>
              ×
            </button>
          )}
        </Chips>
        <Chips className="filtrar">
          <button onClick={mostrar}>Filtrar ({contar})</button>
        </Chips>
      </Filtros>
      <Resumo>
        <Chips className="mobile">
          {status !== "todos" && (
            <button aria-pressed="true" onClick={mostrar}>
              {nomes[status]}
            </button>
          )}
          <button onClick={periodo ? removerPeriodo : mostrar}>
            {rotulo}
            {periodo ? " ×" : " ▾"}
          </button>
        </Chips>
        {mudou && (
          <button
            className="mobile"
            aria-label="Limpar filtros e voltar aos pendentes dos próximos 7 dias"
            onClick={limpar}
          >
            Limpar
          </button>
        )}
        {children}
        {busca.texto && (
          <Chips aria-label="Buscar em">
            <button
              aria-pressed={!!periodo}
              onClick={() =>
                alterar({ ...valor, periodo: periodo || anterior })
              }
            >
              {periodo
                ? "Neste período"
                : formatarDataBR(anterior) || "Próximos 7 dias"}
            </button>
            <button aria-pressed={!periodo} onClick={removerPeriodo}>
              Todos os períodos
            </button>
          </Chips>
        )}
        {mudou && (
          <button className="desktop" onClick={limpar}>
            Limpar · voltar a pendentes dos próximos 7 dias
          </button>
        )}
      </Resumo>
      {aberto && (
        <Modal titulo="Filtrar agenda" fechar={() => abrir(false)}>
          <Opcoes>
            <strong>Status</strong>
            <Chips className="status">{opcoes(rascunho, editar)}</Chips>
            <strong>Período</strong>
            <Chips>
              {[
                ["Ontem", dataRelativaCampo(-1)],
                ["Hoje", dataRelativaCampo(0)],
                ["Amanhã", dataRelativaCampo(1)],
                ["Próximos 7 dias", "semana"],
                ["Todos os períodos", ""],
              ].map(([nome, dia]) => (
                <button
                  key={nome}
                  aria-pressed={rascunho.periodo === dia && (!texto || !!dia)}
                  onClick={() => {
                    editar({ ...rascunho, periodo: dia });
                    digitar(formatarDataBR(dia));
                    errou(false);
                  }}
                >
                  {nome}
                </button>
              ))}
            </Chips>
            <Campo as="div">
              Ou escolha um dia
              <Data
                texto={texto}
                erro={erro}
                alterar={(t) => {
                  digitar(t);
                  editar({ ...rascunho, periodo: dataBRParaISO(t) });
                  errou(false);
                }}
              />
            </Campo>
            {erro && (
              <Mensagem $tipo="erro" role="alert">
                Informe uma data válida.
              </Mensagem>
            )}
            <Botao
              onClick={() => {
                if (texto && !dataBRParaISO(texto)) {
                  errou(true);
                  notificar.erro("Informe uma data válida.");
                  return;
                }
                if (periodo) lembrar(periodo);
                alterar(rascunho);
                abrir(false);
              }}
            >
              Aplicar filtros
            </Botao>
            <button onClick={limpar}>
              Limpar e voltar a pendentes dos próximos 7 dias
            </button>
          </Opcoes>
        </Modal>
      )}
    </Barra>
  );
}
