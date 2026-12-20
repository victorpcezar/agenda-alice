"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import ConfirmacaoModal from "@/components/ConfirmacaoModal";
import { config } from "@/config/app";
import { useAgenda } from "@/context/AgendaProvider";
import { dataBRParaISO, dataRelativaCampo, ehDataHoraPassada, formatarDataBR, formatarMoeda, horaBRValida, mascararDataBR, mascararHoraBR, montarDataHoraISO } from "@/lib/format";
import { ehFrequencia, OCORRENCIAS_PADRAO, OPCOES_FREQUENCIA, OPCOES_OCORRENCIAS } from "@/lib/recorrencia";
import type { Frequencia, RegraRecorrencia } from "@/lib/tipos";
import { AcoesFormulario, Botao, Campo, CampoCheck, Descricao, Formulario, Input, LegendaAtalhos, Mensagem, Pagina, Painel, Select, Titulo, TituloPainel } from "@/styles/ui";
import { notificar } from "@/lib/notificacoes";

interface AcaoConfirmada { titulo: string; descricao?: string; confirmarTexto: string; executar: () => void }

export default function FormularioAgendamento() {
  const router = useRouter();
  const { hidratado, clientes, servicos, agendamentos, adicionarCliente, adicionarServico, agendar, editarAgendamento, atualizarStatus, removerAgendamento } = useAgenda();
  const [editandoId, setEditandoId] = useState<string | null>(null);
  const [clienteId, setClienteId] = useState("");
  const [servicoId, setServicoId] = useState("");
  const [data, setData] = useState(dataRelativaCampo(0));
  const [dataTexto, setDataTexto] = useState(formatarDataBR(dataRelativaCampo(0)));
  const [hora, setHora] = useState("");
  const [recorrente, setRecorrente] = useState(false);
  const [frequencia, setFrequencia] = useState<Frequencia>("semanal");
  const [ocorrencias, setOcorrencias] = useState(String(OCORRENCIAS_PADRAO));
  const [erro, setErro] = useState<string | null>(null);
  const [nomeRapido, setNomeRapido] = useState("");
  const [servicoRapido, setServicoRapido] = useState("");
  const [precoRapido, setPrecoRapido] = useState("");
  const [duracaoRapida, setDuracaoRapida] = useState("60");
  const [campoRapidoErro, setCampoRapidoErro] = useState<"cliente" | "servico" | "preco" | "duracao" | null>(null);
  const [buscandoEdicao, setBuscandoEdicao] = useState(true);
  const [confirmacao, setConfirmacao] = useState<AcaoConfirmada | null>(null);

  useEffect(() => {
    if (!hidratado) return;
    const id = new URLSearchParams(window.location.search).get("editar");
    if (id) {
      const alvo = agendamentos.find((a) => a.id === id && a.status === "pendente");
      if (alvo) {
        setEditandoId(alvo.id);
        setClienteId(alvo.clienteId);
        setServicoId(alvo.servicoId);
        setData(alvo.dataHora.slice(0, 10));
        setDataTexto(formatarDataBR(alvo.dataHora.slice(0, 10)));
        setHora(alvo.dataHora.slice(11, 16));
        setRecorrente(alvo.recorrente === true);
        setFrequencia(alvo.frequencia ?? "semanal");
        setOcorrencias(String(alvo.recorrente ? Math.max(1, agendamentos.filter(a => alvo.serieId && a.serieId === alvo.serieId && a.status === "pendente" && a.dataHora >= alvo.dataHora).length) : OCORRENCIAS_PADRAO));
      } else setErro("Este agendamento não foi encontrado ou não está pendente.");
    }
    setBuscandoEdicao(false);
  }, [hidratado, agendamentos]);

  const dataHora = useMemo(() => montarDataHoraISO(data, hora), [data, hora]);
  const horarioPassado = !!dataHora && ehDataHoraPassada(dataHora);
  const cliente = clientes.find((c) => c.id === clienteId);
  const servico = servicos.find((s) => s.id === servicoId);
  const opcoesOcorrencias = useMemo(() => {
    const atual = Number(ocorrencias);
    return OPCOES_OCORRENCIAS.includes(atual) ? OPCOES_OCORRENCIAS : [...OPCOES_OCORRENCIAS, atual].sort((a, b) => a - b);
  }, [ocorrencias]);

  const adicionarClienteRapido = () => {
    if (!nomeRapido.trim()) { setErro("Informe o nome da cliente."); setCampoRapidoErro("cliente"); notificar.erro("Informe o nome da cliente."); return; }
    const novo = adicionarCliente({ nome: nomeRapido.trim() });
    setClienteId(novo.id);
    setNomeRapido("");
    setErro(null);
  };

  const adicionarServicoRapido = () => {
    const preco = Number(precoRapido.replace(",", "."));
    const duracaoMinutos = Number(duracaoRapida);
    if (!servicoRapido.trim()) { setErro("Informe o nome do serviço."); setCampoRapidoErro("servico"); notificar.erro("Informe o nome do serviço."); return; }
    if (!Number.isFinite(preco) || preco <= 0) { setErro("Informe um preço válido para o serviço."); setCampoRapidoErro("preco"); notificar.erro("Informe um preço válido para o serviço."); return; }
    if (!Number.isInteger(duracaoMinutos) || duracaoMinutos < 5 || duracaoMinutos > 480) { setErro("Informe a duração entre 5 e 480 minutos."); setCampoRapidoErro("duracao"); notificar.erro("Informe a duração entre 5 e 480 minutos."); return; }
    const novo = adicionarServico({ nome: servicoRapido.trim(), preco, duracaoMinutos });
    setServicoId(novo.id);
    setServicoRapido("");
    setPrecoRapido("");
    setErro(null);
  };

  const salvar = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!clienteId || !servicoId) { setErro("Escolha uma cliente e um serviço."); notificar.erro("Escolha a cliente e o serviço para salvar."); return; }
    if (!dataHora) { setErro("Confira a data e o horário."); notificar.erro("Confira a data e o horário."); return; }
    if (horarioPassado) { setErro("Escolha um horário futuro."); notificar.erro("Escolha um horário futuro."); return; }

    if (editandoId) {
      const regra: RegraRecorrencia = recorrente
        ? { recorrente: true, frequencia, ocorrencias: Number(ocorrencias) }
        : { recorrente: false };
      const resultado = editarAgendamento(editandoId, { clienteId, servicoId, dataHora, ...(regra ? { recorrencia: regra } : {}) });
      if (!resultado.ok) { setErro(resultado.erro); notificar.erro(resultado.erro); return; }
    } else {
      const resultado = agendar({ clienteId, servicoId, dataHora, ...(recorrente ? { recorrente: true, frequencia } : {}) }, recorrente ? Number(ocorrencias) : 1);
      if (!resultado.ok) { setErro(resultado.erro); notificar.erro(resultado.erro); return; }
    }
    router.push(`/?data=${encodeURIComponent(dataHora.slice(0, 10))}`);
  };

  const mensagemBloqueio = !clienteId || !servicoId
    ? "Escolha a cliente e o serviço para salvar."
    : !horaBRValida(hora)
      ? "Horário inválido. Informe um horário entre 00:00 e 23:59."
      : !data
        ? "Informe uma data válida."
        : null;

  const excluirEditado = () => {
    if (!editandoId) return;
    const pertenceASerie = !!agendamentos.find(a => a.id === editandoId)?.serieId;
    setConfirmacao({
      titulo: pertenceASerie ? "Excluir só este atendimento?" : "Excluir agendamento?",
      descricao: pertenceASerie ? "Os próximos da série continuam agendados." : "Esta ação não pode ser desfeita.",
      confirmarTexto: pertenceASerie ? "Sim, excluir este" : "Sim, excluir",
      executar: () => { removerAgendamento(editandoId); router.push("/"); },
    });
  };

  if (buscandoEdicao) return <Pagina><Titulo>Novo agendamento</Titulo></Pagina>;
  return <Pagina>
    <Titulo>{editandoId ? "Editar agendamento" : "Novo agendamento"}</Titulo>
    <Descricao>Preencha os dados do atendimento. Campos com asterisco são obrigatórios.</Descricao>
    <Painel>
      <TituloPainel>{editandoId ? "Dados do atendimento" : "Quem e quando"}</TituloPainel>
      <Formulario $topo $colunas={2} onSubmit={salvar} noValidate>
        {clientes.length > 0 ? <Campo>{config.rotulos.cliente.singular} *
          <Select required value={clienteId} onChange={e => setClienteId(e.target.value)}><option value="">Selecione a cliente</option>{clientes.map(c => <option key={c.id} value={c.id}>{c.nome}</option>)}</Select>
        </Campo> : <Campo>{config.rotulos.cliente.singular} *
          <Input $erro={campoRapidoErro === "cliente"} aria-invalid={campoRapidoErro === "cliente"} autoComplete="name" value={nomeRapido} onChange={e => { setNomeRapido(e.target.value); if (campoRapidoErro === "cliente") setCampoRapidoErro(null); }} placeholder="Nome da cliente" />
          <Botao type="button" $variante="neutro" onClick={adicionarClienteRapido}>Cadastrar cliente</Botao>
        </Campo>}
        {servicos.length > 0 ? <Campo>{config.rotulos.servico.singular} *
          <Select required value={servicoId} onChange={e => setServicoId(e.target.value)}><option value="">Selecione o serviço</option>{servicos.map(s => <option key={s.id} value={s.id}>{s.nome} · {formatarMoeda(s.preco)}</option>)}</Select>
        </Campo> : <Campo>{config.rotulos.servico.singular} *
          <Input $erro={campoRapidoErro === "servico"} aria-invalid={campoRapidoErro === "servico"} value={servicoRapido} onChange={e => { setServicoRapido(e.target.value); if (campoRapidoErro === "servico") setCampoRapidoErro(null); }} placeholder="Nome do serviço" />
          <Input $erro={campoRapidoErro === "preco"} aria-invalid={campoRapidoErro === "preco"} value={precoRapido} onChange={e => { setPrecoRapido(e.target.value); if (campoRapidoErro === "preco") setCampoRapidoErro(null); }} inputMode="decimal" placeholder="Preço em reais" aria-label="Preço do serviço" />
          <Input $erro={campoRapidoErro === "duracao"} aria-invalid={campoRapidoErro === "duracao"} value={duracaoRapida} onChange={e => { setDuracaoRapida(e.target.value); if (campoRapidoErro === "duracao") setCampoRapidoErro(null); }} type="number" min="5" max="480" step="5" placeholder="Duração em minutos" aria-label="Duração em minutos" />
          <Botao type="button" $variante="neutro" onClick={adicionarServicoRapido}>Cadastrar serviço</Botao>
        </Campo>}
        <Campo>Data *
          <Input type="text" inputMode="numeric" maxLength={10} placeholder="DD/MM/AAAA" aria-label="Data no formato dia, mês e ano" value={dataTexto} onChange={e => {
            const texto = mascararDataBR(e.target.value);
            setDataTexto(texto);
            setData(dataBRParaISO(texto));
          }} />
          <Botao type="button" $variante="neutro" onClick={() => {
            const hoje = dataRelativaCampo(0);
            setData(hoje);
            setDataTexto(formatarDataBR(hoje));
          }}>Hoje</Botao>
        </Campo>
        <Campo>Horário (24 horas) *<Input type="text" inputMode="numeric" maxLength={5} placeholder="HH:MM" aria-label="Horário no formato 24 horas, horas e minutos" value={hora} onChange={e => setHora(mascararHoraBR(e.target.value))} /></Campo>
        <CampoCheck><input type="checkbox" checked={recorrente} onChange={e => setRecorrente(e.target.checked)} /> Repetir este horário</CampoCheck>
        {recorrente && <>
          <Campo>Frequência<Select value={frequencia} onChange={e => { if (ehFrequencia(e.target.value)) setFrequencia(e.target.value); }}>{OPCOES_FREQUENCIA.map(o => <option key={o.valor} value={o.valor}>{o.rotulo}</option>)}</Select></Campo>
          <Campo>Quantidade<Select value={ocorrencias} onChange={e => setOcorrencias(e.target.value)}>{opcoesOcorrencias.map(n => <option key={n} value={n}>{n} atendimentos</option>)}</Select></Campo>
        </>}
        {cliente && servico && dataHora && <LegendaAtalhos>{cliente.nome} · {servico.nome} · {formatarMoeda(servico.preco)}{servico.duracaoMinutos ? ` · ${servico.duracaoMinutos} min` : ""}</LegendaAtalhos>}
        {erro && <Mensagem $tipo="erro" role="alert">{erro}</Mensagem>}
        {horarioPassado && <Mensagem $tipo="erro" role="alert">Esse horário já passou. Escolha outro.</Mensagem>}
        {!horarioPassado && mensagemBloqueio && <Mensagem $tipo="info" role="status">{mensagemBloqueio}</Mensagem>}
        <AcoesFormulario>
          <Botao type="submit" disabled={!clienteId || !servicoId || !horaBRValida(hora) || !data || horarioPassado}>{editandoId ? "Salvar alterações" : "Salvar agendamento"}</Botao>
          {editandoId && <>
            <Botao type="button" $variante="perigo" onClick={() => setConfirmacao({ titulo: "Cancelar agendamento?", descricao: "Este horário será marcado como cancelado.", confirmarTexto: "Sim, cancelar", executar: () => { atualizarStatus(editandoId, "cancelado"); router.push("/"); } })}>Cancelar agendamento</Botao>
            <Botao type="button" $variante="perigoForte" onClick={excluirEditado}>Excluir agendamento</Botao>
          </>}
          <Link href="/">Voltar para agendamentos</Link>
        </AcoesFormulario>
      </Formulario>
    </Painel>
    {confirmacao && <ConfirmacaoModal {...confirmacao} onConfirmar={() => { const executar = confirmacao.executar; setConfirmacao(null); executar(); }} onVoltar={() => setConfirmacao(null)} />}
  </Pagina>;
}
