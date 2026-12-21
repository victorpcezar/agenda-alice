import type { MetadataRoute } from "next";
import { config } from "@/config/app";
import { tema } from "@/styles/foundation/theme";

// Necessário com `output: "export"`: gera o manifesto como arquivo estático.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: config.nomeNegocio,
    short_name: config.nomeNegocio,
    description: config.descricao,
    lang: "pt-BR",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: tema.cores.fundo,
    theme_color: tema.cores.primaria,
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
