"use client";

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

/**
 * Estado persistido em localStorage, seguro para SSR.
 * - No servidor e no primeiro render do cliente usa `inicial` (sem divergência de hidratação).
 * - Após montar, lê o valor salvo e o valida com `validar`; dado inválido é ignorado.
 * - Só grava depois de hidratar, para não sobrescrever dados salvos com o valor inicial.
 */
export function useLocalStorage<T>(
  chave: string,
  inicial: T,
  validar: (valor: unknown) => valor is T,
  sanitizar?: (valor: unknown) => T | null,
): readonly [T, Dispatch<SetStateAction<T>>, boolean, string | null] {
  const [valor, setValor] = useState<T>(inicial);
  const [hidratado, setHidratado] = useState(false);
  const [erroPersistencia, setErroPersistencia] = useState<string | null>(null);

  useEffect(() => {
    try {
      const bruto = window.localStorage.getItem(chave);
      if (bruto !== null) {
        const lido: unknown = JSON.parse(bruto);
        if (validar(lido)) {
          setValor(lido);
        } else if (sanitizar) {
          const recuperado = sanitizar(lido);
          if (recuperado !== null) {
            setValor(recuperado);
          }
        } else {
          setErroPersistencia(
            "Os dados salvos têm um formato inválido. Restaure um backup antes de cadastrar novos dados.",
          );
        }
      }
    } catch {
      setErroPersistencia(
        "Não foi possível ler os dados salvos neste aparelho.",
      );
    }
    setHidratado(true);
  }, [chave, validar, sanitizar]);

  useEffect(() => {
    const sincronizarOutraAba = (event: StorageEvent) => {
      if (event.key !== chave || event.newValue === null) return;
      try {
        const novo: unknown = JSON.parse(event.newValue);
        if (validar(novo)) setValor(novo);
      } catch {
        setErroPersistencia(
          "Outra aba gravou dados inválidos. Exporte um backup antes de continuar.",
        );
      }
    };
    window.addEventListener("storage", sincronizarOutraAba);
    return () => window.removeEventListener("storage", sincronizarOutraAba);
  }, [chave, validar]);

  useEffect(() => {
    if (!hidratado) return;
    try {
      window.localStorage.setItem(chave, JSON.stringify(valor));
      setErroPersistencia(null);
    } catch {
      setErroPersistencia(
        "Não foi possível salvar. Exporte uma cópia dos dados e libere espaço no aparelho.",
      );
    }
  }, [chave, valor, hidratado]);

  return [valor, setValor, hidratado, erroPersistencia] as const;
}
