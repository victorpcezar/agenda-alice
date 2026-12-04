import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    min-height: 100dvh;
    margin: 0;
    background: ${({ theme }) => theme.cores.fundo};
    color: ${({ theme }) => theme.cores.tinta};
    font-family: var(--fonte), "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
    font-size: 1rem;
    line-height: 1.5;
    /* Mobile: sem flash cinza ao tocar e sem "puxar para recarregar" acidental no app instalado. */
    -webkit-tap-highlight-color: transparent;
    overscroll-behavior-y: contain;
  }

  /* Mobile: elimina o atraso de toque e o zoom por toque duplo nos controles. */
  button, a, input, select, label { touch-action: manipulation; }

  ::selection {
    background: ${({ theme }) => theme.cores.primariaFundo};
    color: ${({ theme }) => theme.cores.sobrePrimariaFundo};
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.cores.primaria};
    outline-offset: 2px;
  }

  /*
   * Movimento reduzido: o Framer Motion trata as animações via MotionConfig (reducedMotion="user").
   * Aqui só encurtamos as transições de CSS, mantendo o retorno de cor.
   * Não use "transform: none !important": quebraria o Framer Motion e o empilhamento dos toasts.
   */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { transition-duration: 0.01ms !important; }
  }
`;
