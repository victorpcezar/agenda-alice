import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { config } from "@/config/app";
import { tema } from "@/styles/theme";
import Providers from "./providers";

// Interface, formulários, preços e listas.
const fonteCorpo = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--fonte",
  display: "swap",
});

// Marca e títulos de página.
const fonteTitulo = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--fonte-titulo",
  display: "swap",
});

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
    <html lang="pt-BR" className={`${fonteCorpo.variable} ${fonteTitulo.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
