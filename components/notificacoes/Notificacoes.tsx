"use client";

import type { CSSProperties } from "react";
import { Toaster } from "sonner";
import { useTheme } from "styled-components";

/** Monte uma única vez (em app/providers.tsx). As cores vêm do tema via variáveis CSS do sonner. */
export default function Notificacoes() {
  const { cores, raios, sombras } = useTheme();

  const estilo = {
    "--normal-bg": cores.superficie,
    "--normal-text": cores.tinta,
    "--normal-border": cores.linha,
    "--success-bg": cores.superficie,
    "--success-text": cores.tinta,
    "--success-border": cores.linha,
    "--error-bg": cores.perigoFundo,
    "--error-text": cores.sobrePerigoFundo,
    "--error-border": cores.destaque,
    "--border-radius": raios.lg,
    fontFamily: 'var(--fonte), "Plus Jakarta Sans", system-ui, sans-serif',
  } as CSSProperties;

  // Respeita a safe-area do Android (barra de gestos) e mantém o toast longe das bordas.
  const margem = { bottom: "calc(16px + env(safe-area-inset-bottom, 0px))" };

  return (
    <Toaster
      position="bottom-center"
      offset={margem}
      mobileOffset={margem}
      visibleToasts={3}
      duration={4000}
      gap={8}
      theme="light"
      containerAriaLabel="Notificações"
      style={estilo}
      toastOptions={{ style: { boxShadow: sombras.flutuante } }}
      icons={{
        success: (
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="10" cy="10" r="10" fill={cores.primaria} />
            <path
              d="M5.6 10.4l3 3 5.8-6.4"
              fill="none"
              stroke="#fff"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ),
      }}
    />
  );
}
