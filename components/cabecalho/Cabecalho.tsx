"use client";

import { usePathname } from "next/navigation";
import { config } from "@/config/app";
import { TRANSICAO } from "@/styles/movimento";
import { Barra, Conteudo, Indicador, ItemNav, Marca, Nav, Ponto } from "./Cabecalho.styles";

const { rotulos } = config;

const LINKS = [
  { href: "/", rotulo: rotulos.agenda },
  { href: "/clientes", rotulo: rotulos.cliente.plural },
  { href: "/servicos", rotulo: rotulos.servico.plural },
] as const;

// Com `trailingSlash: true` o caminho chega como "/clientes/"; normaliza para comparar com os hrefs.
function semBarraFinal(caminho: string): string {
  return caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;
}

export default function Cabecalho() {
  const caminho = semBarraFinal(usePathname() ?? "/");

  return (
    <Barra>
      <Conteudo>
        <Marca>
          {config.nomeNegocio}
          <Ponto aria-hidden="true">•</Ponto>
        </Marca>
        <Nav aria-label="Principal">
          {LINKS.map(({ href, rotulo }) => {
            const ativo = caminho === href;
            return (
              <ItemNav key={href} href={href} aria-current={ativo ? "page" : undefined}>
                {rotulo}
                {ativo && <Indicador layoutId="nav-ativa" transition={TRANSICAO.cartao} />}
              </ItemNav>
            );
          })}
        </Nav>
      </Conteudo>
    </Barra>
  );
}
