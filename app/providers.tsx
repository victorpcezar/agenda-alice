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

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider theme={tema}>
        <GlobalStyle />
        <ProvedorMovimento>
          <AgendaProvider>
            <Cabecalho />
            {children}
          </AgendaProvider>
          <Notificacoes />
          <RegistrarServiceWorker />
        </ProvedorMovimento>
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
}
