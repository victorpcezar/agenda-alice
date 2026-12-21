import test from 'node:test';
import assert from 'node:assert/strict';
import { indexarPorId } from '../lib/indice.ts';

test('indexa registros por id sem alterar a lista de origem', () => {
  const itens = [
    { id: 'cliente-1', nome: 'Ana' },
    { id: 'cliente-2', nome: 'Bia' },
  ];
  const indice = indexarPorId(itens);

  assert.equal(indice.size, 2);
  assert.equal(indice.get('cliente-2'), itens[1]);
  assert.equal(indice.has('ausente'), false);
  assert.deepEqual(itens.map((item) => item.id), ['cliente-1', 'cliente-2']);
});
