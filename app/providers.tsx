"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "styled-components";
import StyledComponentsRegistry from "@/components/providers/StyledComponentsRegistry";
import { AgendaProvider } from "@/context/AgendaProvider";
import { GlobalStyle } from "@/styles/foundation/GlobalStyle";
import { tema } from "@/styles/foundation/theme";
import Cabecalho from "@/components/layout/Cabecalho";
import ProvedorMovimento from "@/components/providers/ProvedorMovimento";
import Notificacoes from "@/components/feedback/Notificacoes";
import RegistrarServiceWorker from "@/components/pwa/RegistrarServiceWorker";
import { useAgenda } from "@/context/AgendaProvider";

import { Mensagem } from "@/styles/primitives/ui";
function AvisoPersistencia() {
  const { erroPersistencia } = useAgenda();
  if (!erroPersistencia) return null;
  return (
    <Mensagem $tipo="erro" role="alert">
      {erroPersistencia} Seus dados podem não estar salvos neste aparelho.
      Acesse Dados e relatórios para exportar uma cópia.
    </Mensagem>
  );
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
