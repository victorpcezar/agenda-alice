"use client";

import { useRef, useState, type ChangeEvent } from "react";
import ConfirmacaoModal from "@/components/feedback/ConfirmacaoModal";
import { useAgenda } from "@/context/AgendaProvider";
import {
  ehListaAgendamentos,
  ehListaClientes,
  ehListaServicos,
} from "@/lib/guards";
import Data from "@/components/listas/Data";
import { idBase, catalogo } from "@/lib/servicos";
import {
  dataBRParaISO,
  formatarDataBR,
  dataRelativaCampo,
  formatarMoeda,
} from "@/lib/format";
import { notificar } from "@/lib/notificacoes";
import {
  Botao,
  Descricao,
  Campo,
  Select,
  Selo,
  Vazio,
  Mensagem,
  Pagina,
  Painel,
  Titulo,
  TituloPainel,
} from "@/styles/primitives/ui";

import { relatorio, visitasPorSemana } from "@/lib/listas";
import { Indicadores, Linha, TituloLista } from "@/styles/components/listas";
import { Rankings, Semanas } from "@/styles/pages/dados";
import Link from "next/link";

export default function DadosPage() {
  const {
    hidratado,
    clientes,
    servicos,
    versoesServicos,
    agendamentos,
    clientePorId,
    servicoPorId,
    restaurarDados,
    erroPersistencia,
  } = useAgenda();
  const [apagar, pedir] = useState(false);
  const [backupPendente, setBackupPendente] = useState<{
    clientes: import("@/lib/tipos").Cliente[];
    servicos: import("@/lib/tipos").Servico[];
    agendamentos: import("@/lib/tipos").Agendamento[];
  } | null>(null);
  const arquivo = useRef<HTMLInputElement>(null);
  const mes = dataRelativaCampo(0).slice(0, 7);
  const [periodo, mudar] = useState(mes);
  const meses = Array.from(
    new Set([
      mes,
      ...agendamentos
        .map((a) => a.dataHora.slice(0, 7))
        .filter((m) => /^\d{4}-(0[1-9]|1[012])$/.test(m)),
    ]),
  )
    .sort()
    .reverse();
  const hoje = new Date();
  const segunda = -((hoje.getDay() + 6) % 7);
  const [de, mudarDe] = useState(formatarDataBR(mes + "-01"));
  const [ate, mudarAte] = useState(formatarDataBR(dataRelativaCampo(0)));
  const personalizado = periodo === "intervalo";
  const intervalo =
    periodo === "semana"
      ? {
          inicio: dataRelativaCampo(segunda, hoje),
          fim: dataRelativaCampo(segunda + 6, hoje),
        }
      : { inicio: dataBRParaISO(de), fim: dataBRParaISO(ate) };
  const invalido =
    personalizado &&
    (!intervalo.inicio || !intervalo.fim || intervalo.fim < intervalo.inicio);
  const filtro = personalizado || periodo === "semana" ? intervalo : periodo;
  const r = relatorio(agendamentos, servicoPorId, filtro, idBase);
  const semanas =
    typeof filtro === "string" ? visitasPorSemana(agendamentos, filtro) : [];
  const servicosAtuais = new Map(servicos.map((s) => [idBase(s.id), s]));
  const pico = Math.max(1, ...semanas.map((s) => s.quantidade));
  const exportar = () => {
    const conteudo = JSON.stringify(
      {
        versao: 1,
        exportadoEm: new Date().toISOString(),
        clientes,
        servicos: versoesServicos,
        agendamentos,
      },
      null,
      2,
    );
    const url = URL.createObjectURL(
      new Blob([conteudo], { type: "application/json" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = `backup-agenda-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notificar.exportado();
  };

  const importar = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const data: unknown = JSON.parse(await file.text());
      if (
        !data ||
        typeof data !== "object" ||
        !("clientes" in data) ||
        !("servicos" in data) ||
        !("agendamentos" in data)
      )
        throw new Error();
      const d = data as Record<string, unknown>;
      if (
        !ehListaClientes(d.clientes) ||
        !ehListaServicos(d.servicos) ||
        !ehListaAgendamentos(d.agendamentos)
      )
        throw new Error();
      setBackupPendente({
        clientes: d.clientes,
        servicos: d.servicos,
        agendamentos: d.agendamentos,
      });
    } catch {
      notificar.erro(
        "Arquivo inválido. Selecione um backup JSON do aplicativo.",
      );
    } finally {
      event.target.value = "";
    }
  };

  return (
    <Pagina>
      <TituloLista>
        <Titulo>Dados e relatórios</Titulo>
        <Campo>
          Período
          <Select value={periodo} onChange={(e) => mudar(e.target.value)}>
            <option value="semana">Semana atual</option>
            <option value="intervalo">Intervalo personalizado</option>
            <option value="">Todos os períodos</option>
            {meses.map((m) => (
              <option key={m} value={m}>
                {new Date(m + "-01T12:00").toLocaleDateString("pt-BR", {
                  month: "long",
                  year: "numeric",
                })}
              </option>
            ))}
          </Select>
        </Campo>
      </TituloLista>
      {periodo === "semana" && (
        <Descricao>
          {formatarDataBR(intervalo.inicio)} a {formatarDataBR(intervalo.fim)}
        </Descricao>
      )}
      {personalizado && (
        <Linha>
          <Campo as="div">
            Data inicial
            <Data rotulo="Data inicial" texto={de} alterar={mudarDe} />
          </Campo>
          <Campo as="div">
            Data final
            <Data rotulo="Data final" texto={ate} alterar={mudarAte} />
          </Campo>
        </Linha>
      )}
      {erroPersistencia && (
        <Mensagem $tipo="erro" role="alert">
          {erroPersistencia} Os dados podem estar somente na memória enquanto
          esse aviso aparece.
        </Mensagem>
      )}
      {invalido ? (
        <Mensagem $tipo="erro" role="alert">
          Informe datas válidas em dd/mm/aaaa, com a data final igual ou
          posterior à inicial.
        </Mensagem>
      ) : (
        <>
          <Indicadores>
            <div>
              <Selo status="concluido" />
              <strong>{formatarMoeda(r.recebido)}</strong>
              {r.concluidos} atendimentos
            </div>
            <div>
              <Selo status="pendente" />
              <strong>{formatarMoeda(r.previsto)}</strong>
              {r.pendentes} agendamentos
            </div>
            <div>
              <Selo status="cancelado" />
              <strong>{r.cancelados}</strong>cancelamentos
            </div>
          </Indicadores>
          {semanas.length > 0 && r.concluidos > 0 && (
            <Semanas>
              <summary>Visitas por semana</summary>
              {semanas.map((s) => (
                <div key={s.inicio}>
                  <span>
                    {s.inicio === s.fim
                      ? "Dia " + s.inicio
                      : "Dias " + s.inicio + " a " + s.fim}
                  </span>
                  <progress
                    aria-label={"Visitas a partir do dia " + s.inicio}
                    value={s.quantidade}
                    max={pico}
                  />
                  <b>{s.quantidade}</b>
                </div>
              ))}
            </Semanas>
          )}
          {r.concluidos ? (
            <Rankings>
              {(["servicos", "clientes"] as const).map((tipo) => (
                <Painel key={tipo}>
                  <TituloPainel>
                    {tipo === "servicos"
                      ? "Serviços mais realizados"
                      : "Clientes com mais visitas"}
                  </TituloPainel>
                  <small>
                    Top {r[tipo].length} de {r.totais[tipo]} · Atendimentos
                    concluídos no período
                  </small>
                  <ol>
                    {r[tipo].map((item) => (
                      <li key={item.id}>
                        <strong>{item.total}</strong>
                        {(tipo === "servicos"
                          ? servicosAtuais
                          : clientePorId
                        ).get(item.id)?.nome ?? "Cadastro removido"}
                      </li>
                    ))}
                  </ol>
                </Painel>
              ))}
            </Rankings>
          ) : (
            <Vazio>
              Nenhum atendimento concluído neste período.
              {periodo && agendamentos.length ? (
                <Botao onClick={() => mudar("")}>Ver todos os períodos</Botao>
              ) : (
                <Link href="/">Ir para a agenda</Link>
              )}
            </Vazio>
          )}
        </>
      )}
      <Painel>
        <TituloPainel>Base completa</TituloPainel>
        <Descricao>
          {clientes.length} clientes · {servicos.length} serviços ·{" "}
          {agendamentos.length.toLocaleString("pt-BR")} agendamentos
        </Descricao>
        <TituloPainel>Backup e transferência</TituloPainel>
        <Descricao>
          Os dados ficam neste aparelho. Exporte um arquivo para guardar uma
          cópia em JSON. Restaurar um arquivo substitui todos os dados deste
          aparelho.
        </Descricao>
        <Linha>
          <Botao type="button" onClick={exportar} disabled={!hidratado}>
            Exportar backup
          </Botao>{" "}
          <Botao
            type="button"
            $variante="neutro"
            onClick={() => arquivo.current?.click()}
            disabled={!hidratado}
          >
            Restaurar backup
          </Botao>
        </Linha>
        <input
          ref={arquivo}
          type="file"
          accept="application/json,.json"
          hidden
          onChange={importar}
        />
      </Painel>
      <Botao
        $variante="perigo"
        disabled={!hidratado}
        onClick={() => pedir(true)}
      >
        Apagar todos os dados
      </Botao>
      {apagar && (
        <ConfirmacaoModal
          titulo="Apagar todos os dados?"
          descricao={`Você vai apagar ${clientes.length} clientes, ${servicos.length} serviços e ${agendamentos.length} agendamentos deste aparelho. Não é possível desfazer. Exporte um backup antes de continuar.`}
          confirmarTexto="Apagar definitivamente"
          palavra="APAGAR"
          onVoltar={() => pedir(false)}
          onConfirmar={() => {
            restaurarDados({ clientes: [], servicos: [], agendamentos: [] });
            pedir(false);
            mudar(mes);
            notificar.apagado();
          }}
        />
      )}
      {backupPendente && (
        <ConfirmacaoModal
          titulo="Substituir os dados atuais?"
          descricao={`O backup contém ${backupPendente.clientes.length} clientes, ${catalogo(backupPendente.servicos).length} serviços e ${backupPendente.agendamentos.length} agendamentos.`}
          confirmarTexto="Sim, restaurar"
          onConfirmar={() => {
            restaurarDados(backupPendente);
            setBackupPendente(null);
            mudar(mes);
            notificar.dadosImportados();
          }}
          onVoltar={() => setBackupPendente(null)}
        />
      )}
    </Pagina>
  );
}
