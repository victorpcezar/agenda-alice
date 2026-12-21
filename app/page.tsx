"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import BarraFiltros from "@/components/agenda/BarraFiltros";
import GrupoDia from "@/components/agenda/GrupoDia";
import ItemAgendamento from "@/components/agenda/ItemAgendamento";
import ConfirmacaoModal from "@/components/feedback/ConfirmacaoModal";
import { useAgenda } from "@/context/AgendaProvider";
import { dataRelativaCampo } from "@/lib/format";
import { filtrarAgendamentos } from "@/lib/filtrarAgendamentos";
import { Botao, Pagina, Titulo, Vazio } from "@/styles/primitives/ui";
import { agrupar } from "@/lib/listas";
import { sobreposicoes } from "@/lib/disponibilidade";
import { useBusca, usePagina } from "@/components/listas/hooks";
import { Contagem, Paginacao } from "@/components/listas/Controles";
import { padrao, type FiltrosAgenda } from "@/components/agenda/BarraFiltros";
import Link from "next/link";
import { AgendaCompacta } from "@/styles/components/agenda/BarraFiltros.styles";

interface AcaoConfirmada {
  titulo: string;
  descricao?: string;
  confirmarTexto: string;
  executar: () => void;
}

export default function AgendaPage() {
  const router = useRouter();
  const {
    hidratado,
    clientes,
    agendamentos,
    clientePorId,
    servicoPorId,
    atualizarStatus,
    cancelarAPartirDe,
    removerAgendamento,
    removerAPartirDe,
  } = useAgenda();
  const busca = useBusca();
  const [filtros, alterar] = useState<FiltrosAgenda>(padrao);
  const { status, periodo } = filtros;
  const proximosDias = periodo === "semana";
  const data = proximosDias ? dataRelativaCampo(0) : periodo;
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);

  useEffect(() => {
    const valor = new URLSearchParams(window.location.search).get("data");
    if (valor && /^\d{4}-\d{2}-\d{2}$/.test(valor)) {
      alterar({ ...padrao, periodo: valor });
    }
  }, []);

  const resultados = useMemo(
    () =>
      filtrarAgendamentos(agendamentos, clientes, {
        status,
        buscaCliente: busca.termo,
        data,
        proximosDias,
      }),
    [agendamentos, clientes, status, busca.termo, data, proximosDias],
  );
  const conflitos = useMemo(
    () => sobreposicoes(agendamentos, servicoPorId),
    [agendamentos, servicoPorId],
  );
  const chave = JSON.stringify([status, periodo, busca.termo]);
  const pagina = usePagina(resultados, chave);
  const grupos = agrupar(pagina.itens, (a) => a.dataHora.slice(0, 10));
  const totais = useMemo(
    () =>
      new Map(
        agrupar(resultados, (a) => a.dataHora.slice(0, 10)).map(
          ([dia, itens]) => [dia, itens.length],
        ),
      ),
    [resultados],
  );
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [chave]);
  function aplicar(v: FiltrosAgenda) {
    if (window.location.search) window.history.replaceState(null, "", "/");
    alterar(v);
  }
  return (
    <AgendaCompacta>
      <Pagina>
        <Titulo>Agenda</Titulo>
        <BarraFiltros busca={busca} valor={filtros} alterar={aplicar}>
          <Contagem
            pagina={pagina}
            base={agendamentos.length}
            nome="agendamentos"
          />
        </BarraFiltros>
        {hidratado &&
          grupos.map(([dia, itens]) => (
            <GrupoDia
              key={dia}
              chave={dia}
              total={totais.get(dia) ?? itens.length}
            >
              {itens.map((agendamento) => {
                const cliente = clientePorId.get(agendamento.clienteId);
                const servico = servicoPorId.get(agendamento.servicoId);
                return (
                  <ItemAgendamento
                    key={agendamento.id}
                    agendamento={agendamento}
                    cliente={cliente}
                    servico={servico}
                    conflito={conflitos.has(agendamento.id)}
                    onReabrir={(id) => atualizarStatus(id, "pendente")}
                    onConcluir={(id) => atualizarStatus(id, "concluido")}
                    onEditar={(id) =>
                      router.push(
                        `/novo-agendamento?editar=${encodeURIComponent(id)}`,
                      )
                    }
                    onCancelar={(id) =>
                      setConfirmacao({
                        titulo: "Cancelar agendamento?",
                        descricao: `O horário de ${cliente?.nome ?? "cliente"} será marcado como cancelado.`,
                        confirmarTexto: "Sim, cancelar",
                        executar: () => atualizarStatus(id, "cancelado"),
                      })
                    }
                    onCancelarSerie={(id) =>
                      setConfirmacao({
                        titulo: "Cancelar este e os próximos?",
                        descricao: `Os horários futuros da série de ${cliente?.nome ?? "cliente"} serão cancelados.`,
                        confirmarTexto: "Sim, cancelar",
                        executar: () => cancelarAPartirDe(id),
                      })
                    }
                    onExcluir={(id) => {
                      const alvo = agendamentos.find((a) => a.id === id);
                      const pertenceASerie = !!alvo?.serieId;
                      setConfirmacao({
                        titulo: pertenceASerie
                          ? "Excluir só este atendimento?"
                          : "Excluir agendamento?",
                        descricao: pertenceASerie
                          ? "Os próximos da série continuam agendados."
                          : "Esta ação não pode ser desfeita.",
                        confirmarTexto: pertenceASerie
                          ? "Sim, excluir este"
                          : "Sim, excluir",
                        executar: () => removerAgendamento(id),
                      });
                    }}
                    onExcluirSerie={(id) => {
                      const alvo = agendamentos.find((a) => a.id === id);
                      const total = alvo?.serieId
                        ? agendamentos.filter(
                            (a) =>
                              a.serieId === alvo.serieId &&
                              a.dataHora >= alvo.dataHora,
                          ).length
                        : 0;
                      setConfirmacao({
                        titulo: "Excluir esta e as próximas?",
                        descricao: `${total} ${total === 1 ? "atendimento será" : "atendimentos serão"} excluído${total === 1 ? "" : "s"} desta data em diante.`,
                        confirmarTexto: "Sim, excluir atendimentos",
                        executar: () => removerAPartirDe(id),
                      });
                    }}
                  />
                );
              })}
            </GrupoDia>
          ))}
        <Paginacao pagina={pagina} />
        {hidratado && !resultados.length && (
          <Vazio>
            <strong>
              {agendamentos.length
                ? "Nenhum agendamento com esses filtros."
                : "Sua agenda ainda está vazia."}
            </strong>
            {!agendamentos.length ? (
              <Link href="/novo-agendamento">Novo agendamento</Link>
            ) : periodo || status !== "todos" ? (
              <Botao onClick={() => aplicar({ status: "todos", periodo: "" })}>
                Ver todos os períodos e status
              </Botao>
            ) : (
              <Botao onClick={() => busca.alterar("")}>Limpar busca</Botao>
            )}
          </Vazio>
        )}
        {confirmacao && (
          <ConfirmacaoModal
            {...confirmacao}
            onConfirmar={() => {
              const executar = confirmacao.executar;
              setConfirmacao(null);
              executar();
            }}
            onVoltar={() => setConfirmacao(null)}
          />
        )}
      </Pagina>
    </AgendaCompacta>
  );
}
