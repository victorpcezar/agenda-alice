"use client";
import { useEffect, useMemo, useState } from "react";
import { paginar } from "@/lib/listas";
import { ordenarPorNome } from "@/lib/ordenacao";
import { correspondeCadastro } from "@/lib/busca";

export function useBusca() {
  const [texto, alterar] = useState("");
  const [termo, setTermo] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => setTermo(texto.trim()), 160);
    return () => clearTimeout(timer);
  }, [texto]);
  return { texto, alterar, termo: texto ? termo : "" };
}

export function usePagina<T>(lista: readonly T[], chave: string, limite = 50) {
  const [posicao, mudar] = useState({ chave, numero: 1 });
  const numero = posicao.chave === chave ? posicao.numero : 1;
  const pagina = paginar(lista, numero, limite);
  useEffect(() => {
    if (posicao.chave !== chave || posicao.numero !== pagina.atual)
      mudar({ chave, numero: pagina.atual });
  }, [chave, pagina.atual, posicao]);
  return { ...pagina, ir: (numero: number) => mudar({ chave, numero }) };
}
export function useCadastros<T extends { nome: string; telefone?: string }>(
  lista: readonly T[],
  limite = 50,
) {
  const busca = useBusca();
  const ordenada = useMemo(() => ordenarPorNome(lista), [lista]);
  const resultados = useMemo(
    () => ordenada.filter((i) => correspondeCadastro(i, busca.termo)),
    [ordenada, busca.termo],
  );
  const pagina = usePagina(resultados, busca.termo, limite);
  return { busca, pagina };
}
