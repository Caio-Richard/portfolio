import type { LocalizedString } from "./i18n";

export interface PersonalProject {
  id: string;
  index: string;
  year: string;
  title: string;
  tagline: LocalizedString;
  description: LocalizedString;
  /** Caminho relativo em /public/images/projects/ */
  image: string;
  imageAlt: LocalizedString;
  stack: string[];
  /** URL do site publicado (Vercel, Netlify, etc.) — opcional */
  liveUrl?: string;
  /** URL do repositório no GitHub — opcional */
  repoUrl?: string;
  featured?: boolean;
}

/**
 * Adicione aqui seus projetos pessoais reais conforme forem sendo desenvolvidos.
 * Exemplo de formato:
 *
 * {
 *   id: "meu-agente",
 *   index: "01",
 *   year: "2026",
 *   title: "Nome do Projeto",
 *   tagline: { pt: "Resumo curto", en: "Short tagline" },
 *   description: { pt: "Descrição prática...", en: "Practical description..." },
 *   image: "/images/projects/project-01.svg",
 *   imageAlt: { pt: "Descrição da imagem", en: "Image description" },
 *   stack: ["Python", "Langflow", "n8n"],
 *   liveUrl: "https://...",
 *   repoUrl: "https://github.com/Caio-Richard/...",
 *   featured: true,
 * }
 */
export const personalProjects: PersonalProject[] = [];
