/**
 * Tokens do design system NailsJacone (ver DESIGN_SPEC.md).
 * Todo valor visual deve vir daqui; evite hex solto nos componentes.
 */
export const tema = {
  cores: {
    fundo: "#FDF8F6",
    superficie: "#FFFFFF",
    superficieSuave: "#FAF0ED",
    primaria: "#B85D6F",
    primariaHover: "#9E4859",
    primariaFundo: "#FFD9DE",
    sobrePrimariaFundo: "#5C1528",
    destaque: "#E8B4B8",
    tinta: "#3D2C2E",
    tintaSuave: "#7D6669",
    linha: "#EFE0DC",
    perigo: "#C94A5A",
    perigoFundo: "#FDF2F4",
    sobrePerigoFundo: "#89192E",
    sucesso: "#27704F",
    sucessoFundo: "#E1F2E9",
  },
  raios: { sm: "4px", md: "10px", lg: "16px", pilula: "9999px" },
  sombras: {
    cartao: "0 4px 20px -2px rgba(61, 44, 46, 0.05)",
    flutuante: "0 8px 28px -6px rgba(61, 44, 46, 0.18)",
    foco: "0 0 0 3px rgba(184, 93, 111, 0.12)",
  },
  movimento: {
    estado: "150ms ease-out",
    cartao: "180ms cubic-bezier(0.2, 0, 0, 1)",
    entrada: "220ms cubic-bezier(0.2, 0, 0, 1)",
  },
  fontes: {
    titulo: 'var(--fonte-titulo), "Playfair Display", Georgia, "Times New Roman", serif',
  },
} as const;

export type Tema = typeof tema;
