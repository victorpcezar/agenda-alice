"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAgenda } from "@/context/AgendaProvider";
import { agruparPorDia, rotuloDia } from "@/lib/agrupamento";
import { formatarDuracao, formatarHora, formatarMoeda } from "@/lib/format";
import { Descricao, Pagina, Titulo, TituloPainel, Vazio } from "@/styles/ui";
import { DiaHistorico, DetalheHistorico, HoraHistorico, LinhaHistorico, ListaHistorico, StatusHistorico, TituloDiaHistorico } from "@/components/clientes/Clientes.styles";

const STATUS: Record<string, string> = { pendente: "Pendente", concluido: "Concluído", cancelado: "Cancelado" };

export default function DetalheClientePage() {
  const { hidratado, clientes, agendamentos, servicos } = useAgenda();
  const [clienteId, setClienteId] = useState("");
  useEffect(() => setClienteId(new URLSearchParams(window.location.search).get("id") ?? ""), []);

  const cliente = clientes.find(item => item.id === clienteId);
  const grupos = useMemo(() => agruparPorDia(
    agendamentos.filter(agendamento => agendamento.clienteId === clienteId),
    "decrescente",
  ), [agendamentos, clienteId]);

  if (!hidratado || !clienteId) return <Pagina><Titulo>Cliente</Titulo></Pagina>;
  if (!cliente) return <Pagina><Titulo>Cliente não encontrado</Titulo><Link href="/clientes">Voltar para clientes</Link></Pagina>;

  return <Pagina>
    <Link href="/clientes">Voltar para clientes</Link>
    <Titulo>{cliente.nome}</Titulo>
    <Descricao>{cliente.telefone || "Sem telefone cadastrado"}</Descricao>
    <TituloPainel>Histórico de atendimentos</TituloPainel>
    {grupos.length === 0 ? <Vazio>Esta cliente ainda não tem atendimentos no histórico.</Vazio> : grupos.map(grupo => {
      const rotulo = rotuloDia(grupo.chave);
      return <DiaHistorico key={grupo.chave} aria-label={rotulo.data}>
        <TituloDiaHistorico>{rotulo.referencia ? `${rotulo.referencia} · ${rotulo.data}` : rotulo.data}</TituloDiaHistorico>
        <ListaHistorico>
          {grupo.agendamentos.map(agendamento => {
            const servico = servicos.find(item => item.id === agendamento.servicoId);
            const detalhes = [servico?.nome ?? "Serviço removido", formatarDuracao(servico?.duracaoMinutos), formatarMoeda(servico?.preco ?? 0)].filter(Boolean).join(" · ");
            return <LinhaHistorico key={agendamento.id}>
              <HoraHistorico dateTime={agendamento.dataHora}>{formatarHora(agendamento.dataHora)}</HoraHistorico>
              <DetalheHistorico><strong>{detalhes}</strong></DetalheHistorico>
              <StatusHistorico>{STATUS[agendamento.status] ?? agendamento.status}</StatusHistorico>
            </LinhaHistorico>;
          })}
        </ListaHistorico>
      </DiaHistorico>;
    })}
  </Pagina>;
}
