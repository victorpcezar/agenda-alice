"use client";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { Modal } from "@/components/feedback/ConfirmacaoModal";
import { Botao, Input } from "@/styles/primitives/ui";
import {
  IconeBotao,
  Opcoes,
  Pesquisa,
  Paginador,
  Contador,
  Fixa,
} from "@/styles/components/listas";
import type { useBusca, usePagina } from "./hooks";

type Pagina = ReturnType<typeof usePagina>;

export function Busca({
  busca,
  rotulo,
}: {
  busca: ReturnType<typeof useBusca>;
  rotulo: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <Pesquisa>
      <svg
        viewBox="0 0 24 24"
        width="19"
        height="19"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <circle cx="10" cy="10" r="7" />
        <path d="m15 15 6 6" />
      </svg>
      <Input
        type="search"
        ref={input}
        autoComplete="off"
        aria-label={rotulo}
        placeholder={rotulo}
        value={busca.texto}
        onChange={(e) => busca.alterar(e.target.value)}
      />
      {busca.texto && (
        <button
          type="button"
          aria-label="Limpar busca"
          onClick={() => {
            busca.alterar("");
            input.current?.focus();
          }}
        >
          ×
        </button>
      )}
    </Pesquisa>
  );
}
export function Barra({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const barra = ref.current!;
    const pai = barra.closest("main")!;
    const observer = new ResizeObserver(() =>
      pai.style.setProperty("--filtros", barra.offsetHeight + "px"),
    );
    observer.observe(barra);
    return () => observer.disconnect();
  }, []);
  return (
    <Fixa ref={ref} role="search">
      {children}
    </Fixa>
  );
}
export function Contagem({
  pagina,
  base,
  nome,
}: {
  pagina: Pagina;
  base: number;
  nome: string;
}) {
  const n = (valor: number) => valor.toLocaleString("pt-BR");
  return (
    <Contador role="status">
      {n(pagina.total)} de {n(base)} {nome}
      {pagina.paginas > 1 && (
        <>
          {" "}
          · {n(pagina.inicio + 1)}–{n(pagina.inicio + pagina.itens.length)}
        </>
      )}
    </Contador>
  );
}
export function Paginacao({
  pagina: p,
  aoMudar,
}: {
  pagina: Pagina;
  aoMudar?: () => void;
}) {
  if (p.paginas === 1) return null;
  function mudar(numero: number) {
    p.ir(numero);
    if (aoMudar) aoMudar();
    else window.scrollTo(0, 0);
  }
  return (
    <Paginador>
      <button
        type="button"
        disabled={p.atual === 1}
        onClick={() => mudar(p.atual - 1)}
      >
        ← Anterior
      </button>
      <span>
        {p.atual} de {p.paginas}
      </span>
      <button
        type="button"
        disabled={p.atual === p.paginas}
        onClick={() => mudar(p.atual + 1)}
      >
        Próxima →
      </button>
    </Paginador>
  );
}
export function Menu({
  titulo,
  detalhe,
  acoes,
}: {
  titulo: string;
  detalhe?: string;
  acoes: { texto: string; acao: () => void; perigo?: boolean }[];
}) {
  const [aberto, abrir] = useState(false);
  return (
    <>
      <IconeBotao
        type="button"
        aria-haspopup="dialog"
        aria-label={"Mais opções para " + titulo}
        onClick={() => abrir(true)}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden
        >
          {[5, 12, 19].map((cx) => (
            <circle key={cx} cx={cx} cy="12" r="2" />
          ))}
        </svg>
      </IconeBotao>
      {aberto && (
        <Modal titulo={titulo} fechar={() => abrir(false)}>
          {detalhe && <p>{detalhe}</p>}
          <Opcoes>
            {acoes.map((a) => (
              <Botao
                type="button"
                key={a.texto}
                $variante={a.perigo ? "perigo" : "neutro"}
                onClick={() => {
                  abrir(false);
                  a.acao();
                }}
              >
                {a.texto}
              </Botao>
            ))}
          </Opcoes>
        </Modal>
      )}
    </>
  );
}
