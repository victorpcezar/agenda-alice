"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import StyledComponentsRegistry from "@/lib/registry";
import { AgendaProvider } from "@/context/AgendaProvider";
import { GlobalStyle } from "@/styles/GlobalStyle";
import { tema } from "@/styles/theme";
import Cabecalho from "@/components/Cabecalho";
import ProvedorMovimento from "@/components/ProvedorMovimento";
import Notificacoes from "@/components/Notificacoes";
import RegistrarServiceWorker from "@/components/RegistrarServiceWorker";
import { useAgenda } from "@/context/AgendaProvider";

function AvisoPersistencia() {
  const { erroPersistencia } = useAgenda();
  if (!erroPersistencia) return null;
  return <div role="alert" style={{ maxWidth: 960, margin: "12px auto", padding: "12px 20px", color: "#89192E", background: "#FDF2F4", border: "1px solid #E8B4B8", borderRadius: 12 }}>
    {erroPersistencia} Seus dados podem não estar salvos neste aparelho. Acesse Dados e relatórios para exportar uma cópia.
  </div>;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider theme={tema}>
        <GlobalStyle />
        <ProvedorMovimento>
          <AgendaProvider>
            <Cabecalho>
              <AvisoPersistencia />
              {children}
            </Cabecalho>
          </AgendaProvider>
          <Notificacoes />
          <RegistrarServiceWorker />
        </ProvedorMovimento>
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
}
