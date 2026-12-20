"use client";

import { useEffect } from "react";
import { Botao, DialogAcoes, DialogFundo, DialogPainel, DialogTexto, DialogTitulo } from "@/styles/confirmacao";

export interface ConfirmacaoModalProps {
  titulo: string;
  descricao?: string;
  confirmarTexto: string;
  perigo?: boolean;
  onConfirmar: () => void;
  onVoltar: () => void;
}

export default function ConfirmacaoModal({ titulo, descricao, confirmarTexto, perigo = true, onConfirmar, onVoltar }: ConfirmacaoModalProps) {
  useEffect(() => {
    const aoPressionar = (event: KeyboardEvent) => {
      if (event.key === "Escape") onVoltar();
    };
    window.addEventListener("keydown", aoPressionar);
    return () => window.removeEventListener("keydown", aoPressionar);
  }, [onVoltar]);

  return <DialogFundo onMouseDown={event => { if (event.target === event.currentTarget) onVoltar(); }}>
    <DialogPainel role="dialog" aria-modal="true" aria-labelledby="confirmacao-titulo" aria-describedby={descricao ? "confirmacao-descricao" : undefined}>
      <DialogTitulo id="confirmacao-titulo">{titulo}</DialogTitulo>
      {descricao && <DialogTexto id="confirmacao-descricao">{descricao}</DialogTexto>}
      <DialogAcoes>
        <Botao type="button" $perigo={perigo} onClick={onConfirmar}>{confirmarTexto}</Botao>
        <Botao type="button" $neutro onClick={onVoltar}>Voltar</Botao>
      </DialogAcoes>
    </DialogPainel>
  </DialogFundo>;
}
