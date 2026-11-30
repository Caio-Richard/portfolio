import type { LocalizedString } from "./i18n";

export type DiagramVariant = "email-drive-confluence";

export interface WorkHighlight {
  label: LocalizedString;
  value: LocalizedString;
}

export interface WorkCaseStudy {
  id: string;
  index: string;
  period: LocalizedString;
  domain: LocalizedString;
  status: LocalizedString;
  title: LocalizedString;
  summary: LocalizedString;
  context: LocalizedString;
  implementation: LocalizedString;
  currentState: LocalizedString;
  technicalNotes: LocalizedString[];
  highlights: WorkHighlight[];
  stack: string[];
  diagramVariant: DiagramVariant;
}

/**
 * Registros reais de entregas em ambiente corporativo (sem exposição de dados sensíveis / NDA-safe).
 */
export const workProjects: WorkCaseStudy[] = [
  {
    id: "support-knowledge-automation",
    index: "01",
    period: { pt: "2025 — Atual", en: "2025 — Present" },
    domain: {
      pt: "Automação & Base de Conhecimento para IA",
      en: "Automation & AI Knowledge Base",
    },
    status: {
      pt: "Em produção",
      en: "In production",
    },
    title: {
      pt: "Pipeline automatizado de criação de artigos na base de conhecimento e IA",
      en: "Automated article creation pipeline for support & corporate AI knowledge base",
    },
    summary: {
      pt: "Automação ponta a ponta que transformou pedidos de artigos por e-mail em páginas padronizadas no Confluence Cloud com deduplicação por ID, zerando uma fila reprimida e alimentando tanto o autoatendimento quanto a IA interna.",
      en: "End-to-end automation converting tagged email requests into standardized Confluence Cloud knowledge articles with file-ID deduplication, clearing a 70-article backlog and feeding both self-service support and corporate AI.",
    },
    context: {
      pt: "Quando um problema de cliente se torna recorrente no suporte, instrutores da área de treinamento precisam publicar artigos rápidos (~30 min cada) para desafogar a fila de atendimento e alimentar a IA interna. Com a agenda apertada da equipe, mais de 70 artigos externos e internos haviam se acumulado sem publicação.",
      en: "When support tickets spike around recurring issues, training instructors must publish quick help articles (~30 min each) to relieve ticket queues and feed the corporate AI assistant. Tight instructor schedules caused ~70 external and internal articles to pile up.",
    },
    implementation: {
      pt: "Construí um pipeline em duas etapas: no Google Workspace Studio, e-mails marcados com a etiqueta específica têm sua estrutura copiada automaticamente para um Google Docs salvo em uma pasta dedicada no Drive; à meia-noite, uma automação no Confluence Cloud consulta os arquivos das últimas 24h, cria a página no template definido com metadados (data, autor e ID do arquivo) e valida via consulta se aquele ID já gerou publicação antes de gravar.",
      en: "Built a two-stage pipeline: Google Workspace Studio detects tagged emails, mirrors their exact structure into a Google Doc in a dedicated Drive folder; then a daily 00:00 Confluence Cloud automation queries files from the last 24h, generates standardized pages with metadata (creation date, author, source file ID), and checks the file ID to block duplicates.",
    },
    currentState: {
      pt: "Eliminou o backlog inicial de ~70 páginas em 1 único dia (todas validadas) e já soma mais de 120 artigos publicados automaticamente na rotina diária. Após cada execução, a supervisão recebe e-mail com horário e links diretos para revisão; uma nova versão em andamento vai eliminar a etapa de e-mail e expandir o fluxo para todas as linhas de produto.",
      en: "Cleared the ~70-page backlog in 1 day (all validated) and has generated 120+ articles total in daily production. After each run, the supervisor receives an automated email with timestamp and direct page links for fast review; an ongoing iteration removes the email step and scales across all product lines.",
    },
    technicalNotes: [
      {
        pt: "Janela incremental de 24 horas na consulta ao Google Drive para processar apenas entradas novas a cada virada de dia.",
        en: "24-hour incremental query window against Google Drive so each midnight run inspects only newly arrived files.",
      },
      {
        pt: "Idempotência garantida pelo ID único do arquivo de origem gravado nos metadados da página e verificado via consulta antes da criação.",
        en: "Idempotency enforced via source-file ID stored in page metadata and queried before creation to prevent duplicate articles.",
      },
      {
        pt: "Atende duas frentes simultâneas: artigos externos para autoatendimento do cliente e artigos internos ingeridos pela IA assistente do sistema.",
        en: "Serves dual targets: external self-service articles to deflect support tickets and internal knowledge articles ingested by the corporate AI assistant.",
      },
      {
        pt: "Notificação automática pós-execução (human-in-the-loop) com horário e links diretos para conferência rápida pela liderança.",
        en: "Automated post-run notification (human-in-the-loop) containing execution time and direct links for rapid leadership verification.",
      },
    ],
    highlights: [
      {
        label: { pt: "Backlog inicial", en: "Initial backlog" },
        value: { pt: "~70 páginas em 1 dia", en: "~70 pages in 1 day" },
      },
      {
        label: { pt: "Em produção", en: "In production" },
        value: { pt: "120+ artigos gerados", en: "120+ articles created" },
      },
      {
        label: { pt: "Ganho por item", en: "Time saved" },
        value: { pt: "~30 min → automático", en: "~30 min → automated" },
      },
    ],
    stack: [
      "Google Workspace Studio",
      "Google Drive",
      "Confluence Cloud",
      "Automations",
      "Deduplication",
      "AI Knowledge Base",
    ],
    diagramVariant: "email-drive-confluence",
  },
];
