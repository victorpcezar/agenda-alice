import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { config } from "@/config/app";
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
