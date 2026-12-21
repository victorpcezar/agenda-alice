"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import ConfirmacaoModal from "@/components/feedback/ConfirmacaoModal";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import {
  dataBRParaISO,
  dataRelativaCampo,
  ehDataHoraPassada,
  formatarDataBR,
  formatarMoeda,
  horaBRValida,
  horaFinalEstimada,
  mascararHoraBR,
  montarDataHoraISO,
} from "@/lib/format";
import {
  ehFrequencia,
  OCORRENCIAS_PADRAO,
  OPCOES_FREQUENCIA,
  OPCOES_OCORRENCIAS,
} from "@/lib/recorrencia";
import type { Frequencia, RegraRecorrencia } from "@/lib/tipos";
import {
  AcoesFormulario,
  Botao,
  Campo,
  CampoCheck,
  Descricao,
  Formulario,
  Input,
  LegendaAtalhos,
  Mensagem,
  Pagina,
  Painel,
  Select,
  Titulo,
  TituloPainel,
} from "@/styles/primitives/ui";
import { notificar } from "@/lib/notificacoes";

import { duracaoEfetivaMinutos, horariosOcupados } from "@/lib/conflitos";
import { ocupacaoNaEdicao, preverConflitos } from "@/lib/disponibilidade";
import { resumoClientes } from "@/lib/listas";
import CadastroCliente from "@/components/cadastros/CadastroCliente";
import CadastroServico from "@/components/cadastros/CadastroServico";
import Autocomplete from "@/components/listas/Autocomplete";
import Data from "@/components/listas/Data";
import { Grade, DataComHoje } from "@/styles/pages/agenda";

interface AcaoConfirmada {
  titulo: string;
  descricao?: string;
  confirmarTexto: string;
  executar: () => void;
}

