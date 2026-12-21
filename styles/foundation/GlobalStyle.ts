import { createGlobalStyle } from "styled-components";

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }

  :root {
    ${({ theme }) =>
      [theme.cores, theme.espacos, theme.tamanho, theme.raios]
        .map((tokens) =>
          Object.entries(tokens)
            .map(
              ([k, v]) =>
                "--" +
                (tokens === theme.raios ? "raio-" : "") +
                k +
                ":" +
                v +
                ";",
            )
            .join(""),
        )
        .join("")}
    --margem: max(var(--xl), env(safe-area-inset-left), env(safe-area-inset-right));
    --header: calc(64px + env(safe-area-inset-top));
    --rodape: var(--xl);
    --largura: 1192px;
    @media(min-width:1100px) and (max-height:850px){--header:54px}
    @media(max-width:900px){
      --header:calc(54px + env(safe-area-inset-top));
      --rodape:calc(84px + env(safe-area-inset-bottom));
      --margem:max(var(--md), env(safe-area-inset-left), env(safe-area-inset-right));
    }
  }
  html { scroll-padding: calc(var(--header) + var(--lg)) 0 var(--rodape); -webkit-text-size-adjust: 100%; }

  body {
    min-height: 100dvh;
    margin: 0;
    background: ${({ theme }) => theme.cores.fundo};
    color: ${({ theme }) => theme.cores.tinta};
    font-family: ${({ theme }) => theme.fontes.titulo};
    overflow-wrap:anywhere;
    font-variant-numeric:tabular-nums;
    padding-top:var(--header);
    font-size: var(--corpo);
    line-height: 1.5;
    /* Mobile: sem flash cinza ao tocar e sem "puxar para recarregar" acidental no app instalado. */
    -webkit-tap-highlight-color: transparent;
    overscroll-behavior-y: contain;
  }

  /* Mobile: elimina o atraso de toque e o zoom por toque duplo nos controles. */
  button, a, input, select, label { touch-action: manipulation; }

  a {color:inherit; display:inline-flex; align-items:center; min-height:var(--toque)}
  button {font:inherit; color:inherit; cursor:pointer; background:none; border:0; padding:0; min-height:var(--toque);min-width:var(--toque)}
  [data-sonner-toast] button[data-button] {min-height:var(--toque);flex-shrink:0}
  button:disabled{cursor:default;opacity:.55}
  button, a, input, select {max-width:100%}
  small {font-size:var(--apoio);color:var(--tintaSuave)}
  h1,h2,h3,p,ul,ol {margin:0}
  svg {flex-shrink:0}
  main:has([role=search]) li {scroll-margin-top:calc(var(--filtros,0px) + 32px)}
  body:has(dialog[open]){overflow:hidden}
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
