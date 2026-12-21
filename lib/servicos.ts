import type { Servico, NovoServico } from "@/lib/tipos";

// O backup v1 só guarda servicoId no agendamento. Cada preço/duração em uso
// permanece no próprio serviço. O catálogo oferece apenas a versão mais nova.
const versao = /^nails:v(\d+):(.+)$/;

export function idBase(id: string) {
  return versao.exec(id)?.[2] ?? id;
}

function numero(id: string) {
  return Number(versao.exec(id)?.[1] ?? 0);
}

export function catalogo(versoes: readonly Servico[]) {
  const atuais = new Map<string, Servico>();
  for (const item of versoes) {
    const chave = idBase(item.id);
    const atual = atuais.get(chave);
    if (!atual || numero(item.id) > numero(atual.id)) atuais.set(chave, item);
  }
  return Array.from(atuais.values());
}

export function atualizarServico(
  atual: Servico,
  dados: NovoServico,
  vinculado: boolean,
) {
  const preservar =
    vinculado &&
    (atual.preco !== dados.preco ||
      atual.duracaoMinutos !== dados.duracaoMinutos);
  const id = preservar
    ? `nails:v${numero(atual.id) + 1}:${idBase(atual.id)}`
    : atual.id;
  return { ...dados, id };
}
