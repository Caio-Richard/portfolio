export type Locale = "pt" | "en";

export type LocalizedString = Record<Locale, string>;

export const uiCopy = {
  nav: {
    githubLabel: { pt: "GitHub", en: "GitHub" },
    linkedinLabel: { pt: "LinkedIn", en: "LinkedIn" },
    languageSwitchLabel: {
      pt: "Alternar idioma",
      en: "Switch language",
    },
  },
  hero: {
    eyebrow: {
      pt: "IA APLICADA · AUTOMAÇÃO (RPA) · AGENTES DE IA",
      en: "APPLIED AI · AUTOMATION (RPA) · AI AGENTS",
    },
    headline: {
      pt: "Sistemas, fluxos e agentes de IA que automatizam processos e escalam o conhecimento.",
      en: "AI agents, workflows, and automation systems that turn operational knowledge into scale.",
    },
    bio: {
      pt: "Atuo na interseção entre Inteligência Artificial aplicada, automação de processos (RPA), pipelines de dados e gestão de conhecimento em ambiente corporativo. Aqui registro as arquiteturas e automações reais que coloquei em produção, além dos próximos projetos autorais em construção.",
      en: "Working at the intersection of applied Artificial Intelligence, process automation (RPA), data pipelines, and corporate knowledge systems. Here I document real automation architectures shipped in production alongside upcoming personal projects.",
    },
    copyEmail: {
      pt: "Copiar e-mail",
      en: "Copy email",
    },
    emailCopied: {
      pt: "E-mail copiado",
      en: "Email copied",
    },
  },
  tabs: {
    personal: {
      label: { pt: "Projetos Pessoais", en: "Personal Projects" },
      description: {
        pt: "Agentes de IA, automações, pipelines de dados e ferramentas práticas com código-fonte e ambientes publicados.",
        en: "AI agents, automations, data pipelines, and practical tools with public source repositories and live deployments.",
      },
    },
    work: {
      label: { pt: "No Trabalho", en: "Professional Work" },
      description: {
        pt: "Fluxos de automação, arquiteturas com IA, pipelines e melhorias operacionais implementadas na prática — documentadas visualmente sem expor dados da empresa.",
        en: "Automation workflows, applied AI architectures, data pipelines, and operational improvements shipped in production — documented visually without exposing confidential company data.",
      },
    },
  },
  personal: {
    featuredBadge: { pt: "Destaque", en: "Featured" },
    liveDemo: { pt: "Acessar projeto", en: "Live demo" },
    sourceCode: { pt: "Repositório", en: "Source" },
    emptyBadge: { pt: "Em breve", en: "Soon" },
    emptyTitle: {
      pt: "Projetos pessoais em desenvolvimento",
      en: "Personal projects in progress",
    },
    emptyBody: {
      pt: "Estou estruturando meus primeiros projetos autorais focados em agentes de IA, automação (RPA) e pipelines de dados. Assim que forem publicados, aparecerão aqui com código-fonte e link para acesso.",
      en: "I am currently building my first open personal projects focused on AI agents, process automation (RPA), and data pipelines. Once shipped, they will appear here with public repositories and live links.",
    },
    visitGithub: {
      pt: "Acompanhar no GitHub",
      en: "Follow on GitHub",
    },
  },
  work: {
    ndaNoticeTitle: {
      pt: "Nota de confidencialidade",
      en: "Confidentiality notice",
    },
    ndaNoticeBody: {
      pt: "Por questões de privacidade corporativa e NDA, estes registros omitem nomes internos, capturas de tela e URLs privadas — focando na arquitetura real, decisões de automação e impacto operacional.",
      en: "Due to corporate privacy and NDA constraints, these case studies omit internal names, screenshots, and private URLs — focusing on real architecture, automation decisions, and operational impact.",
    },
    contextLabel: { pt: "Contexto", en: "Context" },
    implementationLabel: {
      pt: "O que foi feito na prática",
      en: "What was built",
    },
    currentStateLabel: {
      pt: "Como opera hoje",
      en: "How it runs today",
    },
    technicalNotesShow: {
      pt: "Ver detalhes técnicos",
      en: "View technical notes",
    },
    technicalNotesHide: {
      pt: "Ocultar detalhes técnicos",
      en: "Hide technical notes",
    },
  },
  footer: {
    builtWith: {
      pt: "Feito com Next.js & Tailwind CSS",
      en: "Built with Next.js & Tailwind CSS",
    },
    rights: {
      pt: "Portfólio focado em IA aplicada, automação e agentes.",
      en: "Portfolio focused on applied AI, automation, and agents.",
    },
  },
} as const;
