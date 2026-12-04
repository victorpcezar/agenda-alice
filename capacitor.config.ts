import type { CapacitorConfig } from "@capacitor/cli";

// Valores literais (sem alias "@/"): este arquivo é lido pela CLI do Capacitor, fora do Next.
const configuracao: CapacitorConfig = {
  // ATENÇÃO: o appId identifica o app na Google Play e não pode mudar depois de publicado.
  appId: "br.com.nailsjacone.agenda",
  appName: "NailsJacone",
  // Pasta gerada por `next build` (output: "export").
  webDir: "out",
  android: {
    backgroundColor: "#FDF8F6",
  },
};

export default configuracao;
