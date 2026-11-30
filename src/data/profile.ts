import type { Locale, LocalizedString } from "./i18n";

export interface Profile {
  name: string;
  handle: string;
  email: string;
  githubUrl: string;
  linkedinUrl?: string;
  role: LocalizedString;
  location: LocalizedString;
  focusAreas: Record<Locale, string[]>;
}

export const profile: Profile = {
  name: "Caio Richard",
  handle: "Caio-Richard",
  email: "caiorichard2004@gmail.com",
  githubUrl: "https://github.com/Caio-Richard",
  linkedinUrl: "https://www.linkedin.com/in/caio-richard-125192204/",
  role: {
    pt: "Analista de IA & Automação (RPA)",
    en: "AI & Automation Analyst (RPA)",
  },
  location: {
    pt: "Teresópolis, RJ · Brasil",
    en: "Teresópolis, RJ · Brazil",
  },
  focusAreas: {
    pt: [
      "Agentes de IA",
      "RPA",
      "Python",
      "n8n",
      "Langflow",
      "Pipelines de Dados",
      "SQL",
    ],
    en: [
      "AI Agents",
      "RPA",
      "Python",
      "n8n",
      "Langflow",
      "Data Pipelines",
      "SQL",
    ],
  },
};
