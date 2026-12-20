"use client";

import type { ReactNode } from "react";
import { useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { config } from "@/config/app";
import {
  AppShell, Conteudo, GrupoNav, IconeNav, ItemNav, ItemNavMobile, Marca, MarcaIcone, MarcaLinha,
  MobileHeader, Nav, NavegacaoMobile, NomeMarca, Sidebar, TextoNav, TituloGrupo, ToggleMenu,
} from "./Cabecalho.styles";

const CHAVE_MENU_RECOLHIDO = "agenda.menu-lateral-recolhido";

type LinkInfo = { href: string; rotulo: string; mobileRotulo: string; icone: "agenda" | "novo" | "clientes" | "servicos" | "relatorios" };
const LINKS: LinkInfo[] = [
  { href: "/", rotulo: config.rotulos.agenda, mobileRotulo: "Agenda", icone: "agenda" },
  { href: "/clientes", rotulo: config.rotulos.cliente.plural, mobileRotulo: "Clientes", icone: "clientes" },
  { href: "/novo-agendamento", rotulo: "Novo agendamento", mobileRotulo: "Novo", icone: "novo" },
  { href: "/servicos", rotulo: config.rotulos.servico.plural, mobileRotulo: "Serviços", icone: "servicos" },
  { href: "/dados", rotulo: "Relatórios", mobileRotulo: "Dados", icone: "relatorios" },
];
const GRUPOS: ReadonlyArray<{ titulo: string; links: LinkInfo[] }> = [
  { titulo: "Atendimento", links: [LINKS[0], LINKS[2]] },
  { titulo: "Cadastros", links: [LINKS[1], LINKS[3]] },
  { titulo: "Gestão", links: [LINKS[4]] },
];

function semBarraFinal(caminho: string): string {
  return caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;
}

function Icone({ tipo }: { tipo: LinkInfo["icone"] }) {
  const paths: Record<LinkInfo["icone"], ReactNode> = {
    agenda: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h3"/></>,
    novo: <path d="M12 5v14M5 12h14"/>,
    clientes: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></>,
    servicos: <><path d="M14 6 8 12M16 8l-6 6M7 14l-3 3 3 3 3-3M14 3l7 7M17 2l5 5"/></>,
    relatorios: <><path d="M4 19V5M4 19h17"/><path d="m7 15 4-4 3 2 5-6"/></>,
  };
  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[tipo]}</svg>;
}

export default function Cabecalho({ children }: { children: ReactNode }) {
  const caminho = semBarraFinal(usePathname() ?? "/");
  const [recolhido, setRecolhido] = useState(false);
  useLayoutEffect(() => {
    setRecolhido(document.documentElement.dataset.menuCompact === "true" || window.localStorage.getItem(CHAVE_MENU_RECOLHIDO) === "true");
  }, []);

  const alternarMenu = () => {
    const proximoEstado = !recolhido;
    window.localStorage.setItem(CHAVE_MENU_RECOLHIDO, String(proximoEstado));
    if (proximoEstado) document.documentElement.dataset.menuCompact = "true";
    else delete document.documentElement.dataset.menuCompact;
    setRecolhido(proximoEstado);
  };
  const ativo = (href: string) => caminho === href;

  return <AppShell>
    <Sidebar $compact={recolhido} aria-label="Menu principal">
      <MarcaLinha $compact={recolhido}>
        <Marca title={config.nomeNegocio}><MarcaIcone $compact={recolhido} aria-hidden="true">N</MarcaIcone><NomeMarca $compact={recolhido}>{config.nomeNegocio}</NomeMarca></Marca>
        <ToggleMenu type="button" onClick={alternarMenu} aria-label={recolhido ? "Expandir menu" : "Recolher menu"} data-tooltip={recolhido ? "Expandir menu" : "Recolher menu"}>
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d={recolhido ? "M9 4v16m6-11-3 3 3 3" : "M9 4v16m6-6 3 3-3 3"}/></svg>
        </ToggleMenu>
      </MarcaLinha>
      <Nav $compact={recolhido}>
        {GRUPOS.map(grupo => <GrupoNav key={grupo.titulo}>
          <TituloGrupo $compact={recolhido}>{grupo.titulo}</TituloGrupo>
          {grupo.links.map(link => <ItemNav key={link.href} href={link.href} $ativo={ativo(link.href)} $compact={recolhido} aria-current={ativo(link.href) ? "page" : undefined} aria-label={recolhido ? link.rotulo : undefined} title={recolhido ? link.rotulo : undefined}>
            <IconeNav $ativo={ativo(link.href)}><Icone tipo={link.icone}/></IconeNav><TextoNav $compact={recolhido}>{link.rotulo}</TextoNav>
          </ItemNav>)}
        </GrupoNav>)}
      </Nav>
    </Sidebar>
    <Conteudo $compact={recolhido}>
      <MobileHeader><Marca><MarcaIcone aria-hidden="true">N</MarcaIcone>{config.nomeNegocio}</Marca></MobileHeader>
      {children}
      <NavegacaoMobile aria-label="Navegação principal">
        {LINKS.map(link => <ItemNavMobile key={link.href} href={link.href} $ativo={ativo(link.href)} $principal={link.icone === "novo"} aria-current={ativo(link.href) ? "page" : undefined} aria-label={link.rotulo} title={link.rotulo}>
          <Icone tipo={link.icone}/><span>{link.mobileRotulo}</span>
        </ItemNavMobile>)}
      </NavegacaoMobile>
    </Conteudo>
  </AppShell>;
}
