import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atelier Aura | Design de Interiores",
  description: "A Elegância do seu Espaço em Harmonia. Design de Interiores e Arquitetura de alto padrão em São Paulo.",
  keywords: ["design de interiores", "arquitetura", "luxo", "são paulo", "residencial", "corporativo"],
  openGraph: {
    title: "Atelier Aura | Design de Interiores",
    description: "A Elegância do seu Espaço em Harmonia. Design de Interiores e Arquitetura de alto padrão em São Paulo.",
    type: "website",
    locale: "pt_BR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${playfair.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
