import test from "node:test";
import assert from "node:assert/strict";
import {
  paginar,
  resumoClientes,
  relatorio,
  visitasPorSemana,
} from "../lib/listas.ts";
import { correspondeCadastro } from "../lib/busca.ts";

test("50 por página, sem repetir itens e com ajuste na última página", () => {
  const base = Array.from({ length: 2000 }, (_, i) => i);
  const paginas = Array.from({ length: 40 }, (_, i) => paginar(base, i + 1));
  assert.ok(paginas.every((p) => p.itens.length === 50));
  assert.deepEqual(
    paginas.flatMap((p) => p.itens),
    base,
  );
  assert.equal(paginar(base.slice(0, 1950), 40).atual, 39);
  assert.deepEqual(paginar([], 1).itens, []);
});
test("busca normaliza acentos e pontuação de telefone", () => {
  const contato = { nome: "Á", telefone: "(11) 1234-5678" };
  assert.ok(correspondeCadastro(contato, "a"));
  assert.ok(correspondeCadastro(contato, "111234"));
  assert.ok(correspondeCadastro(contato, "(11) 12"));
  assert.ok(!correspondeCadastro(contato, "99"));
});
test("período único, ranking e visitas só com concluídos, próxima visita só futura", () => {
  const servicos = new Map([["s", { preco: 25 }]]);
  const agenda = [
    "concluido",
    "concluido",
    "pendente",
    "cancelado",
    "pendente",
  ].map((status, i) => ({
    status,
    clienteId: "c",
    servicoId: "s",
    dataHora: "2026-0" + (i === 0 ? 1 : 2) + "-0" + (i + 1) + "T09:00",
  }));
  const r = relatorio(agenda, servicos, "2026-02");
  assert.deepEqual(
    [r.concluidos, r.recebido, r.pendentes, r.previsto, r.cancelados],
    [1, 25, 2, 50, 1],
  );
  assert.deepEqual(r.clientes, [{ id: "c", total: 1 }]);
  assert.deepEqual(r.servicos, [{ id: "s", total: 1 }]);
  assert.equal(
    visitasPorSemana(agenda, "2026-02").reduce((s, i) => s + i.quantidade, 0),
    r.concluidos,
  );
  assert.deepEqual(
    resumoClientes(agenda, servicos, new Date(2026, 1, 4).getTime()).get("c"),
    {
      visitas: 2,
      gasto: 50,
      ultima: agenda[1].dataHora,
      proxima: agenda[4].dataHora,
    },
  );
});

test("conclusão futura fica no próximo horário e nunca na última visita", () => {
  const agenda = [
    "2026-12-21T10:00",
    "2026-12-22T15:00",
    "2026-12-21T12:01",
  ].map((dataHora) => ({ clienteId: "c", status: "concluido", dataHora }));
  const resumo = (lista) =>
    resumoClientes(lista, new Map(), new Date(2026, 11, 21, 12).getTime()).get(
      "c",
    );
  assert.equal(resumo(agenda).ultima, agenda[0].dataHora);
  assert.equal(resumo(agenda.slice(1)).ultima, "");
  assert.equal(resumo(agenda).proxima, agenda[2].dataHora);
});

test("intervalo inclusivo entre meses e total do ranking antes do top 5", () => {
  const agenda = Array.from({ length: 9 }, (_, i) => ({
    servicoId: "s",
    clienteId: String(i),
    status: "concluido",
    dataHora:
      i === 0
        ? "2026-11-29T23:59"
        : i === 8
          ? "2026-12-02T00:00"
          : i === 1
            ? "2026-11-30T00:00"
            : "2026-12-01T23:59",
  }));
  const r = relatorio(agenda, new Map(), {
    inicio: "2026-11-30",
    fim: "2026-12-01",
  });
  assert.equal(r.concluidos, 7);
  assert.equal(r.clientes.length, 5);
  assert.deepEqual(r.totais, { clientes: 7, servicos: 1 });
});
