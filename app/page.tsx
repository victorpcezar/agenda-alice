"use client";

import { AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import BuscaAgenda from "@/components/agenda/BuscaAgenda";
import GrupoDia from "@/components/agenda/GrupoDia";
import ItemAgendamento from "@/components/agenda/ItemAgendamento";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import {
  dataRelativaCampo, ehHoje, formatarDataHora, formatarHora, formatarMoeda, horaFinalEstimada, isoParaDataBR,
  montarDataHoraISO, paraDataHoraISO,
} from "@/lib/format";
import { agruparPorDia, chaveDia, type OrdemDias } from "@/lib/agrupamento";
import { correspondeBusca } from "@/lib/busca";
import { horariosOcupados, intervalosOcupados, MS_POR_MINUTO, sobrepoe } from "@/lib/conflitos";
import { ordenarPorNome } from "@/lib/ordenacao";
import {
  ehFrequencia, OCORRENCIAS_PADRAO, OPCOES_FREQUENCIA, OPCOES_OCORRENCIAS, ROTULOS_FREQUENCIA,
} from "@/lib/recorrencia";
import { ANIMACAO_BLOCO, ANIMACAO_VAZIO } from "@/styles/movimento";
import type { Frequencia, StatusAgendamento } from "@/lib/tipos";
import {
  Aba, Acoes, AcoesFormulario, AcoesVazio, Atalho, Atalhos, AvisoResumo, BannerEdicao, BarraLista, Botao, Campo,
  CampoCheck, CampoComAtalhos, Confirmacao, DicaEnvio, Filtros, Formulario, Input, LegendaAtalhos, LinhaEnvio,
  Mensagem, OpcoesSerie, Pagina, Painel, ResumoAgendamento, ResumoHoje, RodapeFormulario, Select,
  TextoConfirmacao, TextoVazio, Titulo, TituloPainel, Vazio,
} from "@/styles/ui";

type Filtro = "todos" | StatusAgendamento;

const { rotulos, horariosRapidos } = config;

/** Atalhos do campo Data: deslocamento em dias a partir de hoje. */
const ATALHOS_DATA: ReadonlyArray<{ rotulo: string; dias: number }> = [
  { rotulo: "Hoje", dias: 0 },
  { rotulo: "Amanhã", dias: 1 },
];

const FILTROS: ReadonlyArray<{ valor: Filtro; rotulo: string }> = [
  { valor: "pendente", rotulo: "Pendentes" },
  { valor: "concluido", rotulo: "Concluídos" },
  { valor: "cancelado", rotulo: "Cancelados" },
  { valor: "todos", rotulo: "Todos" },
];

export default function AgendaPage() {
  const {
    hidratado, clientes, servicos, agendamentos,
    agendar, editarAgendamento, atualizarStatus, cancelarAPartirDe, removerAgendamento, removerCancelados,
  } = useAgenda();

  const [clienteId, setClienteId] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [recorrente, setRecorrente] = useState(false);
  const [frequencia, setFrequencia] = useState<Frequencia>("semanal");
  const [ocorrencias, setOcorrencias] = useState(String(OCORRENCIAS_PADRAO));
  const [filtro, setFiltro] = useState<Filtro>("pendente");
  const [erro, setErro] = useState<string | null>(null);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [busca, setBusca] = useState("");
  const [dataBusca, setDataBusca] = useState("");
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const clienteRef = useRef<HTMLSelectElement>(null);

  // Cópia ordenada A → Z para o <select>; o estado original não é alterado.
  const clientesOrdenados = useMemo(() => ordenarPorNome(clientes), [clientes]);
  const clientePorId = useMemo(() => new Map(clientes.map((c) => [c.id, c])), [clientes]);
  const servicoPorId = useMemo(() => new Map(servicos.map((s) => [s.id, s])), [servicos]);

  const resumoHoje = useMemo(() => {
    let pendentes = 0;
    let recebido = 0;
    for (const a of agendamentos) {
      if (!ehHoje(a.dataHora)) continue;
      if (a.status === "pendente") pendentes += 1;
      if (a.status === "concluido") recebido += servicoPorId.get(a.servicoId)?.preco ?? 0;
    }
    return { pendentes, recebido };
  }, [agendamentos, servicoPorId]);

  const agendamentoEmEdicao = useMemo(
    () => agendamentos.find((a) => a.id === editandoId),
    [agendamentos, editandoId],
  );

  const limparFormulario = useCallback((): void => {
    setClienteId("");
    setServicoId("");
    setData("");
    setHora("");
    setRecorrente(false);
    setFrequencia("semanal");
    setOcorrencias(String(OCORRENCIAS_PADRAO));
    setErro(null);
  }, []);

  // Sai do modo de edição se o agendamento deixar de existir ou de estar pendente (ex.: foi excluído).
  useEffect(() => {
    if (editandoId === null) return;
    if (agendamentos.some((a) => a.id === editandoId && a.status === "pendente")) return;
    setEditandoId(null);
    limparFormulario();
  }, [agendamentos, editandoId, limparFormulario]);

  // Apoio à apresentação do formulário (só leitura): a decisão de aceitar ou recusar fica no AgendaProvider.
  const clienteSelecionado = clientePorId.get(clienteId);
  const servicoSelecionado = servicoPorId.get(servicoId);
  const dataHoraForm = useMemo(() => montarDataHoraISO(data, hora), [data, hora]);
  const ocupados = useMemo(
    () => intervalosOcupados(agendamentos, servicos, editandoId ?? undefined),
    [agendamentos, servicos, editandoId],
  );
  // Sem serviço escolhido, checa só o instante de início (1 minuto).
  const duracaoSelecionada = servicoSelecionado?.duracaoMinutos ?? 1;
  const horariosIndisponiveis = useMemo(
    () => horariosOcupados(data, horariosRapidos, duracaoSelecionada, ocupados),
    [data, duracaoSelecionada, ocupados],
  );
  const conflitoNoHorario = useMemo(() => {
    if (!dataHoraForm || !servicoSelecionado) return false;
    const inicio = new Date(dataHoraForm).getTime();
    return sobrepoe(inicio, inicio + servicoSelecionado.duracaoMinutos * MS_POR_MINUTO, ocupados);
  }, [dataHoraForm, servicoSelecionado, ocupados]);

  const faltando = [
    !clienteId && rotulos.cliente.singular,
    !servicoId && rotulos.servico.singular,
    !data && "Data",
    !hora && "Hora",
  ].filter((item): item is string => typeof item === "string");
  const prontoParaEnviar = faltando.length === 0 && dataHoraForm !== null;
  const algumHorarioOcupado = horariosRapidos.some((h) => horariosIndisponiveis.has(h));

  const totalCancelados = useMemo(
    () => agendamentos.filter((a) => a.status === "cancelado").length,
    [agendamentos],
  );

  // Se os cancelados acabarem (ex.: exclusão individual), fecha o pedido de confirmação.
  useEffect(() => {
    if (totalCancelados === 0) setConfirmandoExclusao(false);
  }, [totalCancelados]);

  // Data do filtro: só vale quando completa e existente (DD/MM/AAAA).
  const chaveDataBusca = useMemo(
    () => (dataBusca.length === 10 ? (paraDataHoraISO(dataBusca, "00:00")?.slice(0, 10) ?? null) : null),
    [dataBusca],
  );
  const dataInvalida = dataBusca.length === 10 && chaveDataBusca === null;
  const filtrosAtivos = busca.trim() !== "" || dataBusca !== "";

  // aba de status -> busca/data -> agrupamento por dia. O estado original não é alterado.
  const grupos = useMemo(() => {
    const filtrados = agendamentos.filter((a) => {
      if (filtro !== "todos" && a.status !== filtro) return false;
      if (chaveDataBusca && chaveDia(a.dataHora) !== chaveDataBusca) return false;
      return correspondeBusca(
        busca,
        clientePorId.get(a.clienteId)?.nome ?? "",
        servicoPorId.get(a.servicoId)?.nome ?? "",
      );
    });
    // Histórico (concluídos/cancelados): dias mais recentes primeiro. Demais abas: próximos primeiro.
    const ordem: OrdemDias = filtro === "concluido" || filtro === "cancelado" ? "decrescente" : "crescente";
    return agruparPorDia(filtrados, ordem);
  }, [agendamentos, filtro, busca, chaveDataBusca, clientePorId, servicoPorId]);

  const totalVisiveis = useMemo(() => grupos.reduce((soma, g) => soma + g.agendamentos.length, 0), [grupos]);

  const salvar = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!clienteId || !servicoId) {
      return setErro(`Selecione ${rotulos.cliente.singular.toLowerCase()} e ${rotulos.servico.singular.toLowerCase()}.`);
    }

    const dataHora = montarDataHoraISO(data, hora);
    if (!dataHora) return setErro("Informe uma data e uma hora válidas.");

    if (editandoId) {
      const edicao = editarAgendamento(editandoId, { clienteId, servicoId, dataHora });
      if (!edicao.ok) return setErro(edicao.erro);
      setEditandoId(null);
      limparFormulario();
      return;
    }

    const resultado = agendar(
      { clienteId, servicoId, dataHora, ...(recorrente ? { recorrente: true, frequencia } : {}) },
      recorrente ? Number(ocorrencias) : 1,
    );
    if (!resultado.ok) return setErro(resultado.erro);

    setData("");
    setHora("");
    setRecorrente(false);
    setOcorrencias(String(OCORRENCIAS_PADRAO));
    setErro(null);
    setFiltro("pendente");
    // Garante que o novo agendamento apareça na lista.
    setBusca("");
    setDataBusca("");
  };

  const limparFiltros = (): void => {
    setBusca("");
    setDataBusca("");
  };

  // Atalho do estado vazio: leva ao campo Cliente do formulário "Novo agendamento".
  const focarNovoAgendamento = (): void => {
    const campo = clienteRef.current;
    if (!campo) return;
    const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    campo.scrollIntoView({ behavior: reduzirMovimento ? "auto" : "smooth", block: "center" });
    campo.focus({ preventScroll: true });
  };

  // Carrega o agendamento no formulário principal (mesmos campos, mesma validação).
  const iniciarEdicao = (id: string): void => {
    const alvo = agendamentos.find((a) => a.id === id);
    if (!alvo || alvo.status !== "pendente") return;
    setClienteId(alvo.clienteId);
    setServicoId(alvo.servicoId);
    setData(chaveDia(alvo.dataHora));
    setHora(formatarHora(alvo.dataHora));
    setRecorrente(false);
    setErro(null);
    setEditandoId(id);
    focarNovoAgendamento();
  };

  const cancelarEdicao = (): void => {
    setEditandoId(null);
    limparFormulario();
  };

  // O retorno ao usuário (toast) é disparado pelo AgendaProvider.
  const excluirCancelados = (): void => {
    removerCancelados();
    setConfirmandoExclusao(false);
  };

  const semCadastro = hidratado && (clientes.length === 0 || servicos.length === 0);
  // A exclusão em massa vale para todos os cancelados, mesmo os que a aba ou a busca escondem.
  const apagaOcultos = filtro !== "cancelado" || filtrosAtivos;
  const abaDeAgendar = filtro === "pendente" || filtro === "todos";
  const mostrarAtalhoAgendar = !semCadastro && abaDeAgendar;
  const orientarCadastro = semCadastro && abaDeAgendar;

  return (
    <Pagina>
      <Titulo>{rotulos.agenda}</Titulo>
      <ResumoHoje>
        {hidratado
          ? `Hoje: ${resumoHoje.pendentes} pendente${resumoHoje.pendentes === 1 ? "" : "s"} e ${formatarMoeda(resumoHoje.recebido)} recebidos.`
          : "Carregando..."}
      </ResumoHoje>

      <Painel $destaque={editandoId !== null}>
        <TituloPainel>{editandoId ? "Editando agendamento" : "Novo agendamento"}</TituloPainel>
        {agendamentoEmEdicao && (
          <BannerEdicao role="status">
            <span>
              Alterando o agendamento de{" "}
              <strong>{clientePorId.get(agendamentoEmEdicao.clienteId)?.nome ?? "(removido)"}</strong>,{" "}
              {formatarDataHora(agendamentoEmEdicao.dataHora)}.
            </span>
          </BannerEdicao>
        )}
        {semCadastro ? (
          <Vazio>
            Para agendar, cadastre antes pelo menos um registro em{" "}
            <Link href="/clientes">{rotulos.cliente.plural}</Link> e em{" "}
            <Link href="/servicos">{rotulos.servico.plural}</Link>.
          </Vazio>
        ) : (
          <Formulario $topo $colunas={2} onSubmit={salvar} noValidate>
            <Campo>
              {rotulos.cliente.singular}
              <Select ref={clienteRef} value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
                <option value="">Selecione</option>
                {clientesOrdenados.map((c) => (
                  <option key={c.id} value={c.id}>{c.nome}</option>
                ))}
              </Select>
            </Campo>
            <Campo>
              {rotulos.servico.singular}
              <Select value={servicoId} onChange={(e) => setServicoId(e.target.value)}>
                <option value="">Selecione</option>
                {servicos.map((s) => (
                  <option key={s.id} value={s.id}>{s.nome} ({formatarMoeda(s.preco)})</option>
                ))}
              </Select>
            </Campo>
            <CampoComAtalhos>
              <Campo>
                Data
                <Input type="date" value={data} onChange={(e) => setData(e.target.value)} />
              </Campo>
              <Atalhos role="group" aria-label="Atalhos de data">
                {ATALHOS_DATA.map(({ rotulo, dias }) => {
                  const valor = dataRelativaCampo(dias);
                  return (
                    <Atalho
                      key={rotulo}
                      type="button"
                      $ativo={data === valor}
                      aria-pressed={data === valor}
                      onClick={() => setData(valor)}
                    >
                      {rotulo}
                    </Atalho>
                  );
                })}
              </Atalhos>
            </CampoComAtalhos>
            <CampoComAtalhos>
              <Campo>
                Hora
                <Input type="time" value={hora} onChange={(e) => setHora(e.target.value)} />
              </Campo>
              <Atalhos role="group" aria-label="Atalhos de hora">
                {horariosRapidos.map((horario) => {
                  const ocupado = horariosIndisponiveis.has(horario);
                  const descricao = ocupado ? `${horario}, já tem agendamento` : horario;
                  return (
                    <Atalho
                      key={horario}
                      type="button"
                      $ativo={hora === horario}
                      $ocupado={ocupado}
                      aria-pressed={hora === horario}
                      aria-label={descricao}
                      title={descricao}
                      disabled={ocupado && !config.permitirSobreposicao}
                      onClick={() => setHora(horario)}
                    >
                      {horario}
                    </Atalho>
                  );
                })}
              </Atalhos>
              {algumHorarioOcupado && (
                <LegendaAtalhos>
                  {config.permitirSobreposicao
                    ? "O ponto indica que já há agendamento nesse horário."
                    : "Horários riscados já estão ocupados nesta data."}
                </LegendaAtalhos>
              )}
            </CampoComAtalhos>

            <RodapeFormulario>
              {!editandoId && (
                <CampoCheck>
                  <input type="checkbox" checked={recorrente} onChange={(e) => setRecorrente(e.target.checked)} />
                  Horário fixo (repetir)
                </CampoCheck>
              )}
              <AnimatePresence initial={false}>
                {!editandoId && recorrente && (
                  <OpcoesSerie key="serie" {...ANIMACAO_BLOCO}>
                    <Campo>
                      Frequência
                      <Select
                        value={frequencia}
                        onChange={(e) => {
                          if (ehFrequencia(e.target.value)) setFrequencia(e.target.value);
                        }}
                      >
                        {OPCOES_FREQUENCIA.map(({ valor, rotulo }) => (
                          <option key={valor} value={valor}>{rotulo}</option>
                        ))}
                      </Select>
                    </Campo>
                    <Campo>
                      Quantidade de atendimentos
                      <Select value={ocorrencias} onChange={(e) => setOcorrencias(e.target.value)}>
                        {OPCOES_OCORRENCIAS.map((n) => (
                          <option key={n} value={n}>{n} atendimentos</option>
                        ))}
                      </Select>
                    </Campo>
                  </OpcoesSerie>
                )}
              </AnimatePresence>

              {prontoParaEnviar && clienteSelecionado && servicoSelecionado && dataHoraForm && (
                <ResumoAgendamento aria-live="polite">
                  <strong>{clienteSelecionado.nome}</strong> - {servicoSelecionado.nome}, {isoParaDataBR(data)} das{" "}
                  {hora} às {horaFinalEstimada(dataHoraForm, servicoSelecionado.duracaoMinutos)} (
                  {formatarMoeda(servicoSelecionado.preco)}).
                  {!editandoId && recorrente && (
                    <> Repete {ROTULOS_FREQUENCIA[frequencia].toLowerCase()}, {ocorrencias} atendimentos.</>
                  )}
                  {conflitoNoHorario && !config.permitirSobreposicao && (
                    <AvisoResumo>Esse horário já está ocupado por outro agendamento pendente.</AvisoResumo>
                  )}
                </ResumoAgendamento>
              )}

              <LinhaEnvio>
                {!prontoParaEnviar && <DicaEnvio id="dica-envio">Falta preencher: {faltando.join(", ")}.</DicaEnvio>}
                <AcoesFormulario>
                  <Botao
                    type="submit"
                    disabled={!prontoParaEnviar}
                    aria-describedby={prontoParaEnviar ? undefined : "dica-envio"}
                  >
                    {editandoId ? "Salvar alterações" : recorrente ? "Agendar série" : "Agendar"}
                  </Botao>
                  {editandoId && (
                    <Botao type="button" $variante="neutro" onClick={cancelarEdicao}>
                      Cancelar edição
                    </Botao>
                  )}
                </AcoesFormulario>
              </LinhaEnvio>
            </RodapeFormulario>
          </Formulario>
        )}
        {erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}
      </Painel>

      <BarraLista>
        <Filtros role="group" aria-label="Filtrar por status">
          {FILTROS.map(({ valor, rotulo }) => (
            <Aba key={valor} ativa={filtro === valor} onClick={() => setFiltro(valor)}>
              {rotulo}
            </Aba>
          ))}
        </Filtros>
        <AnimatePresence initial={false}>
          {hidratado && totalCancelados > 0 && !confirmandoExclusao && (
            <Botao
              key="excluir-cancelados"
              $variante="perigo"
              $pequeno
              onClick={() => setConfirmandoExclusao(true)}
              {...ANIMACAO_BLOCO}
            >
              Excluir cancelados ({totalCancelados})
            </Botao>
          )}
        </AnimatePresence>
      </BarraLista>

      <AnimatePresence>
        {confirmandoExclusao && totalCancelados > 0 && (
          <Confirmacao key="confirmacao" role="alertdialog" aria-labelledby="texto-confirmacao" {...ANIMACAO_BLOCO}>
            <TextoConfirmacao id="texto-confirmacao">
              {totalCancelados === 1
                ? "Excluir 1 agendamento cancelado?"
                : `Excluir ${totalCancelados} agendamentos cancelados?`}{" "}
              {apagaOcultos && "Isso vale para todos os cancelados, mesmo os que não aparecem na lista agora. "}
              Esta ação não pode ser desfeita.
            </TextoConfirmacao>
            <Acoes>
              <Botao $variante="neutro" $pequeno autoFocus onClick={() => setConfirmandoExclusao(false)}>
                Voltar
              </Botao>
              <Botao $variante="perigoForte" $pequeno onClick={excluirCancelados}>
                Sim, excluir
              </Botao>
            </Acoes>
          </Confirmacao>
        )}
      </AnimatePresence>

      {hidratado && agendamentos.length > 0 && (
        <BuscaAgenda
          busca={busca}
          data={dataBusca}
          dataInvalida={dataInvalida}
          filtrosAtivos={filtrosAtivos}
          onBusca={setBusca}
          onData={setDataBusca}
          onLimpar={limparFiltros}
        />
      )}

      {hidratado && (
        <AnimatePresence initial={false}>
          {grupos.map((grupo) => (
            <GrupoDia key={grupo.chave} chave={grupo.chave} total={grupo.agendamentos.length}>
              {grupo.agendamentos.map((a) => (
                <ItemAgendamento
                  key={a.id}
                  agendamento={a}
                  cliente={clientePorId.get(a.clienteId)}
                  servico={servicoPorId.get(a.servicoId)}
                  editando={a.id === editandoId}
                  onConcluir={(id) => atualizarStatus(id, "concluido")}
                  onEditar={iniciarEdicao}
                  onCancelar={(id) => atualizarStatus(id, "cancelado")}
                  onCancelarSerie={cancelarAPartirDe}
                  onExcluir={removerAgendamento}
                />
              ))}
            </GrupoDia>
          ))}
        </AnimatePresence>
      )}

      <AnimatePresence mode="wait">
        {hidratado && totalVisiveis === 0 && filtrosAtivos && (
          <Vazio key="vazio-filtros" {...ANIMACAO_VAZIO}>
            <TextoVazio>Nenhum resultado para esses filtros.</TextoVazio>
            <AcoesVazio>
              <Botao $variante="neutro" $pequeno onClick={limparFiltros}>Limpar filtros</Botao>
            </AcoesVazio>
          </Vazio>
        )}
        {hidratado && totalVisiveis === 0 && !filtrosAtivos && (
          <Vazio key="vazio-lista" {...ANIMACAO_VAZIO}>
            <TextoVazio>Nenhum agendamento nesta lista.</TextoVazio>
            {mostrarAtalhoAgendar && (
              <AcoesVazio>
                <Botao $pequeno onClick={focarNovoAgendamento}>Agendar agora</Botao>
              </AcoesVazio>
            )}
            {orientarCadastro && (
              <AcoesVazio>
                <Link href="/clientes">Cadastrar {rotulos.cliente.plural.toLowerCase()}</Link>
                <Link href="/servicos">Cadastrar {rotulos.servico.plural.toLowerCase()}</Link>
              </AcoesVazio>
            )}
          </Vazio>
        )}
      </AnimatePresence>
    </Pagina>
  );
}
