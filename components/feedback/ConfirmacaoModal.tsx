"use client";
import { useRef, useEffect, useState, useId, type ReactNode } from "react";
import { Janela } from "@/styles/components/feedback/Confirmacao.styles";
import { IconeBotao, Opcoes } from "@/styles/components/listas";
import { Botao, Campo, Input } from "@/styles/primitives/ui";

export function Modal({
  titulo,
  fechar,
  children,
}: {
  titulo: string;
  fechar: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const modal = ref.current!;
    modal.showModal();
    return () => modal.close();
  }, []);
  return (
    <Janela
      ref={ref}
      aria-labelledby={id}
      onCancel={fechar}
      onClick={(e) => {
        if (e.target !== e.currentTarget) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          fechar();
      }}
    >
      <header>
        <h2 id={id}>{titulo}</h2>
        <IconeBotao type="button" aria-label="Fechar" onClick={fechar}>
          ×
        </IconeBotao>
      </header>
      {children}
    </Janela>
  );
}
export interface ConfirmacaoModalProps {
  titulo: string;
  descricao?: string;
  confirmarTexto: string;
  perigo?: boolean;
  palavra?: string;
  onConfirmar: () => void;
  onVoltar: () => void;
}
export default function ConfirmacaoModal({
  titulo,
  descricao,
  confirmarTexto,
  perigo = true,
  palavra,
  onConfirmar,
  onVoltar,
}: ConfirmacaoModalProps) {
  const [valor, escrever] = useState("");
  return (
    <Modal titulo={titulo} fechar={onVoltar}>
      <p>{descricao}</p>
      {palavra && (
        <Campo>
          Digite {palavra} para confirmar
          <Input
            autoComplete="off"
            value={valor}
            onChange={(e) => escrever(e.target.value)}
          />
        </Campo>
      )}
      <Opcoes>
        <Botao type="button" $variante="neutro" onClick={onVoltar}>
          Voltar
        </Botao>
        <Botao
          type="button"
          disabled={!!palavra && valor !== palavra}
          $variante={perigo ? "perigoForte" : "primario"}
          onClick={onConfirmar}
        >
          {confirmarTexto}
        </Botao>
      </Opcoes>
    </Modal>
  );
}
