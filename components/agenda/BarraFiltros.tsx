"use client";

import { useEffect, useState } from "react";
import { Botao, Campo, Input, Select } from "@/styles/ui";
import { dataRelativaCampo, dataBRParaISO, formatarDataBR, mascararDataBR } from "@/lib/format";
import { BotaoDia, LinhaFiltros, NavegacaoDias } from "./BarraFiltros.styles";
import type { FiltroStatusAgenda } from "@/lib/filtrarAgendamentos";

export default function BarraFiltros({
  busca, status, data, proximosDias, ativos, onBusca, onStatus, onData, onProximosDias, onLimpar,
}: {
  busca: string;
  status: FiltroStatusAgenda;
  data: string;
  proximosDias: boolean;
  ativos: boolean;
  onBusca: (valor: string) => void;
  onStatus: (valor: FiltroStatusAgenda) => void;
  onData: (valor: string) => void;
  onProximosDias: (valor: boolean) => void;
  onLimpar: () => void;
}) {
  const [dataTexto, setDataTexto] = useState(formatarDataBR(data));
  useEffect(() => {
    if (data) setDataTexto(formatarDataBR(data));
  }, [data]);
  const hoje = dataRelativaCampo(0);
  const selecionarDia = (deslocamento: number) => {
    onProximosDias(false);
    onData(dataRelativaCampo(deslocamento));
  };

  return <>
    <LinhaFiltros role="search" aria-label="Buscar e filtrar agendamentos">
      <Campo>
        Buscar cliente
        <Input type="search" value={busca} onChange={(e) => onBusca(e.target.value)} placeholder="Nome da cliente" enterKeyHint="search" />
      </Campo>
      <Campo>
        Status
        <Select value={status} onChange={(e) => onStatus(e.target.value as FiltroStatusAgenda)}>
          <option value="pendente">Pendentes</option>
          <option value="concluido">Concluídos</option>
          <option value="cancelado">Cancelados</option>
          <option value="todos">Todos</option>
        </Select>
      </Campo>
      <Campo>Data (DD/MM/AAAA)
        <Input type="text" inputMode="numeric" placeholder="DD/MM/AAAA" value={dataTexto} onChange={e => {
          const texto = mascararDataBR(e.target.value);
          setDataTexto(texto);
          onProximosDias(false);
          const iso = dataBRParaISO(texto);
          if (iso || texto === "") onData(iso);
        }} onFocus={e => e.currentTarget.select()} aria-label="Data no formato dia, mês e ano" />
      </Campo>
      {ativos && <Botao type="button" $variante="neutro" onClick={onLimpar}>Limpar filtros</Botao>}
    </LinhaFiltros>
    <NavegacaoDias aria-label="Navegar pelos dias da agenda">
      <BotaoDia type="button" $ativo={!proximosDias && data === dataRelativaCampo(-1)} aria-pressed={!proximosDias && data === dataRelativaCampo(-1)} onClick={() => selecionarDia(-1)}>Ontem</BotaoDia>
      <BotaoDia type="button" $ativo={!proximosDias && data === hoje} aria-pressed={!proximosDias && data === hoje} onClick={() => selecionarDia(0)}>Hoje</BotaoDia>
      <BotaoDia type="button" $ativo={!proximosDias && data === dataRelativaCampo(1)} aria-pressed={!proximosDias && data === dataRelativaCampo(1)} onClick={() => selecionarDia(1)}>Amanhã</BotaoDia>
      <BotaoDia type="button" $ativo={proximosDias} aria-pressed={proximosDias} onClick={() => { onData(hoje); onProximosDias(true); }}>Próximos 7 dias</BotaoDia>
    </NavegacaoDias>
  </>;
}
