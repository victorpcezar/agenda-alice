import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ehDataHoraISOValida,
  paraDataHoraISO,
  validarDataHoraAgendamento,
} from '../lib/format.ts';
import { gerarDatas } from '../lib/recorrencia.ts';
import { sobrepoe } from '../lib/intervalo.ts';

test('converte datas reais e rejeita dias ou horas impossíveis', () => {
  assert.equal(paraDataHoraISO('29/02/2024', '09:30'), '2024-02-29T09:30');
  assert.equal(paraDataHoraISO('29/02/2025', '09:30'), null);
  assert.equal(paraDataHoraISO('31/02/2026', '09:30'), null);
  assert.equal(paraDataHoraISO('15/06/2026', '24:00'), null);
  assert.equal(paraDataHoraISO('15/06/2026', '12:60'), null);
});

test('só aceita data-hora ISO real e no formato exato do formulário', () => {
  assert.equal(ehDataHoraISOValida('2026-06-15T12:30'), true);
  assert.equal(ehDataHoraISOValida('2026-02-31T12:30'), false);
  assert.equal(ehDataHoraISOValida('2026-06-15T24:00'), false);
  assert.equal(ehDataHoraISOValida('2026-06-15T12:30:00'), false);
});

test('impede novo agendamento em horário passado e aceita horário futuro', () => {
  const agora = new Date(2026, 5, 15, 17, 0, 30);
  assert.match(validarDataHoraAgendamento('2026-06-15T16:59', agora), /passado/);
  assert.match(validarDataHoraAgendamento('2026-06-15T17:00', agora), /passado/);
  assert.equal(validarDataHoraAgendamento('2026-06-15T17:05', agora), null);
  assert.match(validarDataHoraAgendamento('2026-06-31T17:05', agora), /válidas/);
});

test('não considera conflito quando um atendimento termina exatamente no próximo', () => {
  const intervaloOcupado = [{ inicio: 1000, fim: 2000 }];
  assert.equal(sobrepoe(2000, 2600, intervaloOcupado), false);
  assert.equal(sobrepoe(1999, 2600, intervaloOcupado), true);
  assert.equal(sobrepoe(1500, 1600, intervaloOcupado), true);
});

test('recorrência mensal preserva o dia e limita meses curtos', () => {
  assert.deepEqual(gerarDatas('2026-01-31T14:30', 'mensal', 4), [
    '2026-01-31T14:30',
    '2026-02-28T14:30',
    '2026-03-31T14:30',
    '2026-04-30T14:30',
  ]);
});

test('recorrência semanal e a cada 15 dias mantém hora e rejeita início inexistente', () => {
  assert.deepEqual(gerarDatas('2026-06-15T09:15', 'semanal', 3), [
    '2026-06-15T09:15', '2026-06-22T09:15', '2026-06-29T09:15',
  ]);
  assert.deepEqual(gerarDatas('2026-06-15T09:15', 'quinzenal', 2), [
    '2026-06-15T09:15', '2026-06-30T09:15',
  ]);
  assert.deepEqual(gerarDatas('2026-02-31T09:15', 'semanal', 3), []);
});
