import type { MotionProps, Transition } from "framer-motion";

/**
 * Movimento do design system (DESIGN_SPEC.md, seção "Motion & Micro-interaction").
 * Discreto e rápido: nada passa de 220ms.
 */
const CURVA_SUAVE: [number, number, number, number] = [0.2, 0, 0, 1];
const CURVA_SAIDA: [number, number, number, number] = [0.3, 0, 1, 1];

export const TRANSICAO: Record<"estado" | "cartao" | "entrada" | "saida", Transition> = {
  estado: { duration: 0.15, ease: "easeOut" },
  cartao: { duration: 0.18, ease: CURVA_SUAVE },
  entrada: { duration: 0.22, ease: CURVA_SUAVE },
  saida: { duration: 0.15, ease: CURVA_SAIDA },
};

/** Item de lista (cliente, serviço, agendamento): entra, sai e reposiciona com suavidade. */
export const ANIMACAO_ITEM: MotionProps = {
  layout: true,
  initial: { opacity: 0, y: 6 },
  animate: { opacity: 1, y: 0, transition: TRANSICAO.entrada },
  exit: { opacity: 0, scale: 0.98, transition: TRANSICAO.saida },
  whileHover: { y: -1, transition: TRANSICAO.cartao },
};

/** Blocos que surgem e somem (confirmação, botão contextual). */
export const ANIMACAO_BLOCO: MotionProps = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0, transition: TRANSICAO.entrada },
  exit: { opacity: 0, y: -2, transition: TRANSICAO.saida },
};

/** Estado vazio: espera os itens saírem antes de aparecer. */
export const ANIMACAO_VAZIO: MotionProps = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { ...TRANSICAO.entrada, delay: 0.15 } },
  exit: { opacity: 0, transition: TRANSICAO.saida },
};
