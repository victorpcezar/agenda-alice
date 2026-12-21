import type { ReactNode } from "react";
import { rotuloDia } from "@/lib/agrupamento";
import { Grupo, Lista } from "@/styles/components/listas";

export default function GrupoDia({
  chave,
  total,
  children,
}: {
  chave: string;
  total: number;
  children: ReactNode;
}) {
  const { referencia, data } = rotuloDia(chave);
  return (
    <section>
      <Grupo>
        <span>
          {referencia && referencia + " · "}
          {data}
        </span>
        <small>
          {total} {total === 1 ? "horário" : "horários"}
        </small>
      </Grupo>
      <Lista>{children}</Lista>
    </section>
  );
}
