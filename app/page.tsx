"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import {
  ehHoje, formatarDataHora, formatarMoeda, mascararData, mascararHora, paraDataHoraISO,
} from "@/lib/format";
import { ordenarPorNome } from "@/lib/ordenacao";
import {
  ehFrequencia, OCORRENCIAS_PADRAO, OPCOES_FREQUENCIA, OPCOES_OCORRENCIAS, ROTULOS_FREQUENCIA,
} from "@/lib/recorrencia";
import type { Frequencia, StatusAgendamento } from "@/types/agendamento";
import {
  Aba, Acoes, BarraLista, Botao, Campo, CampoCheck, Confirmacao, Destaque, Filtros, Formulario, Info,
  ItemLista, Input, Lista, Mensagem, MensagemLista, Pagina, Painel, ResumoHoje, Select, Selo, Suave, TextoConfirmacao,
  Titulo, TituloPainel, Vazio,
} from "@/styles/ui";

type Filtro = "todos" | StatusAgendamento;

const { rotulos } = config;

const FILTROS: ReadonlyArray<{ valor: Filtro; rotulo: string }> = [
  { valor: "pendente", rotulo: "Pendentes" },
  { valor: "concluido", rotulo: "Concluídos" },
  { valor: "cancelado", rotulo: "Cancelados" },
  { valor: "todos", rotulo: "Todos" },
];

