/**
 * Tokens do design system NailsJacone (ver DESIGN_SPEC.md).
 * Todo valor visual deve vir daqui; evite hex solto nos componentes.
 */
export const tema = {
  cores: {
    fundo: "#F7F7F5",
    superficie: "#FFFFFF",
    superficieSuave: "#F0F0EE",
    primaria: "#111111",
    primariaHover: "#30302F",
    primariaFundo: "#E9E9E6",
    sobrePrimariaFundo: "#111111",
    destaque: "#D6D6D2",
    tinta: "#111111",
    tintaSuave: "#5B5B57",
    linha: "#E1E1DD",
    perigo: "#A12A2A",
    perigoFundo: "#F7EEEE",
    sobrePerigoFundo: "#721D1D",
    pendente: "#844600",
    pendenteFundo: "#FFF1CE",
    mascara: "rgb(15 15 15 / 40%)",
    sucesso: "#12613C",
    sucessoFundo: "#E4F5EA",
  },
  raios: { sm: "4px", md: "7px", lg: "10px", pilula: "9999px" },
  sombras: {
    cartao: "none",
    flutuante: "none",
    foco: "0 0 0 3px rgba(17, 17, 17, 0.16)",
  },
  movimento: {
    estado: "150ms ease-out",
    cartao: "180ms cubic-bezier(0.2, 0, 0, 1)",
    entrada: "220ms cubic-bezier(0.2, 0, 0, 1)",
  },
  espacos: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
    xxl: "32px",
  },
  tamanho: {
    apoio: "0.875rem",
    corpo: "1rem",
    titulo: "clamp(1.75rem, 4vw, 2.125rem)",
    subtitulo: "1.2rem",
    toque: "48px",
  },
  fontes: {
    titulo: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  },
} as const;

export type Tema = typeof tema;
