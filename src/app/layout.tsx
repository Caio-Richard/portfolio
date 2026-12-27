import type { Viewport } from "next";
import { Jost } from "next/font/google";
import "./globals.css";

const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });

export const viewport: Viewport = { themeColor: "#143b3d", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={jost.variable}>
      <body>{children}</body>
    </html>
  );
}
