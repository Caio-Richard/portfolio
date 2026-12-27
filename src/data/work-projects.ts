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
  diagramVariant?: DiagramVariant;
  video?: {
    src: string;
    poster: string;
    label: LocalizedString;
    note: LocalizedString;
  };
}

/**
 * Registros reais de entregas em ambiente corporativo (sem exposição de dados sensíveis / NDA-safe).
 */
export const workProjects: WorkCaseStudy[] = [
  {
    "id": "ai-assistant-knowledge-base",
    "video": {
      "src": "/videos/o-fio-da-meada-720p.mp4",
      "poster": "/videos/o-fio-da-meada-capa.jpg",
      "label": {
        "pt": "O fio da meada: vídeo de 75 segundos sobre como melhorei as respostas de uma IA de atendimento",
        "en": "O fio da meada: a 75-second video, in Portuguese, on how I improved the answers of a support AI"
      },
      "note": {
        "pt": "O vídeo mede a resolução sobre todos os casos (2% → 18%). O texto abaixo considera só os casos ao alcance do assistente (17% → 41%).",
        "en": "The video (in Portuguese) measures resolution over all cases (2% → 18%). The text below counts only the cases within the assistant's reach (17% → 41%)."
      }
    },
    "index": "01",
    "period": {
      "pt": "Dez 2026",
      "en": "Dec 2026"
    },
    "domain": {
      "pt": "IA Aplicada & Base de Conhecimento",
      "en": "Applied AI & Knowledge Base"
    },
    "status": {
      "pt": "Em evolução",
      "en": "Ongoing"
    },
    "title": {
      "pt": "Base de conhecimento escrita para agentes de IA",
      "en": "A knowledge base written for AI agents"
    },
    "summary": {
      "pt": "Refiz a base de conhecimento de um assistente de IA de primeiro nível: entre os casos ao alcance dele, a resolução foi de 17% para 41% (estimativa).",
      "en": "I rebuilt the knowledge base of a first-line AI assistant: among the cases within its reach, resolution went from 17% to 41% (estimate)."
    },
    "context": {
      "pt": "A base tinha sido escrita para pessoas, não para um assistente de IA, e nos primeiros dias ele transferia a maioria dos clientes sem resolver.",
      "en": "The base had been written for people, not for an AI assistant, and in its first days the assistant handed most customers over without solving their case."
    },
    "implementation": {
      "pt": "Cruzei 410 artigos com o desempenho em atendimentos reais e criei um formato oculto ao cliente, escrito para instruir o agente de IA. Somei transcrições de vídeos, manuais técnicos e casos resolvidos, testei passos em ambiente de homologação e ajustei o comportamento do agente.",
      "en": "I matched 410 articles against performance in real conversations and created a format hidden from customers, written to instruct the AI agent. I added video transcripts, technical manuals and solved cases, tested procedures in a staging environment and tuned the agent's behavior."
    },
    "currentState": {
      "pt": "Os casos em que a base tinha a resposta foram de 35% para 69% (estimativa). No mesmo período a plataforma também mudou, então o ganho não vem só deste trabalho.",
      "en": "Cases where the base held the answer went from 35% to 69% (estimate). The platform also changed in the same period, so the gain does not come from this work alone."
    },
    "technicalNotes": [],
    "highlights": [
      {
        "label": {
          "pt": "Resolução",
          "en": "Resolution"
        },
        "value": {
          "pt": "17% → 41% (est.)",
          "en": "17% → 41% (est.)"
        }
      },
      {
        "label": {
          "pt": "Formato novo",
          "en": "New format"
        },
        "value": {
          "pt": "~320 páginas",
          "en": "~320 pages"
        }
      },
      {
        "label": {
          "pt": "Só link",
          "en": "Link-only replies"
        },
        "value": {
          "pt": "14% → 0%",
          "en": "14% → 0%"
        }
      }
    ],
    "stack": [
      "Generative AI",
      "AI Agents",
      "Knowledge Base"
    ]
  },
  {
    "id": "ai-support-evaluation",
    "index": "02",
    "period": {
      "pt": "Dez 2026",
      "en": "Dec 2026"
    },
    "domain": {
      "pt": "Análise de Dados & Avaliação de IA",
      "en": "Data Analysis & AI Evaluation"
    },
    "status": {
      "pt": "Entregue",
      "en": "Delivered"
    },
    "title": {
      "pt": "Medição da qualidade do atendimento por IA",
      "en": "Measuring the quality of AI-handled support"
    },
    "summary": {
      "pt": "Criei uma forma de saber o que o assistente resolve, onde erra e o que corrigir primeiro.",
      "en": "I created a way to know what the assistant solves, where it fails and what to fix first."
    },
    "context": {
      "pt": "Não havia como saber o que o assistente resolvia nem quais correções vinham primeiro.",
      "en": "There was no way to tell what the assistant was solving or which fixes should come first."
    },
    "implementation": {
      "pt": "Criei a coleta das conversas, os critérios de avaliação, uma nota de 0 a 10 e um relatório interativo com filtros por período e lista de prioridades.",
      "en": "I built the conversation collection, the evaluation criteria, a 0 to 10 score and an interactive report with period filters and a priority list."
    },
    "currentState": {
      "pt": "748 atendimentos avaliados um a um, com cinco etapas de evolução comparadas.",
      "en": "748 conversations evaluated one by one, with five stages of progress compared."
    },
    "technicalNotes": [],
    "highlights": [
      {
        "label": {
          "pt": "Avaliados",
          "en": "Evaluated"
        },
        "value": {
          "pt": "748 atendimentos",
          "en": "748 conversations"
        }
      }
    ],
    "stack": [
      "AI Evaluation",
      "Data Analysis",
      "Interactive Report"
    ]
  },
  {
    "id": "knowledge-method-kit",
    "index": "03",
    "period": {
      "pt": "Dez 2026",
      "en": "Dec 2026"
    },
    "domain": {
      "pt": "Gestão de Conhecimento",
      "en": "Knowledge Management"
    },
    "status": {
      "pt": "Em expansão",
      "en": "Rolling out"
    },
    "title": {
      "pt": "Método para levar a melhoria a outras equipes",
      "en": "A method to bring the improvement to other teams"
    },
    "summary": {
      "pt": "Transformei o trabalho em um kit que outras equipes podem seguir.",
      "en": "I turned the work into a kit other teams can follow."
    },
    "context": {
      "pt": "Outras equipes iam começar um trabalho parecido e não havia um roteiro pronto.",
      "en": "Other teams were about to start similar work and there was no ready-made playbook."
    },
    "implementation": {
      "pt": "Montei um kit de implementação em três fases, com guias, automações, modelo de relatório e testes com dados fictícios, criei um repositório no GitLab da empresa e treinei pessoas para aplicar o método. Apresentei o fluxo e os resultados a outras equipes, à diretoria e à presidência.",
      "en": "I built a three-phase rollout kit with guides, automations, a report template and tests with fictional data, set up a repository on the company's GitLab and trained people to apply the method. I presented the workflow and results to other teams, the directors and the company president."
    },
    "currentState": {
      "pt": "Cada apresentação termina com a discussão de como adotar o método: a própria equipe usando o kit, ou acompanhada por alguém que treinei. Já está sendo passado a outras equipes, com mais expansão prevista para o próximo ano.",
      "en": "Each session ends by deciding how to adopt the method: the team runs the kit on its own, or with support from someone I trained. It is already being handed to other teams, with further rollout planned for next year."
    },
    "technicalNotes": [],
    "highlights": [
      {
        "label": {
          "pt": "Apresentações",
          "en": "Sessions"
        },
        "value": {
          "pt": "6 (estimativa)",
          "en": "6 (estimate)"
        }
      }
    ],
    "stack": [
      "Documentation",
      "Automations",
      "GitLab",
      "Training"
    ]
  },

  {
    id: "support-knowledge-automation",
    index: "04",
    period: { pt: "Out — Dez 2026", en: "Oct — Dec 2026" },
    domain: {
      pt: "Automação & Base de Conhecimento para IA",
      en: "Automation & AI Knowledge Base",
    },
    status: {
      pt: "Concluído",
      en: "Completed",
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
      pt: "Eliminou o backlog inicial de ~70 páginas em 1 único dia (todas validadas). Depois foi substituída por um processo mais amplo de análise e criação de conteúdo com IA.",
      en: "Cleared the ~70-page backlog in 1 day (all validated). It was later replaced by a broader AI-driven process for analysing and writing content.",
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
