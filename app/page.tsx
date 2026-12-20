"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import BarraFiltros from "@/components/agenda/BarraFiltros";
import GrupoDia from "@/components/agenda/GrupoDia";
import ItemAgendamento from "@/components/agenda/ItemAgendamento";
import ConfirmacaoModal from "@/components/ConfirmacaoModal";
import { useAgenda } from "@/context/AgendaProvider";
import { dataRelativaCampo } from "@/lib/format";
import { filtrarAgendamentos, type FiltroStatusAgenda } from "@/lib/filtrarAgendamentos";
import { Descricao, Pagina, Titulo, Vazio } from "@/styles/ui";
import { BotaoLink, CabecalhoAgenda } from "@/styles/agenda";

interface AcaoConfirmada { titulo: string; descricao?: string; confirmarTexto: string; executar: () => void }

export default function AgendaPage() {
  const router = useRouter();
  const { hidratado, clientes, servicos, agendamentos, atualizarStatus, cancelarAPartirDe, removerAgendamento, removerAPartirDe } = useAgenda();
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState<FiltroStatusAgenda>("pendente");
  const [data, setData] = useState(dataRelativaCampo(0));
  const [proximosDias, setProximosDias] = useState(true);
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);

  useEffect(() => {
    const valor = new URLSearchParams(window.location.search).get("data");
    if (valor && /^\d{4}-\d{2}-\d{2}$/.test(valor)) { setData(valor); setProximosDias(false); }
  }, []);

  const grupos = useMemo(
    () => filtrarAgendamentos(agendamentos, clientes, { status, buscaCliente: busca, data, proximosDias }),
    [agendamentos, clientes, status, busca, data, proximosDias],
  );
  const filtrosAtivos = busca.trim() !== "" || status !== "pendente" || data !== dataRelativaCampo(0) || !proximosDias;

  const limparFiltros = () => {
    setBusca("");
    setStatus("pendente");
    setData(dataRelativaCampo(0));
    setProximosDias(true);
  };

  return <Pagina>
    <CabecalhoAgenda>
      <div><Titulo>Agendamentos</Titulo><Descricao>Veja os atendimentos do dia e atualize o status.</Descricao></div>
      <BotaoLink href="/novo-agendamento">Novo agendamento</BotaoLink>
    </CabecalhoAgenda>
    <BarraFiltros busca={busca} status={status} data={data} proximosDias={proximosDias} ativos={filtrosAtivos} onBusca={setBusca} onStatus={setStatus} onData={setData} onProximosDias={setProximosDias} onLimpar={limparFiltros} />
    {hidratado && grupos.map(grupo => <GrupoDia key={grupo.chave} chave={grupo.chave} total={grupo.agendamentos.length}>
      {grupo.agendamentos.map(agendamento => {
        const cliente = clientes.find(c => c.id === agendamento.clienteId);
        const servico = servicos.find(s => s.id === agendamento.servicoId);
        return <ItemAgendamento key={agendamento.id} agendamento={agendamento} cliente={cliente} servico={servico} exibirStatus={status === "todos"}
          onConcluir={id => atualizarStatus(id, "concluido")}
          onEditar={id => router.push(`/novo-agendamento?editar=${encodeURIComponent(id)}`)}
          onCancelar={id => setConfirmacao({ titulo: "Cancelar agendamento?", descricao: `O horário de ${cliente?.nome ?? "cliente"} será marcado como cancelado.`, confirmarTexto: "Sim, cancelar", executar: () => atualizarStatus(id, "cancelado") })}
          onCancelarSerie={id => setConfirmacao({ titulo: "Cancelar este e os próximos?", descricao: `Os horários futuros da série de ${cliente?.nome ?? "cliente"} serão cancelados.`, confirmarTexto: "Sim, cancelar", executar: () => cancelarAPartirDe(id) })}
          onExcluir={id => {
            const alvo = agendamentos.find(a => a.id === id);
            const pertenceASerie = !!alvo?.serieId;
            setConfirmacao({
              titulo: pertenceASerie ? "Excluir só este atendimento?" : "Excluir agendamento?",
              descricao: pertenceASerie ? "Os próximos da série continuam agendados." : "Esta ação não pode ser desfeita.",
              confirmarTexto: pertenceASerie ? "Sim, excluir este" : "Sim, excluir",
              executar: () => removerAgendamento(id),
            });
          }}
          onExcluirSerie={id => {
            const alvo = agendamentos.find(a => a.id === id);
            const total = alvo?.serieId
              ? agendamentos.filter(a => a.serieId === alvo.serieId && a.dataHora >= alvo.dataHora).length
              : 0;
            setConfirmacao({
              titulo: "Excluir esta e as próximas?",
              descricao: `${total} ${total === 1 ? "atendimento será" : "atendimentos serão"} excluído${total === 1 ? "" : "s"} desta data em diante.`,
              confirmarTexto: "Sim, excluir atendimentos",
              executar: () => removerAPartirDe(id),
            });
          }}
        />;
      })}
    </GrupoDia>)}
    {hidratado && grupos.length === 0 && <Vazio>
      <strong>{filtrosAtivos ? "Nenhum agendamento encontrado." : data ? "Nenhum atendimento para este dia." : "Nenhum agendamento cadastrado."}</strong>
    </Vazio>}
    {confirmacao && <ConfirmacaoModal {...confirmacao} onConfirmar={() => { const executar = confirmacao.executar; setConfirmacao(null); executar(); }} onVoltar={() => setConfirmacao(null)} />}
  </Pagina>;
}
