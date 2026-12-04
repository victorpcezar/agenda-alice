"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { TRANSICAO } from "@/styles/movimento";

// Reexecutado a cada troca de tela: entrada suave. Sem animação de saída (evita salto de layout no App Router).
export default function Template({ children }: { children: ReactNode }) {
  return (
    <m.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={TRANSICAO.entrada}>
      {children}
    </m.div>
  );
}
