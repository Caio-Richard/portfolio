import type { Metadata, Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

const title = "Caio Richard, IA e automação";
const description =
  "Agentes de IA e automações que não perdem o fio. Portfólio de Caio Richard, analista de IA e automação em Teresópolis, RJ.";

export const metadata: Metadata = {
  metadataBase: new URL("https://caio-richard-portfolio.vercel.app"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Caio Richard",
    type: "website",
    locale: "pt_BR",
    alternateLocale: ["en_US"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#143b3d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={jost.variable}>
      <body>{children}</body>
    </html>
  );
}
