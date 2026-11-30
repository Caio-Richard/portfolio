import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Caio Richard — IA, Automação & RPA",
  description:
    "Portfólio de Caio Richard: Inteligência Artificial aplicada, agentes de IA, automação de processos (RPA) e pipelines de dados.",
  openGraph: {
    title: "Caio Richard — IA, Automação & RPA",
    description:
      "Projetos pessoais de IA e automação com código e deploy, além de arquiteturas e fluxos implementados em ambiente corporativo.",
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="antialiased bg-[var(--bg)] text-[var(--text)] selection:bg-[#D91636]/30 selection:text-[#F4F4F6]">
        {children}
      </body>
    </html>
  );
}
