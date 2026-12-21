import test from "node:test";
import assert from "node:assert/strict";
import { atualizarServico, catalogo, idBase } from "../lib/servicos.ts";
import { relatorio } from "../lib/listas.ts";
import { ehListaServicos } from "../lib/guards.ts";

test("edições com vínculos preservam o serviço antigo no backup e agrupam o ranking", () => {
  const antigo = { id: "s", nome: "Mão", preco: 35, duracaoMinutos: 40 };
  const dados = { nome: "Mão", preco: 50, duracaoMinutos: 60 };
  const segundo = atualizarServico(antigo, dados, true);
  const terceiro = atualizarServico(segundo, { ...dados, preco: 80 }, true);
  const versoes = JSON.parse(JSON.stringify([terceiro, antigo, segundo]));
  assert.ok(ehListaServicos(versoes));
  assert.deepEqual(catalogo(versoes), [terceiro]);
  assert.equal(new Set(versoes.map((s) => s.id)).size, 3);
  assert.deepEqual([antigo.preco, antigo.duracaoMinutos], [35, 40]);
  const agenda = versoes.map((s) => ({
    servicoId: s.id,
    clienteId: "c",
    status: "concluido",
    dataHora: "2026-12-01T12:00",
  }));
  const r = relatorio(
    agenda,
    new Map(versoes.map((s) => [s.id, s])),
    "",
    idBase,
  );
  assert.equal(r.recebido, 165);
  assert.deepEqual(r.servicos, [{ id: "s", total: 3 }]);
  assert.equal(atualizarServico(terceiro, dados, false).id, terceiro.id);
  assert.equal(
    atualizarServico(antigo, { ...antigo, nome: "Pé" }, true).id,
    antigo.id,
  );
});
