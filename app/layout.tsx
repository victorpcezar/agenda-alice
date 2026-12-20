import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { config } from "@/config/app";
import { tema } from "@/styles/theme";
import Providers from "./providers";

export const metadata: Metadata = {
  title: config.nomeNegocio,
  description: config.descricao,
  applicationName: config.nomeNegocio,
  appleWebApp: { capable: true, title: config.nomeNegocio, statusBarStyle: "default" },
  // Evita que telefones de clientes virem links automáticos com estilo próprio.
  formatDetection: { telephone: false },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
  },
};

// viewport-fit=cover: o app ocupa a tela toda; a safe-area é tratada no CSS (env(safe-area-inset-*)).
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: tema.cores.primaria,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("agenda.menu-lateral-recolhido")==="true"){document.documentElement.dataset.menuCompact="true"}}catch{}` }} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
