"use client";
import { Modal } from "@/components/feedback/ConfirmacaoModal";
import { useState } from "react";
import { Input } from "@/styles/primitives/ui";
import {
  DataFlex,
  Calendario,
} from "@/styles/components/agenda/BarraFiltros.styles";
import {
  dataRelativaCampo,
  dataBRParaISO,
  formatarDataBR,
  mascararDataBR,
} from "@/lib/format";

export default function Data({
  rotulo = "Data no formato dia, mês e ano",
  texto,
  alterar,
  erro,
}: {
  rotulo?: string;
  texto: string;
  alterar: (valor: string) => void;
  erro?: boolean;
}) {
  const [mes, abrir] = useState<Date | null>(null);
  const hoje = dataRelativaCampo(0);
  function mudarMes(delta: number) {
    if (mes) abrir(new Date(mes.getFullYear(), mes.getMonth() + delta, 1));
  }
  function escolher(data: string) {
    alterar(data);
    abrir(null);
  }
  return (
    <DataFlex>
      <Input
        inputMode="numeric"
        maxLength={10}
        placeholder="dd/mm/aaaa"
        aria-label={rotulo}
        $erro={erro}
        aria-invalid={!!erro}
        value={texto}
        onChange={(e) => alterar(mascararDataBR(e.target.value))}
        onFocus={(e) => e.currentTarget.select()}
      />
      <button
        type="button"
        aria-label="Abrir calendário"
        onClick={() => {
          const data = dataBRParaISO(texto);
          const base = data ? new Date(data + "T12:00") : new Date();
          abrir(new Date(base.getFullYear(), base.getMonth(), 1));
        }}
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.8"
          aria-hidden
        >
          <rect x="3" y="5" width="18" height="16" rx="2" />
          <path d="M8 2v6m8-6v6M3 11h18" />
        </svg>
      </button>
      {mes && (
        <Modal titulo="Escolher data" fechar={() => abrir(null)}>
          <Calendario>
            <header>
              <button
                type="button"
                aria-label="Mês anterior"
                onClick={() => mudarMes(-1)}
              >
                ‹
              </button>
              <strong aria-live="polite">
                {mes.toLocaleDateString("pt-BR", {
                  month: "long",
                  year: "numeric",
                })}
              </strong>
              <button
                type="button"
                aria-label="Próximo mês"
                onClick={() => mudarMes(1)}
              >
                ›
              </button>
            </header>
            <div>
              {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((d) => (
                <small key={d}>{d}</small>
              ))}
              {Array.from(
                {
                  length: new Date(
                    mes.getFullYear(),
                    mes.getMonth() + 1,
                    0,
                  ).getDate(),
                },
                (_, i) => {
                  const dia = dataRelativaCampo(i, mes);
                  const br = formatarDataBR(dia);
                  return (
                    <button
                      type="button"
                      key={dia}
                      aria-label={br}
                      aria-pressed={br === texto}
                      aria-current={dia === hoje ? "date" : undefined}
                      style={
                        i === 0
                          ? { gridColumnStart: ((mes.getDay() + 6) % 7) + 1 }
                          : undefined
                      }
                      onClick={() => escolher(br)}
                    >
                      {i + 1}
                    </button>
                  );
                },
              )}
            </div>
            <footer>
              <button type="button" onClick={() => escolher("")}>
                Limpar
              </button>
              <button
                type="button"
                onClick={() => escolher(formatarDataBR(hoje))}
              >
                Hoje
              </button>
            </footer>
          </Calendario>
        </Modal>
      )}
    </DataFlex>
  );
}
