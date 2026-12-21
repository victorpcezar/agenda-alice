"use client";
import { useId, useRef, useState, useEffect } from "react";
import { Campo, Input, Mensagem } from "@/styles/primitives/ui";
import { Seletor } from "@/styles/pages/agenda";
import { Pesquisa } from "@/styles/components/listas";
import { useCadastros } from "./hooks";
import { Contagem, Paginacao } from "./Controles";

export default function Autocomplete<T extends { id: string; nome: string }>({
  rotulo,
  itens,
  detalhe,
  valor,
  alterar,
  erro,
  novo,
}: {
  rotulo: string;
  itens: T[];
  detalhe: (item: T) => string;
  valor?: T;
  alterar: (id: string) => void;
  erro: boolean;
  novo?: () => void;
}) {
  const { busca, pagina } = useCadastros(itens, 20);
  const [aberto, abrir] = useState(false);
  const [ativo, destacar] = useState(-1);
  const raiz = useRef<HTMLDivElement>(null);
  const ref = useRef<HTMLInputElement>(null);
  const opcoes = useRef<HTMLDivElement>(null);
  const id = useId();
  const cliente = rotulo === "Cliente";
  const pendente = busca.termo !== busca.texto.trim();
  useEffect(() => {
    destacar(-1);
    opcoes.current?.scrollTo(0, 0);
  }, [busca.termo, pagina.atual]);
  useEffect(() => {
    if (!aberto) return;
    function fora(e: PointerEvent) {
      if (!raiz.current?.contains(e.target as Node)) abrir(false);
    }
    document.addEventListener("pointerdown", fora);
    return () => document.removeEventListener("pointerdown", fora);
  }, [aberto]);
  useEffect(() => {
    if (!aberto || window.innerWidth >= 768) return;
    const viewport = window.visualViewport;
    let frame = 0;
    function ajustar() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const lista = opcoes.current;
        if (!lista || !raiz.current) return;
        raiz.current.scrollIntoView({ block: "start" });
        const limite = viewport
          ? viewport.height + viewport.offsetTop
          : window.innerHeight;
        const rodape =
          document.querySelector("header nav")?.getBoundingClientRect().top ??
          window.innerHeight;
        const espaco =
          Math.min(limite, rodape) - lista.getBoundingClientRect().top;
        lista.style.maxHeight = Math.max(96, Math.min(300, espaco - 8)) + "px";
      });
    }
    ajustar();
    viewport?.addEventListener("resize", ajustar);
    return () => {
      cancelAnimationFrame(frame);
      viewport?.removeEventListener("resize", ajustar);
    };
  }, [aberto]);
  function escolher(item: T) {
    alterar(item.id);
    busca.alterar("");
    abrir(false);
    ref.current?.blur();
  }
  function revelar() {
    abrir(true);
  }
  return (
    <Seletor
      ref={raiz}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          abrir(false);
      }}
    >
      <Campo as="div">
        <label htmlFor={id}>{rotulo} *</label>
        <Pesquisa>
          <Input
            id={id}
            ref={ref}
            role="combobox"
            aria-expanded={aberto}
            aria-controls={id + "-lista"}
            aria-autocomplete="list"
            aria-activedescendant={
              aberto && ativo >= 0 ? id + "-" + ativo : undefined
            }
            autoComplete="off"
            placeholder={cliente ? "Nome ou telefone" : "Nome do serviço"}
            value={valor?.nome ?? busca.texto}
            aria-invalid={erro}
            $erro={erro}
            onFocus={(e) => {
              e.target.select();
              revelar();
            }}
            onClick={revelar}
            onChange={(e) => {
              alterar("");
              busca.alterar(e.target.value);
              abrir(true);
              destacar(-1);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") {
                abrir(false);
                return;
              }
              if (e.key === "Enter" && aberto) {
                e.preventDefault();
                const item = pagina.itens[Math.max(0, ativo)];
                if (item && !pendente) escolher(item);
              }
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                abrir(true);
                const i = Math.max(
                  0,
                  Math.min(
                    pagina.itens.length - 1,
                    ativo + (e.key === "ArrowDown" ? 1 : -1),
                  ),
                );
                destacar(i);
                opcoes.current?.children[i]?.scrollIntoView({
                  block: "nearest",
                });
              }
            }}
          />
          <button
            type="button"
            aria-label={
              valor || busca.texto
                ? "Limpar " + rotulo
                : "Mostrar opções de " + rotulo
            }
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              alterar("");
              busca.alterar("");
              ref.current?.focus();
              revelar();
            }}
          >
            {valor || busca.texto ? "×" : "⌄"}
          </button>
        </Pesquisa>
        {valor && <small>{detalhe(valor)}</small>}
        {erro && (
          <Mensagem $tipo="erro">
            Selecione {cliente ? "uma cliente" : "um serviço"} da lista.
          </Mensagem>
        )}
      </Campo>
      {aberto && (
        <div onMouseDown={(e) => e.preventDefault()}>
          <Contagem
            pagina={pagina}
            base={itens.length}
            nome={cliente ? "clientes" : "serviços"}
          />
          <div
            ref={opcoes}
            role="listbox"
            id={id + "-lista"}
            aria-label={rotulo}
          >
            {pagina.itens.map((i, n) => (
              <div
                role="option"
                key={i.id}
                id={id + "-" + n}
                aria-selected={ativo === n}
                onClick={() => {
                  if (!pendente) escolher(i);
                }}
              >
                <strong>{i.nome}</strong>
                <small>{detalhe(i)}</small>
              </div>
            ))}
          </div>
          {!pagina.total && (
            <small>
              Nenhum resultado. Tente outro nome
              {novo ? " ou cadastre abaixo" : ""}.
            </small>
          )}
          <Paginacao
            pagina={pagina}
            aoMudar={() => opcoes.current?.scrollTo(0, 0)}
          />
        </div>
      )}
      {novo && (
        <button
          type="button"
          onClick={() => {
            abrir(false);
            novo();
          }}
        >
          {cliente ? "+ Nova cliente" : "+ Novo serviço"}
        </button>
      )}
    </Seletor>
  );
}
