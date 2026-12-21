"use client";

import { domMax, LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * - LazyMotion: carrega só os recursos usados (os componentes usam `m.*`, nunca `motion.*`).
 * - domMax: inclui as animações de `layout` (reordenar/remover itens).
 * - reducedMotion="user": com "reduzir movimento" ativo no sistema, some o deslocamento e fica só o fade.
 */
export default function ProvedorMovimento({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
