"use client";

import { usePathname } from "next/navigation";
import { config } from "@/config/app";
import { Barra, Conteudo, ItemNav, Marca, Nav, Ponto } from "./Cabecalho.styles";

const { rotulos } = config;

const LINKS = [
  { href: "/", rotulo: rotulos.agenda },
  { href: "/clientes", rotulo: rotulos.cliente.plural },
  { href: "/servicos", rotulo: rotulos.servico.plural },
] as const;

export default function Cabecalho() {
  const caminho = usePathname();

  return (
    <Barra>
      <Conteudo>
        <Marca>
          {config.nomeNegocio}
          <Ponto aria-hidden="true">•</Ponto>
        </Marca>
        <Nav aria-label="Principal">
          {LINKS.map(({ href, rotulo }) => (
            <ItemNav
              key={href}
              href={href}
              $ativo={caminho === href}
              aria-current={caminho === href ? "page" : undefined}
            >
              {rotulo}
            </ItemNav>
          ))}
        </Nav>
      </Conteudo>
    </Barra>
  );
}
