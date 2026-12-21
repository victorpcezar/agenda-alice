"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { config } from "@/config/app";
import Link from "next/link";
import { Topo, Voltar } from "@/styles/components/layout/Cabecalho.styles";
import { dataRelativaCampo, formatarDataBR } from "@/lib/format";
type LinkInfo = {
  href: string;
  rotulo: string;
  mobileRotulo: string;
  icone: "agenda" | "novo" | "clientes" | "servicos" | "relatorios";
};
const LINKS: LinkInfo[] = [
  {
    href: "/",
    rotulo: config.rotulos.agenda,
    mobileRotulo: "Agenda",
    icone: "agenda",
  },
  {
    href: "/clientes",
    rotulo: config.rotulos.cliente.plural,
    mobileRotulo: "Clientes",
    icone: "clientes",
  },
  {
    href: "/novo-agendamento",
    rotulo: "Novo agendamento",
    mobileRotulo: "Novo",
    icone: "novo",
  },
  {
    href: "/servicos",
    rotulo: config.rotulos.servico.plural,
    mobileRotulo: "Serviços",
    icone: "servicos",
  },
  {
    href: "/dados",
    rotulo: "Relatórios",
    mobileRotulo: "Dados",
    icone: "relatorios",
  },
];
function semBarraFinal(caminho: string): string {
  return caminho.length > 1 ? caminho.replace(/\/+$/, "") : caminho;
}

function Icone({ tipo }: { tipo: LinkInfo["icone"] }) {
  const paths: Record<LinkInfo["icone"], ReactNode> = {
    agenda: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18M8 14h3" />
      </>
    ),
    novo: <path d="M12 5v14M5 12h14" />,
    clientes: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    servicos: (
      <>
        <path d="M14 6 8 12M16 8l-6 6M7 14l-3 3 3 3 3-3M14 3l7 7M17 2l5 5" />
      </>
    ),
    relatorios: (
      <>
        <path d="M4 19V5M4 19h17" />
        <path d="m7 15 4-4 3 2 5-6" />
      </>
    ),
  };
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[tipo]}
    </svg>
  );
}

export default function Cabecalho({ children }: { children: ReactNode }) {
  const caminho = semBarraFinal(usePathname() ?? "/");
  const [mostrar, setMostrar] = useState(false);
  useEffect(() => {
    const rolar = () => setMostrar(window.scrollY > window.innerHeight * 1.5);
    rolar();
    window.addEventListener("scroll", rolar, { passive: true });
    return () => window.removeEventListener("scroll", rolar);
  }, []);
  return (
    <>
      <Topo>
        <div>
          <strong>
            <span aria-hidden>N</span>
            {config.nomeNegocio}
          </strong>
          <time suppressHydrationWarning>
            {formatarDataBR(dataRelativaCampo(0))}
          </time>
          <nav aria-label="Navegação principal">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-label={l.rotulo}
                data-novo={l.icone === "novo" || undefined}
                aria-current={
                  caminho === l.href || caminho.startsWith(l.href + "/")
                    ? "page"
                    : undefined
                }
              >
                <Icone tipo={l.icone} />
                <span className="desktop">{l.rotulo}</span>
                <span className="mobile">{l.mobileRotulo}</span>
              </Link>
            ))}
          </nav>
        </div>
      </Topo>
      {children}
      {mostrar && (
        <Voltar
          aria-label="Voltar ao topo"
          onClick={() => window.scrollTo(0, 0)}
        >
          ↑
        </Voltar>
      )}
    </>
  );
}
