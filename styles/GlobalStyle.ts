import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  html { -webkit-text-size-adjust: 100%; }

  body {
    margin: 0;
    background: ${({ theme }) => theme.cores.fundo};
    color: ${({ theme }) => theme.cores.tinta};
    font-family: var(--fonte), "Plus Jakarta Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
    font-size: 1rem;
    line-height: 1.5;
  }

  ::selection {
    background: ${({ theme }) => theme.cores.primariaFundo};
    color: ${({ theme }) => theme.cores.sobrePrimariaFundo};
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.cores.primaria};
    outline-offset: 2px;
  }

  /* Remove só o movimento; transições de cor e opacidade continuam dando retorno visual. */
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation: none !important;
      transform: none !important;
      transition-property: color, background-color, border-color, box-shadow, opacity !important;
    }
  }
`;
