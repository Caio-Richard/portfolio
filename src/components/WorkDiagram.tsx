import { Fragment } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { Locale, LocalizedString } from "@/data/i18n";
import type { DiagramVariant } from "@/data/work-projects";

interface WorkDiagramProps {
  variant: DiagramVariant;
  locale: Locale;
}

interface DiagramNode {
  step: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  detail: LocalizedString;
  isCore?: boolean;
  coreBadge?: LocalizedString;
}

interface DiagramSpec {
  caption: LocalizedString;
  statusLabel: LocalizedString;
  nodes: [DiagramNode, DiagramNode, DiagramNode, DiagramNode];
  secondaryLabel: LocalizedString;
  secondaryDetail: LocalizedString;
}

const diagramSpecs: Record<DiagramVariant, DiagramSpec> = {
  "email-drive-confluence": {
    caption: {
      pt: "GOOGLE WORKSPACE STUDIO → DRIVE → CONFLUENCE CLOUD",
      en: "GOOGLE WORKSPACE STUDIO → DRIVE → CONFLUENCE CLOUD",
    },
    statusLabel: {
      pt: "ROTINA DIÁRIA · 00:00",
      en: "DAILY RUN · 00:00",
    },
    nodes: [
      {
        step: "01",
        title: { pt: "Captura por Etiqueta", en: "Tag-Based Capture" },
        subtitle: { pt: "E-mail → Google Docs", en: "Email → Google Docs" },
        detail: {
          pt: "Lê e-mails etiquetados e salva doc estruturado no Drive",
          en: "Reads tagged emails and saves structured Doc to Drive",
        },
      },
      {
        step: "02",
        title: {
          pt: "Ingestão & Deduplicação",
          en: "Ingestion & Deduplication",
        },
        subtitle: {
          pt: "Drive 24h → Confluence",
          en: "Drive 24h → Confluence",
        },
        detail: {
          pt: "Consulta arquivos das últimas 24h e valida o ID de origem",
          en: "Queries last 24h files and checks source ID before write",
        },
        isCore: true,
        coreBadge: { pt: "CORE · 00H", en: "CORE · 00H" },
      },
      {
        step: "03",
        title: { pt: "Publicação Estruturada", en: "Structured Publishing" },
        subtitle: { pt: "Template + Metadados", en: "Template + Metadata" },
        detail: {
          pt: "Cria página com data, autor e ID para suporte e IA interna",
          en: "Creates page with date, author & ID for support & AI",
        },
      },
      {
        step: "04",
        title: { pt: "Notificação & Revisão", en: "Alert & Review" },
        subtitle: { pt: "Human-in-the-loop", en: "Human-in-the-loop" },
        detail: {
          pt: "Envia e-mail com horário e links diretos para conferência",
          en: "Emails timestamp and direct links for quick verification",
        },
      },
    ],
    secondaryLabel: {
      pt: "Idempotência por ID de arquivo · Zero duplicação",
      en: "Source-file-ID idempotency · Zero duplicates",
    },
    secondaryDetail: {
      pt: "Evolução em andamento: eliminar etapa de e-mail e escalar para todas as linhas",
      en: "In progress: removing email step and scaling across all product lines",
    },
  },
};

export function WorkDiagram({ variant, locale }: WorkDiagramProps) {
  const spec = diagramSpecs[variant];

  return (
    <div
      className="dot-grid w-full border-b border-[var(--border)] px-6 py-6 sm:px-8 sm:py-7"
      role="region"
      aria-label={spec.caption[locale]}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.14em] text-[var(--text-muted)]">
        <span>{spec.caption[locale]}</span>
        <span className="inline-flex items-center gap-2 text-[var(--text-secondary)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span>{spec.statusLabel[locale]}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)_24px_minmax(0,1fr)_24px_minmax(0,1fr)] md:items-stretch md:gap-2">
        {spec.nodes.map((node, idx) => {
          const isLast = idx === spec.nodes.length - 1;
          const isAccentConnector = Boolean(node.isCore);

          return (
            <Fragment key={node.step}>
              <div
                className={
                  node.isCore
                    ? "flex flex-col justify-between rounded-lg border border-[var(--accent)]/65 bg-[#150A0E] p-4"
                    : "flex flex-col justify-between rounded-lg border border-[var(--border)] bg-[#0E0E12] p-4"
                }
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11px] ${
                      node.isCore
                        ? "text-[var(--accent-bright)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  >
                    {node.step}
                  </span>
                  {node.isCore && node.coreBadge ? (
                    <span className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-[10px] tracking-[0.1em] text-[var(--accent-bright)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                      {node.coreBadge[locale]}
                    </span>
                  ) : null}
                </div>

                <div className="mt-3">
                  <div className="text-sm font-medium leading-snug text-[var(--text)]">
                    {node.title[locale]}
                  </div>
                  <div
                    className={`mt-1 font-mono text-xs leading-snug ${
                      node.isCore
                        ? "text-[var(--accent-bright)]"
                        : "text-[var(--text-secondary)]"
                    }`}
                  >
                    {node.subtitle[locale]}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {node.detail[locale]}
                  </p>
                </div>
              </div>

              {!isLast ? (
                <div
                  className="flex items-center justify-center py-0.5 md:py-0"
                  aria-hidden="true"
                >
                  <ArrowRight
                    className={`hidden h-4 w-4 md:block ${
                      isAccentConnector
                        ? "text-[var(--accent-bright)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  />
                  <ArrowDown
                    className={`h-4 w-4 md:hidden ${
                      isAccentConnector
                        ? "text-[var(--accent-bright)]"
                        : "text-[var(--text-muted)]"
                    }`}
                  />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-[var(--border)] pt-3.5 font-mono text-[11px] text-[var(--text-secondary)]">
        <span className="inline-flex items-center gap-2 text-[var(--text)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          <span>{spec.secondaryLabel[locale]}</span>
        </span>
        <span className="text-[var(--text-muted)]">
          {spec.secondaryDetail[locale]}
        </span>
      </div>
    </div>
  );
}