export default function AgendaPage() {
  const {
    hidratado, clientes, servicos, agendamentos,
    agendar, atualizarStatus, cancelarAPartirDe, removerAgendamento, removerCancelados,
  } = useAgenda();

  const [clienteId, setClienteId] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [recorrente, setRecorrente] = useState(false);
  const [frequencia, setFrequencia] = useState<Frequencia>("semanal");
  const [ocorrencias, setOcorrencias] = useState(String(OCORRENCIAS_PADRAO));
  const [aviso, setAviso] = useState<string | null>(null);
  const [filtro, setFiltro] = useState<Filtro>("pendente");
  const [erro, setErro] = useState<string | null>(null);
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false);
  const [retornoLista, setRetornoLista] = useState<{ tipo: "erro" | "info"; texto: string } | null>(null);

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

  const totalCancelados = useMemo(
    () => agendamentos.filter((a) => a.status === "cancelado").length,
    [agendamentos],
  );

  // Se os cancelados acabarem (ex.: exclusão individual), fecha o pedido de confirmação.
  useEffect(() => {
    if (totalCancelados === 0) setConfirmandoExclusao(false);
  }, [totalCancelados]);

  const visiveis = useMemo(
    () =>
      agendamentos
        .filter((a) => filtro === "todos" || a.status === filtro)
        .sort((a, b) => a.dataHora.localeCompare(b.dataHora)),
    [agendamentos, filtro],
  );

  const salvar = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    if (!clienteId || !servicoId) {
      return setErro(`Selecione ${rotulos.cliente.singular.toLowerCase()} e ${rotulos.servico.singular.toLowerCase()}.`);
    }

    const dataHora = paraDataHoraISO(data, hora);
    if (!dataHora) return setErro("Informe uma data (DD/MM/AAAA) e uma hora (HH:MM) válidas.");

    const resultado = agendar(
      { clienteId, servicoId, dataHora, ...(recorrente ? { recorrente: true, frequencia } : {}) },
      recorrente ? Number(ocorrencias) : 1,
    );
    if (!resultado.ok) {
      setAviso(null);
      return setErro(resultado.erro);
    }

    setData("");
    setHora("");
    setRecorrente(false);
    setOcorrencias(String(OCORRENCIAS_PADRAO));
    setErro(null);
    setAviso(resultado.mensagem ?? null);
    setFiltro("pendente");
  };

  const mudarFiltro = (novo: Filtro): void => {
    setFiltro(novo);
    setRetornoLista(null);
  };

  const excluirCancelados = (): void => {
    const resultado = removerCancelados();
    setConfirmandoExclusao(false);
    setRetornoLista(
      resultado.ok
        ? { tipo: "info", texto: resultado.mensagem ?? "Agendamentos cancelados excluídos." }
        : { tipo: "erro", texto: resultado.erro },
    );
  };

  const semCadastro = hidratado && (clientes.length === 0 || servicos.length === 0);

  return (
    <Pagina>
      <Titulo>{rotulos.agenda}</Titulo>
      <ResumoHoje>
        {hidratado
          ? `Hoje: ${resumoHoje.pendentes} pendente${resumoHoje.pendentes === 1 ? "" : "s"} e ${formatarMoeda(resumoHoje.recebido)} recebidos.`
          : "Carregando..."}
      </ResumoHoje>

      <Painel>
        <TituloPainel>Novo agendamento</TituloPainel>
        {semCadastro ? (
          <Vazio>
            Para agendar, cadastre antes pelo menos um registro em{" "}
            <Link href="/clientes">{rotulos.cliente.plural}</Link> e em{" "}
            <Link href="/servicos">{rotulos.servico.plural}</Link>.
          </Vazio>
        ) : (
          <Formulario onSubmit={salvar} noValidate>
            <Campo>
              {rotulos.cliente.singular}
              <Select value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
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
            <Campo>
              Data
              <Input
                value={data}
                onChange={(e) => setData(mascararData(e.target.value))}
                inputMode="numeric"
                placeholder="10/11/2026"
                maxLength={10}
              />
            </Campo>
            <Campo>
              Hora
              <Input
                value={hora}
                onChange={(e) => setHora(mascararHora(e.target.value))}
                inputMode="numeric"
                placeholder="14:30"
                maxLength={5}
              />
            </Campo>
            <CampoCheck>
              <input type="checkbox" checked={recorrente} onChange={(e) => setRecorrente(e.target.checked)} />
              Horário fixo (repetir)
            </CampoCheck>
            {recorrente && (
              <>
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
              </>
            )}
            <Botao type="submit">{recorrente ? "Agendar série" : "Agendar"}</Botao>
          </Formulario>
        )}
        {erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}
        {aviso && <Mensagem $tipo="info" role="status">{aviso}</Mensagem>}
      </Painel>

      <BarraLista>
        <Filtros role="group" aria-label="Filtrar por status">
          {FILTROS.map(({ valor, rotulo }) => (
            <Aba key={valor} $ativa={filtro === valor} aria-pressed={filtro === valor} onClick={() => mudarFiltro(valor)}>
              {rotulo}
            </Aba>
          ))}
        </Filtros>
        {hidratado && totalCancelados > 0 && !confirmandoExclusao && (
          <Botao $variante="perigo" $pequeno onClick={() => setConfirmandoExclusao(true)}>
            Excluir cancelados ({totalCancelados})
          </Botao>
        )}
      </BarraLista>

      {confirmandoExclusao && totalCancelados > 0 && (
        <Confirmacao role="alertdialog" aria-labelledby="texto-confirmacao">
          <TextoConfirmacao id="texto-confirmacao">
            {totalCancelados === 1
              ? "Excluir 1 agendamento cancelado?"
              : `Excluir ${totalCancelados} agendamentos cancelados?`}{" "}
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

      {retornoLista && (
        <MensagemLista $tipo={retornoLista.tipo} role={retornoLista.tipo === "erro" ? "alert" : "status"}>
          {retornoLista.texto}
        </MensagemLista>
      )}

      {!hidratado ? null : visiveis.length === 0 ? (
        <Vazio>Nenhum agendamento nesta lista.</Vazio>
      ) : (
        <Lista>
          {visiveis.map((a) => {
            const cliente = clientePorId.get(a.clienteId);
            const servico = servicoPorId.get(a.servicoId);
            return (
              <ItemLista key={a.id}>
                <Info>
                  <Destaque>{formatarDataHora(a.dataHora)}</Destaque>
                  <span>{cliente?.nome ?? "(removido)"} - {servico?.nome ?? "(removido)"}</span>
                  <Suave>
                    {servico ? `${servico.duracaoMinutos} min, ${formatarMoeda(servico.preco)}` : ""}
                  </Suave>
                  {a.recorrente && a.frequencia && (
                    <Suave>Horário fixo: {ROTULOS_FREQUENCIA[a.frequencia]}</Suave>
                  )}
                </Info>
                <Acoes>
                  <Selo status={a.status} />
                  {a.status === "pendente" && (
                    <>
                      <Botao $pequeno onClick={() => atualizarStatus(a.id, "concluido")}>Concluir</Botao>
                      <Botao $variante="neutro" $pequeno onClick={() => atualizarStatus(a.id, "cancelado")}>
                        Cancelar
                      </Botao>
                      {a.serieId && (
                        <Botao $variante="neutro" $pequeno onClick={() => cancelarAPartirDe(a.id)}>
                          Cancelar daqui em diante
                        </Botao>
                      )}
                    </>
                  )}
                  <Botao $variante="perigo" $pequeno onClick={() => removerAgendamento(a.id)}>Excluir</Botao>
                </Acoes>
              </ItemLista>
            );
          })}
        </Lista>
      )}
    </Pagina>
  );
}
