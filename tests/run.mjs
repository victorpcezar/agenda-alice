import { readdir } from 'node:fs/promises';

const pasta = new URL('.', import.meta.url);
const arquivos = (await readdir(pasta)).filter((nome) => nome.endsWith('.test.mjs')).sort();
for (const arquivo of arquivos) await import(new URL(arquivo, pasta));
