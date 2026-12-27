import type { LocalizedString } from "./i18n";

export interface DailyResult {
  /** Dia de dezembro de 2026. */
  day: number;
  /** Casos em que havia um problema do produto para o assistente tratar. */
  cases: number;
  solved: number;
  event?: { name: LocalizedString; detail: LocalizedString };
  /** Ressalva mostrada quando o dia é selecionado. */
  note?: LocalizedString;
}

/** Fonte: relatório diário da equipe, de 04 a 24/12/2026 (dias úteis com contagem de casos). */
export const dailyResults: DailyResult[] = [
  { day: 4, cases: 29, solved: 1 },
  {
    day: 7,
    cases: 26,
    solved: 4,
    event: {
      name: { pt: "Base nova", en: "New base" },
      detail: {
        pt: "O assistente passou a ler só o conteúdo no formato novo.",
        en: "The assistant started reading only the content in the new format.",
      },
    },
  },
  { day: 8, cases: 27, solved: 4 },
  {
    day: 9,
    cases: 43,
    solved: 9,
    event: {
      name: { pt: "Novo comportamento", en: "New behavior" },
      detail: {
        pt: "Entraram as novas regras de conversa e de transferência.",
        en: "New rules for conversation and handover went live.",
      },
    },
  },
  { day: 10, cases: 40, solved: 3 },
  { day: 11, cases: 64, solved: 7 },
  { day: 14, cases: 52, solved: 3 },
  {
    day: 15,
    cases: 63,
    solved: 12,
    event: {
      name: { pt: "Revisão e modelo novo", en: "Revision and new model" },
      detail: {
        pt: "87 conteúdos criados ou revisados. No mesmo dia, a plataforma trocou o modelo de IA por um mais forte.",
        en: "87 pieces of content created or revised. On the same day, the platform moved to a stronger AI model.",
      },
    },
  },
  { day: 16, cases: 41, solved: 6 },
  { day: 17, cases: 54, solved: 9 },
  { day: 18, cases: 52, solved: 5 },
  { day: 21, cases: 49, solved: 13 },
  {
    day: 22,
    cases: 33,
    solved: 2,
    event: {
      name: { pt: "Falha na busca", en: "Search outage" },
      detail: {
        pt: "A busca da plataforma parou de devolver o conteúdo e a resolução caiu. A falha foi corrigida no mesmo dia.",
        en: "The platform's search stopped returning content and resolution dropped. The fault was fixed the same day.",
      },
    },
  },
  { day: 23, cases: 48, solved: 9 },
  {
    day: 24,
    cases: 11,
    solved: 5,
    note: {
      pt: "Véspera de Natal, com poucos casos: um só já muda bastante a porcentagem.",
      en: "Christmas Eve, with few cases: a single one shifts the percentage a lot.",
    },
  },
];
