import type { Agendamento, Servico } from "@/lib/tipos";

export function paginar<T>(lista: readonly T[], pagina: number, limite = 50) {
  const paginas = Math.max(1, Math.ceil(lista.length / limite));
  const atual = Math.max(1, Math.min(paginas, pagina));
  const inicio = (atual - 1) * limite;
  return {
    itens: lista.slice(inicio, inicio + limite),
    atual,
    paginas,
    inicio,
    total: lista.length,
  };
}

export function agrupar<T>(itens: readonly T[], chave: (item: T) => string) {
  const grupos = new Map<string, T[]>();
  for (const item of itens) {
    const k = chave(item);
    const grupo = grupos.get(k);
    if (grupo) grupo.push(item);
    else grupos.set(k, [item]);
  }
  return Array.from(grupos);
}

export function resumoClientes(
  agenda: readonly Agendamento[],
  servicos: ReadonlyMap<string, Servico>,
  agora = Date.now(),
) {
  const resumos = new Map<
    string,
    { visitas: number; gasto: number; ultima: string; proxima: string }
  >();
  for (const a of agenda) {
    const r = resumos.get(a.clienteId) ?? {
      visitas: 0,
      gasto: 0,
      ultima: "",
      proxima: "",
    };
    const instante = new Date(a.dataHora).getTime();
    if (a.status === "concluido") {
      r.visitas++;
      r.gasto += servicos.get(a.servicoId)?.preco ?? 0;
      if (instante <= agora && a.dataHora > r.ultima) r.ultima = a.dataHora;
    }
    const futuro =
      (a.status === "pendente" && instante >= agora) ||
      (a.status === "concluido" && instante > agora);
    if (futuro && (!r.proxima || r.proxima > a.dataHora))
      r.proxima = a.dataHora;
    resumos.set(a.clienteId, r);
  }
  return resumos;
}

export function relatorio(
  agenda: readonly Agendamento[],
  servicos: ReadonlyMap<string, Servico>,
  periodo: string | { inicio: string; fim: string },
  agruparServico: (id: string) => string = (id) => id,
) {
  const itens = agenda.filter((a) => {
    const dia = a.dataHora.slice(0, 10);
    return typeof periodo === "string"
      ? dia.startsWith(periodo)
      : dia >= periodo.inicio && dia <= periodo.fim;
  });
  const concluidos = itens.filter((a) => a.status === "concluido");
  const pendentes = itens.filter((a) => a.status === "pendente");
  const soma = (lista: Agendamento[]) =>
    lista.reduce((s, a) => s + (servicos.get(a.servicoId)?.preco ?? 0), 0);
  const ranking = (campo: "clienteId" | "servicoId") =>
    agrupar(concluidos, (a) =>
      campo === "servicoId" ? agruparServico(a.servicoId) : a.clienteId,
    )
      .map(([id, lista]) => ({ id, total: lista.length }))
      .sort((a, b) => b.total - a.total);
  const clientes = ranking("clienteId");
  const porServico = ranking("servicoId");
  return {
    concluidos: concluidos.length,
    recebido: soma(concluidos),
    pendentes: pendentes.length,
    previsto: soma(pendentes),
    cancelados: itens.length - concluidos.length - pendentes.length,
    totais: { clientes: clientes.length, servicos: porServico.length },
    clientes: clientes.slice(0, 5),
    servicos: porServico.slice(0, 5),
  };
}

// Semanas de segunda a domingo, limitadas ao mês selecionado.
export function visitasPorSemana(agenda: readonly Agendamento[], mes: string) {
  if (!mes) return [];
  const [ano, numero] = mes.split("-").map(Number);
  const ultimo = new Date(ano, numero, 0).getDate();
  const visitas = Array<number>(ultimo + 1).fill(0);
  for (const a of agenda) {
    if (a.status === "concluido" && a.dataHora.startsWith(mes))
      visitas[Number(a.dataHora.slice(8, 10))]++;
  }
  const semanas = [];
  for (let dia = 1; dia <= ultimo;) {
    const semana = new Date(ano, numero - 1, dia).getDay();
    const fim = Math.min(ultimo, dia + ((7 - semana) % 7));
    semanas.push({
      inicio: dia,
      fim,
      quantidade: visitas.slice(dia, fim + 1).reduce((s, n) => s + n, 0),
    });
    dia = fim + 1;
  }
  return semanas;
}
