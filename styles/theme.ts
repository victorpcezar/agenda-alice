/**
 * Tokens do design system NailsJacone (ver DESIGN_SPEC.md).
 * Todo valor visual deve vir daqui; evite hex solto nos componentes.
 */
export const tema = {
  cores: {
    fundo: "#F5F6F7",
    superficie: "#FFFFFF",
    superficieSuave: "#F0F1F2",
    primaria: "#2457B2",
    primariaHover: "#1D478F",
    primariaFundo: "#E9EEF7",
    sobrePrimariaFundo: "#173A78",
    destaque: "#D8DCE1",
    tinta: "#16181B",
    tintaSuave: "#4A5058",
    linha: "#D9DDE2",
    perigo: "#A12A2A",
    perigoFundo: "#F7EEEE",
    sobrePerigoFundo: "#721D1D",
    sucesso: "#343A40",
    sucessoFundo: "#ECEEF0",
  },
  raios: { sm: "4px", md: "10px", lg: "16px", pilula: "9999px" },
  sombras: {
    cartao: "none",
    flutuante: "none",
    foco: "0 0 0 3px rgba(36, 87, 178, 0.18)",
  },
  movimento: {
    estado: "150ms ease-out",
    cartao: "180ms cubic-bezier(0.2, 0, 0, 1)",
    entrada: "220ms cubic-bezier(0.2, 0, 0, 1)",
  },
  fontes: {
    titulo: 'system-ui, -apple-system, "Segoe UI", sans-serif',
  },
} as const;

export type Tema = typeof tema;