export default function FormularioAgendamento() {
  const router = useRouter();
  const {
    hidratado,
    clientes,
    servicos,
    versoesServicos,
    agendamentos,
    clientePorId,
    servicoPorId,
    agendar,
    editarAgendamento,
    atualizarStatus,
    removerAgendamento,
  } = useAgenda();
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [clienteId, setClienteId] = useState("");
  const [servicoId, setServicoId] = useState("");

  const [dataTexto, setDataTexto] = useState(
    formatarDataBR(dataRelativaCampo(0)),
  );
  const data = dataBRParaISO(dataTexto);
  const [hora, setHora] = useState("");
  const [recorrente, setRecorrente] = useState(false);
  const [frequencia, setFrequencia] = useState<Frequencia>("semanal");
  const [ocorrencias, setOcorrencias] = useState(String(OCORRENCIAS_PADRAO));
  const [erro, setErro] = useState<string | null>(null);
  const [cadastro, mostrar] = useState<"cliente" | "servico" | null>(null);
  const [tentou, tentar] = useState(false);
  const [buscandoEdicao, setBuscandoEdicao] = useState(true);
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);

  useEffect(() => {
    if (!hidratado || !buscandoEdicao) return;
    const clienteInicial = new URLSearchParams(window.location.search).get(
      "cliente",
    );
    if (clienteInicial && clientes.some((c) => c.id === clienteInicial))
      setClienteId(clienteInicial);
    const id = new URLSearchParams(window.location.search).get("editar");
    if (id) {
      const alvo = agendamentos.find(
        (a) => a.id === id && a.status === "pendente",
      );
      if (alvo) {
        setEditandoId(alvo.id);
        setClienteId(alvo.clienteId);
        setServicoId(alvo.servicoId);

        setDataTexto(formatarDataBR(alvo.dataHora.slice(0, 10)));
        setHora(alvo.dataHora.slice(11, 16));
        setRecorrente(alvo.recorrente === true);
        setFrequencia(alvo.frequencia ?? "semanal");
        setOcorrencias(
          String(
            alvo.recorrente
              ? Math.max(
                  1,
                  agendamentos.filter(
                    (a) =>
                      alvo.serieId &&
                      a.serieId === alvo.serieId &&
                      a.status === "pendente" &&
                      a.dataHora >= alvo.dataHora,
                  ).length,
                )
              : OCORRENCIAS_PADRAO,
          ),
        );
      } else
        setErro("Este agendamento não foi encontrado ou não está pendente.");
    }
    setBuscandoEdicao(false);
  }, [hidratado, agendamentos, clientes, buscandoEdicao]);

  const dataHora = useMemo(() => montarDataHoraISO(data, hora), [data, hora]);
  const horarioPassado = !!dataHora && ehDataHoraPassada(dataHora);
  const cliente = clientePorId.get(clienteId);
  const servico = servicoPorId.get(servicoId);
  const opcoesOcorrencias = useMemo(() => {
    const atual = Number(ocorrencias);
    return OPCOES_OCORRENCIAS.includes(atual)
      ? OPCOES_OCORRENCIAS
      : [...OPCOES_OCORRENCIAS, atual].sort((a, b) => a - b);
  }, [ocorrencias]);

  const resumos = useMemo(
    () => resumoClientes(agendamentos, servicoPorId),
    [agendamentos, servicoPorId],
  );
  const duracao = duracaoEfetivaMinutos(servico ?? {});
  const intervalos = useMemo(
    () => ocupacaoNaEdicao(agendamentos, versoesServicos, editandoId),
    [agendamentos, versoesServicos, editandoId],
  );
  const ocupados = useMemo(
    () => horariosOcupados(data, config.horariosRapidos, duracao, intervalos),
    [data, duracao, intervalos],
  );
  const { conflitos, bloqueado } = preverConflitos({
    dataHora,
    frequencia: recorrente ? frequencia : undefined,
    ocorrencias: Number(ocorrencias),
    duracao,
    intervalos,
    editando: !!editandoId,
  });
  const horaErro = bloqueado
    ? "Já existe um atendimento pendente nesse horário."
    : horarioPassado
      ? "Escolha um horário futuro."
      : tentou && !horaBRValida(hora)
        ? "Informe um horário de 00:00 a 23:59."
        : "";
  const dataErro = !data && (tentou || dataTexto.length === 10);
  const salvar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    tentar(true);
    const form = event.currentTarget;
    requestAnimationFrame(() =>
      form
        .querySelector('[aria-invalid="true"]')
        ?.scrollIntoView({ block: "center" }),
    );
    setErro(null);
    if (bloqueado) {
      notificar.erro(horaErro);
      return;
    }
    if (!clienteId || !servicoId) {
      notificar.erro("Escolha a cliente e o serviço para salvar.");
      return;
    }
    if (!dataHora) {
      notificar.erro("Confira a data e o horário.");
      return;
    }
    if (horarioPassado) {
      notificar.erro("Escolha um horário futuro.");
      return;
    }

    if (editandoId) {
      const regra: RegraRecorrencia = recorrente
        ? { recorrente: true, frequencia, ocorrencias: Number(ocorrencias) }
        : { recorrente: false };
      const resultado = editarAgendamento(editandoId, {
        clienteId,
        servicoId,
        dataHora,
        recorrencia: regra,
      });
      if (!resultado.ok) {
        if (!horaErro) setErro(resultado.erro);
        notificar.erro(resultado.erro);
        return;
      }
    } else {
      const resultado = agendar(
        {
          clienteId,
          servicoId,
          dataHora,
          ...(recorrente ? { recorrente: true, frequencia } : {}),
        },
        recorrente ? Number(ocorrencias) : 1,
      );
      if (!resultado.ok) {
        if (!horaErro) setErro(resultado.erro);
        notificar.erro(resultado.erro);
        return;
      }
    }
    router.push(`/?data=${encodeURIComponent(dataHora.slice(0, 10))}`);
  };

  const excluirEditado = () => {
    if (!editandoId) return;
    const pertenceASerie = !!agendamentos.find((a) => a.id === editandoId)
      ?.serieId;
    setConfirmacao({
      titulo: pertenceASerie
        ? "Excluir só este atendimento?"
        : "Excluir agendamento?",
      descricao: pertenceASerie
        ? "Os próximos da série continuam agendados."
        : "Esta ação não pode ser desfeita.",
      confirmarTexto: pertenceASerie ? "Sim, excluir este" : "Sim, excluir",
      executar: () => {
        removerAgendamento(editandoId);
        router.push("/");
      },
    });
  };

  if (buscandoEdicao)
    return (
      <Pagina>
        <Titulo>Novo agendamento</Titulo>
      </Pagina>
    );
  return (
    <Pagina>
      <Titulo>{editandoId ? "Editar agendamento" : "Novo agendamento"}</Titulo>
      <Descricao>
        Preencha os dados do atendimento. Campos com asterisco são obrigatórios.
      </Descricao>
      <Painel>
        <TituloPainel>
          {cadastro === "cliente"
            ? "Nova cliente"
            : cadastro === "servico"
              ? "Novo serviço"
              : editandoId
                ? "Dados do atendimento"
                : "Quem e quando"}
        </TituloPainel>
        {cadastro === "cliente" ? (
          <CadastroCliente
            salvo={(c) => {
              setClienteId(c.id);
              mostrar(null);
            }}
            voltar={() => mostrar(null)}
          />
        ) : cadastro === "servico" ? (
          <CadastroServico
            salvo={(s) => {
              setServicoId(s.id);
              mostrar(null);
            }}
            voltar={() => mostrar(null)}
          />
        ) : null}
        <div hidden={!!cadastro}>
          <Formulario
            $topo
            $colunas={2}
            onSubmit={salvar}
            onChange={() => setErro(null)}
            noValidate
          >
            <Autocomplete
              rotulo="Cliente"
              itens={clientes}
              valor={cliente}
              alterar={setClienteId}
              erro={tentou && !cliente}
              novo={() => mostrar("cliente")}
              detalhe={(c) => {
                const ultima = resumos.get(c.id)?.ultima;
                return [
                  c.telefone,
                  ultima
                    ? "Última visita " + formatarDataBR(ultima)
                    : "Sem visitas",
                ]
                  .filter(Boolean)
                  .join(" · ");
              }}
            />
            <Autocomplete
              rotulo="Serviço"
              itens={servicos}
              valor={servico}
              alterar={setServicoId}
              erro={tentou && !servico}
              novo={!servicos.length ? () => mostrar("servico") : undefined}
              detalhe={(s) =>
                duracaoEfetivaMinutos(s) + " min · " + formatarMoeda(s.preco)
              }
            />
            <Campo as="div">
              Data *
              <DataComHoje>
                <Data
                  texto={dataTexto}
                  erro={dataErro}
                  alterar={(t) => {
                    setDataTexto(t);
                    setErro(null);
                  }}
                />
                <button
                  type="button"
                  onClick={() =>
                    setDataTexto(formatarDataBR(dataRelativaCampo(0)))
                  }
                >
                  Hoje
                </button>
              </DataComHoje>
              {dataErro && (
                <Mensagem $tipo="erro" role="alert">
                  Informe uma data válida em dd/mm/aaaa.
                </Mensagem>
              )}
            </Campo>
            <Campo>
              Horário (24 horas) *
              <Input
                inputMode="numeric"
                maxLength={5}
                placeholder="hh:mm"
                aria-label="Horário em 24 horas"
                aria-invalid={!!horaErro}
                $erro={!!horaErro}
                value={hora}
                onChange={(e) => {
                  setHora(mascararHoraBR(e.target.value));
                  setErro(null);
                }}
              />
              {horaErro && (
                <Mensagem $tipo="erro" role="alert">
                  {horaErro}
                </Mensagem>
              )}
            </Campo>
            {data && (
              <Grade>
                <strong>Horários em {formatarDataBR(data)}</strong>
                <small>
                  {" "}
                  · {duracao} min{!servico && " (duração padrão)"}
                </small>
                <div>
                  {config.horariosRapidos.map((h) => {
                    const ocupado = ocupados.has(h);
                    const passou = ehDataHoraPassada(data + "T" + h);
                    return (
                      <button
                        key={h}
                        type="button"
                        disabled={
                          passou || (ocupado && !config.permitirSobreposicao)
                        }
                        aria-pressed={hora === h}
                        onClick={() => {
                          setHora(h);
                          setErro(null);
                        }}
                      >
                        {h}
                        <small>
                          {ocupado ? "Ocupado" : passou ? "Passou" : "Livre"}
                        </small>
                      </button>
                    );
                  })}
                </div>
              </Grade>
            )}
            <CampoCheck>
              <input
                type="checkbox"
                checked={recorrente}
                onChange={(e) => setRecorrente(e.target.checked)}
              />{" "}
              Repetir este horário
            </CampoCheck>
            {recorrente && (
              <>
                <Campo>
                  Frequência
                  <Select
                    value={frequencia}
                    onChange={(e) => {
                      if (ehFrequencia(e.target.value))
                        setFrequencia(e.target.value);
                    }}
                  >
                    {OPCOES_FREQUENCIA.map((o) => (
                      <option key={o.valor} value={o.valor}>
                        {o.rotulo}
                      </option>
                    ))}
                  </Select>
                </Campo>
                <Campo>
                  Quantidade
                  <Select
                    value={ocorrencias}
                    onChange={(e) => setOcorrencias(e.target.value)}
                  >
                    {opcoesOcorrencias.map((n) => (
                      <option key={n} value={n}>
                        {n} atendimentos
                      </option>
                    ))}
                  </Select>
                </Campo>
              </>
            )}
            {cliente && servico && dataHora && (
              <LegendaAtalhos>
                {cliente.nome} · {servico.nome} · {formatarMoeda(servico.preco)}
                · {formatarDataBR(data)} · {hora}–
                {horaFinalEstimada(dataHora, duracao)}
              </LegendaAtalhos>
            )}
            {erro && (
              <Mensagem $tipo="erro" role="alert">
                {erro}
              </Mensagem>
            )}
            {conflitos.length > 0 && !bloqueado && (
              <Mensagem $tipo="info" role="status">
                {config.permitirSobreposicao
                  ? "Há sobreposição de horários em "
                  : "Horários ocupados que serão pulados em "}
                {conflitos.map(formatarDataBR).join(", ")}.
              </Mensagem>
            )}
            <AcoesFormulario>
              {bloqueado && (
                <Mensagem id="motivo-conflito" $tipo="erro">
                  Escolha um horário livre para salvar. {horaErro}
                </Mensagem>
              )}
              <Botao
                type="submit"
                disabled={bloqueado}
                aria-describedby={bloqueado ? "motivo-conflito" : undefined}
              >
                {editandoId ? "Salvar alterações" : "Salvar agendamento"}
              </Botao>
              {editandoId && (
                <>
                  <Botao
                    type="button"
                    $variante="perigo"
                    onClick={() =>
                      setConfirmacao({
                        titulo: "Cancelar agendamento?",
                        descricao: "Este horário será marcado como cancelado.",
                        confirmarTexto: "Sim, cancelar",
                        executar: () => {
                          atualizarStatus(editandoId, "cancelado");
                          router.push("/");
                        },
                      })
                    }
                  >
                    Cancelar agendamento
                  </Botao>
                  <Botao
                    type="button"
                    $variante="perigoForte"
                    onClick={excluirEditado}
                  >
                    Excluir agendamento
                  </Botao>
                </>
              )}
              <Link href="/">Voltar para agendamentos</Link>
            </AcoesFormulario>
          </Formulario>
        </div>
      </Painel>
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
  );
}
