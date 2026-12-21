"use client";

import { atualizarServico, catalogo, idBase } from "@/lib/servicos";
import {
  useEffect,
  useRef,
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { config } from "@/config/app";
import { useLocalStorage } from "@/context/useLocalStorage";
import { formatarDataCurta, validarDataHoraAgendamento } from "@/lib/format";
import {
  ehListaAgendamentos,
  ehListaClientes,
  ehListaServicos,
} from "@/lib/guards";
import {
  duracaoEfetivaMinutos,
  intervalosOcupados,
  MS_POR_MINUTO,
  sobrepoe,
} from "@/lib/conflitos";
import { gerarId } from "@/lib/id";
import { indexarPorId } from "@/lib/indice";
import { notificar, type DetalhesAgendamento } from "@/lib/notificacoes";
import { gerarDatas, LIMITE_OCORRENCIAS } from "@/lib/recorrencia";
import { planejarEdicao } from "@/lib/serie";
import type {
  Agendamento,
  Cliente,
  DadosEdicaoAgendamento,
  NovoAgendamento,
  NovoCliente,
  NovoServico,
  Resultado,
  Servico,
  StatusAgendamento,
} from "@/lib/tipos";

const SERVICOS_INICIAIS: Servico[] = [...config.servicosIniciais];
const { cliente: rotuloCliente, servico: rotuloServico } = config.rotulos;

interface AgendaContexto {
  hidratado: boolean;
  servicos: Servico[];
  versoesServicos: Servico[];
  clientes: Cliente[];
  agendamentos: Agendamento[];
  clientePorId: ReadonlyMap<string, Cliente>;
  servicoPorId: ReadonlyMap<string, Servico>;
  erroPersistencia: string | null;
  restaurarDados: (dados: {
    clientes: Cliente[];
    servicos: Servico[];
    agendamentos: Agendamento[];
  }) => void;
  adicionarServico: (dados: NovoServico) => Servico;
  editarServico: (id: string, dados: NovoServico) => Servico;
  removerServico: (id: string) => Resultado;
  adicionarCliente: (dados: NovoCliente) => Cliente;
  editarCliente: (id: string, dados: NovoCliente) => Cliente;
  removerCliente: (id: string) => Resultado;
  /** `ocorrencias` só vale para horários fixos (recorrente + frequencia). */
  agendar: (dados: NovoAgendamento, ocorrencias?: number) => Resultado;
  /**
   * Altera cliente, serviço, data/hora e (opcionalmente) a recorrência de um agendamento pendente,
   * validando conflito de horário. Mudar a recorrência recria as ocorrências futuras da série, sem duplicar.
   */
  editarAgendamento: (id: string, dados: DadosEdicaoAgendamento) => Resultado;
  atualizarStatus: (id: string, status: StatusAgendamento) => void;
  /** Cancela este agendamento e, se for de uma série, os próximos ainda pendentes. */
  cancelarAPartirDe: (id: string) => void;
  removerAgendamento: (id: string) => void;
  removerAPartirDe: (id: string) => number;
  /** Exclui de uma vez todos os agendamentos com status "cancelado". */
  removerCancelados: () => Resultado;
}

const AgendaCtx = createContext<AgendaContexto | null>(null);

const falha = (erro: string): Resultado => ({ ok: false, erro });

export function AgendaProvider({ children }: { children: ReactNode }) {
  const prefixo = config.prefixoStorage;

  const [versoesServicos, setServicos, servicosOk, erroServicos] =
    useLocalStorage<Servico[]>(
      `${prefixo}:servicos`,
      SERVICOS_INICIAIS,
      ehListaServicos,
    );
  const [clientes, setClientes, clientesOk, erroClientes] = useLocalStorage<
    Cliente[]
  >(`${prefixo}:clientes`, [], ehListaClientes);
  const [agendamentos, setAgendamentos, agendamentosOk, erroAgendamentos] =
    useLocalStorage<Agendamento[]>(
      `${prefixo}:agendamentos`,
      [],
      ehListaAgendamentos,
    );
  const clientePorId = useMemo(() => indexarPorId(clientes), [clientes]);
  const servicos = useMemo(() => catalogo(versoesServicos), [versoesServicos]);
  const servicoPorId = useMemo(
    () => indexarPorId(versoesServicos),
    [versoesServicos],
  );
  const restaurarDados = (dados: {
    clientes: Cliente[];
    servicos: Servico[];
    agendamentos: Agendamento[];
  }): void => {
    setClientes(dados.clientes);
    setServicos(dados.servicos);
    setAgendamentos(dados.agendamentos);
  };

  // Dados legíveis de um agendamento para as notificações.
  const detalhesDe = (a: Agendamento): DetalhesAgendamento => ({
    cliente: clientePorId.get(a.clienteId)?.nome ?? "(removido)",
    servico: servicoPorId.get(a.servicoId)?.nome ?? "(removido)",
    dataHora: a.dataHora,
  });

  const adicionarServico = (dados: NovoServico): Servico => {
    const novo = { id: gerarId(), ...dados };
    setServicos((prev) => [...prev, novo]);
    notificar.servicoSalvo();
    return novo;
  };

  const editarServico = (id: string, dados: NovoServico) => {
    const atual = servicoPorId.get(id)!;
    const atualizado = atualizarServico(
      atual,
      dados,
      agendamentos.some((a) => a.servicoId === id),
    );
    setServicos((prev) =>
      atualizado.id === id
        ? prev.map((s) => (s.id === id ? atualizado : s))
        : [...prev, atualizado],
    );
    notificar.servicoSalvo();
    return atualizado;
  };

  const removerServico = (id: string): Resultado => {
    if (agendamentos.some((a) => idBase(a.servicoId) === idBase(id))) {
      return falha(
        "Há agendamentos vinculados. Exclua-os antes de remover este item.",
      );
    }
    setServicos((prev) => prev.filter((s) => idBase(s.id) !== idBase(id)));
    notificar.servicoRemovido();
    return { ok: true };
  };

  const adicionarCliente = (dados: NovoCliente): Cliente => {
    const novo = { id: gerarId(), ...dados };
    setClientes((prev) => [...prev, novo]);
    notificar.clienteSalvo();
    return novo;
  };

  const editarCliente = (id: string, dados: NovoCliente) => {
    const atualizada = { ...dados, id };
    setClientes((prev) => prev.map((c) => (c.id === id ? atualizada : c)));
    notificar.clienteSalvo();
    return atualizada;
  };

  const removerCliente = (id: string): Resultado => {
    if (agendamentos.some((a) => a.clienteId === id)) {
      return falha(
        "Há agendamentos vinculados. Exclua-os antes de remover este item.",
      );
    }
    setClientes((prev) => prev.filter((c) => c.id !== id));
    notificar.clienteRemovido();
    return { ok: true };
  };

  const agendar = (dados: NovoAgendamento, ocorrencias = 1): Resultado => {
    const servico = servicoPorId.get(dados.servicoId);
    if (!servico)
      return falha(`Selecione o campo “${rotuloServico.singular}”.`);
    if (!clientePorId.has(dados.clienteId)) {
      return falha(`Selecione o campo “${rotuloCliente.singular}”.`);
    }
    const erroDataHora = validarDataHoraAgendamento(dados.dataHora);
    if (erroDataHora) return falha(erroDataHora);

    const frequencia = dados.recorrente ? dados.frequencia : undefined;
    if (dados.recorrente && !frequencia)
      return falha("Escolha a frequência do horário fixo.");

    const quantidade = Math.min(
      Math.max(Math.trunc(ocorrencias), 1),
      LIMITE_OCORRENCIAS,
    );
    const datas = frequencia
      ? gerarDatas(dados.dataHora, frequencia, quantidade)
      : [dados.dataHora];

    const ocupados = intervalosOcupados(agendamentos, versoesServicos);

    const duracaoMs = duracaoEfetivaMinutos(servico) * MS_POR_MINUTO;
    const serieId = frequencia ? gerarId() : undefined;
    const novos: Agendamento[] = [];
    const puladas: string[] = [];

    for (const dataHora of datas) {
      const inicio = new Date(dataHora).getTime();
      const fim = inicio + duracaoMs;
      const conflito =
        !config.permitirSobreposicao && sobrepoe(inicio, fim, ocupados);
      if (conflito) {
        puladas.push(dataHora);
        continue;
      }

      const novo: Agendamento = {
        id: gerarId(),
        clienteId: dados.clienteId,
        servicoId: dados.servicoId,
        dataHora,
        status: "pendente",
      };
      if (frequencia && serieId) {
        novo.recorrente = true;
        novo.frequencia = frequencia;
        novo.serieId = serieId;
      }
      novos.push(novo);
    }

    if (novos.length === 0) {
      return falha(
        frequencia
          ? "Todos os horários dessa série já estão ocupados."
          : "Já existe um agendamento pendente que ocupa esse horário.",
      );
    }

    setAgendamentos((prev) => [...prev, ...novos]);

    if (!frequencia) {
      notificar.agendamentoCriado(detalhesDe(novos[0]));
      return { ok: true };
    }
    notificar.serieCriada(novos.length, puladas);

    const criados = `${novos.length} agendamentos criados.`;
    return {
      ok: true,
      mensagem:
        puladas.length === 0
          ? criados
          : `${criados} Datas puladas por conflito de horário: ${puladas.map(formatarDataCurta).join(", ")}.`,
    };
  };

  const editarAgendamento = (
    id: string,
    dados: DadosEdicaoAgendamento,
  ): Resultado => {
    const alvo = agendamentos.find((a) => a.id === id);
    if (!alvo) return falha("Agendamento não encontrado.");
    if (alvo.status !== "pendente")
      return falha("Só é possível editar agendamentos pendentes.");

    if (!servicoPorId.has(dados.servicoId))
      return falha(`Selecione o campo “${rotuloServico.singular}”.`);
    if (!clientePorId.has(dados.clienteId)) {
      return falha(`Selecione o campo “${rotuloCliente.singular}”.`);
    }
    const erroDataHora = validarDataHoraAgendamento(dados.dataHora);
    if (erroDataHora) return falha(erroDataHora);

    const { recorrencia, ...campos } = dados;
    const resultado = planejarEdicao({
      alvo,
      campos,
      regra: recorrencia,
      agendamentos,
      servicos: versoesServicos,
      permitirSobreposicao: config.permitirSobreposicao,
      novoId: gerarId,
    });
    if (!resultado.ok) return falha(resultado.erro);

    const { atualizado, novas, idsRemovidos, puladas } = resultado.plano;
    const removidos = new Set(idsRemovidos);
    setAgendamentos((prev) => [
      ...prev
        .filter((a) => !removidos.has(a.id))
        .map((a) => (a.id === id ? atualizado : a)),
      ...novas,
    ]);

    if (recorrencia?.recorrente === true) {
      notificar.serieAtualizada(1 + novas.length, puladas);
    } else if (recorrencia?.recorrente === false && idsRemovidos.length > 0) {
      notificar.recorrenciaRemovida(idsRemovidos.length);
    } else {
      notificar.agendamentoEditado(detalhesDe(atualizado));
    }
    return { ok: true };
  };

  // O toast pode continuar aberto após outras alterações na agenda.
  const agendaAtual = useRef({ agendamentos, versoesServicos });
  useEffect(() => {
    agendaAtual.current = { agendamentos, versoesServicos };
  }, [agendamentos, versoesServicos]);

  function reabrir(
    id: string,
    desfazer?: { concluido: Agendamento; antes: Agendamento[] },
  ) {
    const { agendamentos: agenda, versoesServicos: versoes } =
      agendaAtual.current;
    const alvo = agenda.find((a) => a.id === id);
    if (!alvo || alvo.status === "pendente") return;
    if (desfazer && alvo !== desfazer.concluido) {
      notificar.erro("O agendamento mudou. Confira o status na agenda.");
      return;
    }
    if (!config.permitirSobreposicao) {
      const inicio = new Date(alvo.dataHora).getTime();
      const servico = versoes.find((s) => s.id === alvo.servicoId);
      const fim = inicio + duracaoEfetivaMinutos(servico ?? {}) * MS_POR_MINUTO;
      // Desfazer pode repor um conflito já importado, sem criar novos.
      const anteriores = desfazer && new Set(desfazer.antes);
      const outros = anteriores
        ? agenda.filter((a) => !anteriores.has(a))
        : agenda;
      if (sobrepoe(inicio, fim, intervalosOcupados(outros, versoes, id))) {
        notificar.erro(
          "Não foi possível reabrir. Outro agendamento ocupa esse horário.",
        );
        return;
      }
    }
    setAgendamentos((prev) =>
      prev.map((a) => (a.id === id ? { ...a, status: "pendente" } : a)),
    );
    notificar.agendamentoReaberto();
  }

  const atualizarStatus = (id: string, status: StatusAgendamento): void => {
    if (status === "pendente") return reabrir(id);
    const alvo = agendamentos.find((a) => a.id === id);
    if (!alvo || alvo.status === status) return;
    const atualizado = { ...alvo, status };
    setAgendamentos((prev) => prev.map((a) => (a.id === id ? atualizado : a)));
    if (status === "concluido") {
      notificar.agendamentoConcluido(detalhesDe(alvo), () =>
        reabrir(id, { concluido: atualizado, antes: agendamentos }),
      );
    } else {
      notificar.agendamentoCancelado();
    }
  };

  const cancelarAPartirDe = (id: string): void => {
    setAgendamentos((prev) => {
      const alvo = prev.find((a) => a.id === id);
      if (!alvo) return prev;
      return prev.map((a): Agendamento => {
        const mesmaSerie =
          alvo.serieId !== undefined && a.serieId === alvo.serieId;
        const proximaPendente =
          mesmaSerie && a.status === "pendente" && a.dataHora >= alvo.dataHora;
        return a.id === alvo.id || proximaPendente
          ? { ...a, status: "cancelado" }
          : a;
      });
    });
    notificar.serieCancelada();
  };

  const removerAgendamento = (id: string): void => {
    const alvo = agendamentos.find((a) => a.id === id);
    setAgendamentos((prev) => prev.filter((a) => a.id !== id));
    if (alvo) notificar.agendamentoExcluido(detalhesDe(alvo));
  };

  const removerAPartirDe = (id: string): number => {
    const alvo = agendamentos.find((a) => a.id === id);
    if (!alvo?.serieId) return 0;
    const idsRemovidos = new Set(
      agendamentos
        .filter(
          (a) => a.serieId === alvo.serieId && a.dataHora >= alvo.dataHora,
        )
        .map((a) => a.id),
    );
    if (idsRemovidos.size === 0) return 0;
    setAgendamentos((prev) => prev.filter((a) => !idsRemovidos.has(a.id)));
    notificar.agendamentosExcluidos(idsRemovidos.size);
    return idsRemovidos.size;
  };

  const removerCancelados = (): Resultado => {
    const total = agendamentos.filter((a) => a.status === "cancelado").length;
    if (total === 0)
      return falha("Não há agendamentos cancelados para excluir.");

    setAgendamentos((prev) => prev.filter((a) => a.status !== "cancelado"));
    notificar.canceladosExcluidos(total);
    return {
      ok: true,
      mensagem:
        total === 1
          ? "1 agendamento cancelado foi excluído."
          : `${total} agendamentos cancelados foram excluídos.`,
    };
  };

  return (
    <AgendaCtx.Provider
      value={{
        hidratado: servicosOk && clientesOk && agendamentosOk,
        servicos,
        versoesServicos,
        clientes,
        agendamentos,
        clientePorId,
        servicoPorId,
        erroPersistencia: erroServicos ?? erroClientes ?? erroAgendamentos,
        restaurarDados,
        adicionarServico,
        editarServico,
        editarCliente,
        removerServico,
        adicionarCliente,
        removerCliente,
        agendar,
        editarAgendamento,
        atualizarStatus,
        cancelarAPartirDe,
        removerAgendamento,
        removerAPartirDe,
        removerCancelados,
      }}
    >
      {children}
    </AgendaCtx.Provider>
  );
}

export function useAgenda(): AgendaContexto {
  const ctx = useContext(AgendaCtx);
  if (!ctx)
    throw new Error("useAgenda deve ser usado dentro de <AgendaProvider>.");
  return ctx;
}
