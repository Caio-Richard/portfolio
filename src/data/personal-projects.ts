import type { LocalizedString } from "./i18n";

export interface PersonalProject {
  id: string;
  title: string;
  description: LocalizedString;
  /** Site publicado, opcional. */
  liveUrl?: string;
  /** Repositório no GitHub, opcional. */
  repoUrl?: string;
}

/**
 * Projetos pessoais da seção "Retalhos". Enquanto a lista estiver vazia,
 * o site mostra o cartão "Na bancada". Exemplo:
 *
 * {
 *   id: "meu-agente",
 *   title: "Nome do projeto",
 *   description: { pt: "O que faz", en: "What it does" },
 *   liveUrl: "https://...",
 *   repoUrl: "https://github.com/Caio-Richard/...",
 * }
 */
export const personalProjects: PersonalProject[] = [];
