/** Todos os textos da página, em português e inglês. */
export const content = {
  nav: {
    work: { pt: "Trabalho", en: "Work" },
    contact: { pt: "Contato", en: "Contact" },
    language: { pt: "Idioma", en: "Language" },
    skip: { pt: "Ir para o conteúdo", en: "Skip to content" },
  },
  copied: { pt: "Copiado", en: "Copied" },
  hero: {
    title: { pt: "Agentes de IA e automações que", en: "AI agents and automations that" },
    titleAccent: { pt: "não perdem o fio.", en: "don't lose the thread." },
    lede: {
      pt: "Sou analista de IA e automação em Teresópolis, RJ. Transformo o que uma equipe sabe em fluxos e assistentes que resolvem, e meço se resolveram.",
      en: "I'm an AI and automation analyst in Teresópolis, Brazil. I turn what a team knows into workflows and assistants that solve things, then I measure whether they did.",
    },
    seeWork: { pt: "Ver o trabalho", en: "See the work" },
    copyEmail: { pt: "Copiar meu e-mail", en: "Copy my email" },
    hint: { pt: "Puxe o fio e solte", en: "Pull the thread and let go" },
  },
  knowledge: {
    tag: { pt: "Peça 1", en: "Piece 1" },
    meta: {
      pt: "Base de conhecimento para IA, dezembro de 2026, em evolução",
      en: "Knowledge base for AI, December 2026, ongoing",
    },
    title: {
      pt: "A base era escrita para pessoas. Reescrevi para a IA ler.",
      en: "The knowledge base was written for people. I rewrote it for the AI to read.",
    },
    intro: {
      pt: "Um assistente de primeiro nível transferia a maioria dos clientes sem resolver. Cruzei 410 artigos com atendimentos reais e criei um formato oculto ao cliente, feito para instruir o agente.",
      en: "A first-line assistant was handing most customers over without solving their case. I matched 410 articles against real conversations and created a format hidden from customers, written to instruct the agent.",
    },
    numbers: [
      {
        before: "17%",
        after: "41%",
        label: {
          pt: "de resolução entre os casos ao alcance do assistente (estimativa)",
          en: "resolution among cases within the assistant's reach (estimate)",
        },
      },
      {
        before: "35%",
        after: "69%",
        label: {
          pt: "dos casos com a resposta presente na base (estimativa)",
          en: "of cases where the base held the answer (estimate)",
        },
      },
      {
        before: "14%",
        after: "0%",
        label: {
          pt: "de respostas que eram só um link",
          en: "of replies that were just a link",
        },
      },
      {
        after: "~320",
        label: {
          pt: "páginas no formato novo, com transcrições de vídeos, manuais e casos resolvidos",
          en: "pages in the new format, with video transcripts, manuals and solved cases",
        },
      },
    ],
    caveat: {
      pt: "A plataforma também mudou no mesmo período, então o ganho não vem só deste trabalho.",
      en: "The platform also changed in the same period, so the gain does not come from this work alone.",
    },
  },
  doc: {
    switchLabel: { pt: "Formato do artigo", en: "Article format" },
    forPeople: { pt: "Para pessoas", en: "For people" },
    forAi: { pt: "Para a IA", en: "For the AI" },
    note: { pt: "Exemplo fictício", en: "Made-up example" },
    title: { pt: "O sistema não abre", en: "The system won't open" },
    people: [
      {
        pt: "Prezado usuário, pensando na sua melhor experiência, preparamos este material sobre situações que podem ocorrer na inicialização.",
        en: "Dear user, with your best experience in mind, we prepared this material about situations that may occur at startup.",
      },
      {
        pt: "Diversos fatores podem estar envolvidos, como rede, permissões ou atualizações. Recomendamos verificar cada um com atenção.",
        en: "Several factors may be involved, such as network, permissions or updates. We recommend checking each one carefully.",
      },
      {
        pt: "Caso o problema persista, entre em contato com a nossa equipe, que terá prazer em ajudar.",
        en: "If the problem persists, please contact our team, who will be happy to help.",
      },
      {
        pt: "Este artigo foi útil? Deixe sua avaliação e veja também outros conteúdos relacionados.",
        en: "Was this article helpful? Leave a rating and check out other related content.",
      },
    ],
    ai: [
      {
        term: { pt: "Situação", en: "Situation" },
        text: {
          pt: "O cliente diz que o sistema não abre.",
          en: "The customer says the system won't open.",
        },
      },
      {
        term: { pt: "Pergunte", en: "Ask" },
        text: {
          pt: "Aparece alguma mensagem? Acontece em um computador ou em todos?",
          en: "Is there a message? One computer or all of them?",
        },
      },
      {
        term: { pt: "Conduza", en: "Guide" },
        text: {
          pt: "Um passo por vez, esperando a confirmação antes do próximo.",
          en: "One step at a time, waiting for confirmation before the next.",
        },
      },
      {
        term: { pt: "Transfira se", en: "Hand over if" },
        text: {
          pt: "O erro continuar depois dos passos. Leve o que já foi testado.",
          en: "The error stays after the steps. Pass along what was tried.",
        },
      },
    ],
  },
  video: {
    src: { pt: "/videos/o-fio-da-meada-720p.mp4", en: "/videos/the-thread-en-720p.mp4" },
    poster: { pt: "/videos/o-fio-da-meada-capa.jpg", en: "/videos/the-thread-en-cover.jpg" },
    play: { pt: "Assistir ao vídeo, 75 segundos", en: "Watch the video, 75 seconds" },
    label: {
      pt: "O fio da meada: como melhorei as respostas de uma IA de atendimento",
      en: "Every conversation has a thread: how I improved the answers of a customer support AI",
    },
    note: {
      pt: "O fio da meada. O vídeo mede a resolução sobre todos os casos (2% → 18%). Os números acima contam só os casos ao alcance do assistente (17% → 41%).",
      en: "Every conversation has a thread. The video measures resolution over all cases (2% → 18%). The figures above count only cases within the assistant's reach (17% → 41%).",
    },
  },
  evaluation: {
    tag: { pt: "Peça 2", en: "Piece 2" },
    meta: { pt: "Avaliação de IA, entregue", en: "AI evaluation, delivered" },
    title: { pt: "Para corrigir, primeiro medi.", en: "Before fixing it, I measured it." },
    intro: {
      pt: "Criei a coleta das conversas, os critérios, uma nota de 0 a 10 e um relatório interativo que mostra o que o assistente resolve, onde erra e o que corrigir primeiro.",
      en: "I built the conversation collection, the criteria, a 0 to 10 score and an interactive report showing what the assistant solves, where it fails and what to fix first.",
    },
    facts: [
      {
        value: { pt: "748", en: "748" },
        label: { pt: "atendimentos avaliados um a um", en: "conversations evaluated one by one" },
      },
      {
        value: { pt: "5,4 → 7,2", en: "5.4 → 7.2" },
        label: { pt: "na nota de qualidade, de 0 a 10 (estimativa)", en: "on the quality score, 0 to 10 (estimate)" },
      },
      {
        value: { pt: "9% → 0,5%", en: "9% → 0.5%" },
        label: {
          pt: "de transferências para a equipe errada (estimativa)",
          en: "of handovers sent to the wrong team (estimate)",
        },
      },
    ],
  },
  chart: {
    title: { pt: "Cada mudança, medida dia a dia", en: "Every change, measured day by day" },
    legendSolved: { pt: "resolvido pela IA", en: "solved by the AI" },
    legendOther: { pt: "não resolvido pela IA", en: "not solved by the AI" },
    legendLine: { pt: "% do dia", en: "% of the day" },
    changes: { pt: "O que mudou", en: "What changed" },
    source: {
      pt: "Cada ponto de cruz é um caso real, de 4 a 24 de dezembro de 2026, pelo critério do relatório diário da equipe, que conta todos os casos. Casos classificados com IA.",
      en: "Each cross-stitch is a real case, December 4 to 24, 2026, by the criteria of the team's daily report, which counts every case. Cases classified with AI.",
    },
    description: {
      pt: "Casos resolvidos pela IA por dia. Use as setas para mudar de dia.",
      en: "Cases solved by the AI per day. Use the arrow keys to change the day.",
    },
  },
  cycle: {
    title: { pt: "Como a medição vira melhoria", en: "How measuring turns into improvement" },
    intro: {
      pt: "O mesmo ciclo se repete. No período do gráfico, os casos em que faltava instrução ou passo na base caíram de 28% para 10%, também pelo critério do relatório da equipe.",
      en: "The same cycle repeats. In the period charted above, cases where the base lacked an instruction or a step fell from 28% to 10%, also by the criteria of the team's report.",
    },
    again: { pt: "e o ciclo recomeça", en: "and the cycle starts again" },
    steps: [
      {
        name: { pt: "Coletar", en: "Collect" },
        text: {
          pt: "As conversas do dia entram na análise com os dados pessoais mascarados.",
          en: "The day's conversations enter the analysis with personal data masked.",
        },
      },
      {
        name: { pt: "Avaliar", en: "Evaluate" },
        text: {
          pt: "A IA julga caso a caso, por critérios calibrados antes com uma pessoa.",
          en: "The AI judges case by case, against criteria calibrated with a person first.",
        },
      },
      {
        name: { pt: "Priorizar", en: "Prioritize" },
        text: {
          pt: "O relatório mostra o que falhou, por quê e o que corrigir primeiro.",
          en: "The report shows what failed, why, and what to fix first.",
        },
      },
      {
        name: { pt: "Corrigir", en: "Fix" },
        text: {
          pt: "Cada passo é conferido em ambiente de testes. O que não se confirma fica segurado.",
          en: "Each step is checked in a test environment. Anything unconfirmed is held back.",
        },
      },
      {
        name: { pt: "Publicar", en: "Publish" },
        text: {
          pt: "Só com aprovação. Depois, um teste confirma se a IA encontra o conteúdo.",
          en: "Only once approved. Then a test confirms the AI can find the content.",
        },
      },
    ],
  },
  care: {
    title: { pt: "Etiqueta de cuidados", en: "Care label" },
    subtitle: { pt: "Como os dados são tratados", en: "How the data is handled" },
    items: [
      {
        icon: "password",
        text: { pt: "A IA não lê nem digita senhas.", en: "The AI never reads or types passwords." },
      },
      {
        icon: "mask",
        text: {
          pt: "Dados pessoais mascarados. O relatório não leva nomes nem contatos.",
          en: "Personal data is masked. The report carries no names or contact details.",
        },
      },
      {
        icon: "read",
        text: {
          pt: "Sistemas da empresa só para leitura, com poucas exceções combinadas.",
          en: "Company systems are read-only, with a few agreed exceptions.",
        },
      },
      {
        icon: "approve",
        text: {
          pt: "Nada é publicado sem a aprovação de uma pessoa.",
          en: "Nothing is published without a person's approval.",
        },
      },
    ],
  },
  kit: {
    tag: { pt: "Peça 3", en: "Piece 3" },
    meta: { pt: "Gestão de conhecimento, em expansão", en: "Knowledge management, rolling out" },
    title: {
      pt: "O trabalho virou molde para outras equipes.",
      en: "The work became a pattern other teams can cut from.",
    },
    intro: {
      pt: "Um kit de implementação em três fases, num repositório no GitLab da empresa, e treinamento para quem vai aplicar.",
      en: "A three-phase rollout kit in a repository on the company's GitLab, plus training for the people applying it.",
    },
    parts: [
      {
        title: { pt: "Guias", en: "Guides" },
        text: {
          pt: "O roteiro das três fases, para a equipe seguir sozinha.",
          en: "The path through the three phases, so a team can follow it alone.",
        },
      },
      {
        title: { pt: "Automações", en: "Automations" },
        text: {
          pt: "As partes repetitivas do método, já prontas.",
          en: "The repetitive parts of the method, ready to run.",
        },
      },
      {
        title: { pt: "Relatório", en: "Report" },
        text: {
          pt: "Um modelo para comparar antes e depois.",
          en: "A template to compare before and after.",
        },
      },
      {
        title: { pt: "Testes", en: "Tests" },
        text: {
          pt: "Com dados fictícios, para experimentar sem expor ninguém.",
          en: "With made-up data, to try it without exposing anyone.",
        },
      },
    ],
    facts: [
      {
        value: { pt: "6 apresentações", en: "6 sessions" },
        label: {
          pt: "para outras equipes, diretoria e presidência (estimativa)",
          en: "for other teams, the directors and the company president (estimate)",
        },
      },
      {
        value: { pt: "Em expansão", en: "Rolling out" },
        label: {
          pt: "o método está sendo passado a outras equipes, sozinhas ou com alguém que treinei",
          en: "the method is being handed to other teams, on their own or with someone I trained",
        },
      },
    ],
  },
  offcuts: {
    tag: { pt: "Retalhos", en: "Offcuts" },
    meta: { pt: "o que veio antes e o que vem depois", en: "what came before and what comes next" },
    pipelineWhen: {
      pt: "Outubro a dezembro de 2026, concluído",
      en: "October to December 2026, completed",
    },
    pipelineTitle: { pt: "Artigos direto do e-mail", en: "Articles straight from email" },
    pipelineText: {
      pt: "E-mail etiquetado virava Google Docs e depois página no Confluence, sem duplicar. Zerou uma fila de cerca de 70 páginas em um dia. Depois foi substituído por um processo maior com IA.",
      en: "A tagged email became a Google Doc, then a Confluence page, with no duplicates. It cleared a backlog of about 70 pages in a day, and was later replaced by a broader AI process.",
    },
    benchTitle: { pt: "Na bancada", en: "On the workbench" },
    benchText: {
      pt: "Projetos pessoais de agentes de IA, automação e dados. Entram aqui quando tiverem código e link.",
      en: "Personal projects on AI agents, automation and data. They land here once there is code and a link.",
    },
    benchLink: { pt: "Acompanhar no GitHub", en: "Follow on GitHub" },
    live: { pt: "Abrir projeto", en: "Open project" },
    source: { pt: "Ver código", en: "See the code" },
  },
  contact: {
    title: { pt: "Qual é o", en: "What is your company's" },
    titleAccent: { pt: "fio solto", en: "loose thread?" },
    titleEnd: { pt: "da sua empresa?", en: "" },
    topicLabel: { pt: "Assunto da mensagem", en: "Message topic" },
    subject: { pt: "Vi seu portfólio", en: "I saw your portfolio" },
    send: { pt: "Enviar por e-mail", en: "Send by email" },
    copy: { pt: "Copiar mensagem", en: "Copy message" },
    topics: [
      {
        label: { pt: "Atendimento repetitivo", en: "Repetitive support" },
        message: {
          pt: "Oi, Caio! Vi seu portfólio. Minha equipe responde as mesmas perguntas o tempo todo e queria entender se um agente de IA ajuda.",
          en: "Hi Caio! I saw your portfolio. My team answers the same questions over and over, and I'd like to know if an AI agent would help.",
        },
      },
      {
        label: { pt: "Tarefa manual todo dia", en: "A manual daily task" },
        message: {
          pt: "Oi, Caio! Vi seu portfólio. Tenho uma tarefa manual que se repete todo dia e queria saber se dá para automatizar.",
          en: "Hi Caio! I saw your portfolio. I have a manual task that repeats every day and want to know if it can be automated.",
        },
      },
      {
        label: { pt: "Conhecimento espalhado", en: "Scattered knowledge" },
        message: {
          pt: "Oi, Caio! Vi seu portfólio. O conhecimento da minha empresa está espalhado e eu queria organizar para as pessoas e para a IA.",
          en: "Hi Caio! I saw your portfolio. My company's knowledge is scattered and I want to organize it for people and for AI.",
        },
      },
      {
        label: { pt: "Tenho uma vaga", en: "I'm hiring" },
        message: {
          pt: "Oi, Caio! Vi seu portfólio. Tenho uma vaga em IA e automação e queria conversar.",
          en: "Hi Caio! I saw your portfolio. I have an AI and automation role and would like to talk.",
        },
      },
    ],
  },
  privacy: {
    pt: "Por privacidade corporativa, este portfólio omite nomes internos, capturas de tela e endereços privados.",
    en: "For corporate privacy, this portfolio leaves out internal names, screenshots and private addresses.",
  },
} as const;
