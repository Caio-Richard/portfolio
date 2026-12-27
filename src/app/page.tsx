import type { Metadata } from "next";
import { Portfolio } from "@/components/Portfolio";
import type { Locale } from "@/data/i18n";

interface PageProps {
  searchParams: Promise<{ lang?: string | string[] }>;
}

const share = {
  pt: {
    title: "Caio Richard, IA e automação",
    description:
      "Agentes de IA e automações que não perdem o fio. Portfólio de Caio Richard, analista de IA e automação em Teresópolis, RJ.",
    url: "/",
    image: "/share-pt.jpg",
    alt: "Caio Richard: agentes de IA e automações que não perdem o fio.",
    ogLocale: "pt_BR",
  },
  en: {
    title: "Caio Richard, AI and automation",
    description:
      "AI agents and automations that don't lose the thread. Portfolio of Caio Richard, AI and automation analyst in Teresópolis, Brazil.",
    url: "/?lang=en",
    image: "/share-en.jpg",
    alt: "Caio Richard: AI agents and automations that don't lose the thread.",
    ogLocale: "en_US",
  },
};

async function readLinkLocale({ searchParams }: PageProps): Promise<Locale | undefined> {
  const { lang } = await searchParams;
  return lang === "en" || lang === "pt" ? lang : undefined;
}

export async function generateMetadata(props: PageProps): Promise<Metadata> {
  const { title, description, url, image, alt, ogLocale } =
    share[(await readLinkLocale(props)) ?? "pt"];
  return {
    metadataBase: new URL("https://caio-richard-portfolio.vercel.app"),
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "Caio Richard",
      type: "website",
      locale: ogLocale,
      images: [{ url: image, width: 1200, height: 630, alt, type: "image/jpeg" }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function HomePage(props: PageProps) {
  return <Portfolio linkLocale={await readLinkLocale(props)} />;
}
