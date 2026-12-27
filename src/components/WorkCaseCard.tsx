"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { uiCopy, type Locale } from "@/data/i18n";
import type { WorkCaseStudy } from "@/data/work-projects";
import { WorkDiagram } from "./WorkDiagram";

interface WorkCaseCardProps {
  item: WorkCaseStudy;
  locale: Locale;
}

export function WorkCaseCard({ item, locale }: WorkCaseCardProps) {
  const [notesOpen, setNotesOpen] = useState(false);

  return (
    <article className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--border-hover)]">
      {item.video ? (
        <figure className="border-b border-[var(--border)]">
          <video
            className="aspect-video w-full bg-black"
            src={item.video.src}
            poster={item.video.poster}
            aria-label={item.video.label[locale]}
            controls
            playsInline
            preload="none"
          />
          <figcaption className="px-6 py-3 text-xs leading-relaxed text-[var(--text-muted)] sm:px-8">
            {item.video.note[locale]}
          </figcaption>
        </figure>
      ) : null}

      {/* Full-width schematic diagram */}
      {item.diagramVariant ? (
        <WorkDiagram variant={item.diagramVariant} locale={locale} />
      ) : null}

      {/* Meta & Highlights bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] bg-[#0B0B0F] px-6 py-3.5 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
          <span className="tracking-[0.1em] text-[var(--text-muted)]">
            {item.index} · {item.domain[locale]} · {item.period[locale]}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
            {item.status[locale]}
          </span>
        </div>

        <dl className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {item.highlights.map((highlight) => (
            <div key={highlight.label.en} className="flex items-center gap-2">
              <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {highlight.label[locale]}:
              </dt>
              <dd className="font-mono text-xs text-[var(--text)]">
                {highlight.value[locale]}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Narrative & Technical Details */}
      <div className="p-6 sm:p-8">
        <h3 className="text-xl font-medium tracking-[-0.02em] text-[var(--text)] sm:text-2xl">
          {item.title[locale]}
        </h3>

        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
          {item.summary[locale]}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-6 text-sm md:grid-cols-3">
          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {uiCopy.work.contextLabel[locale]}
            </h4>
            <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
              {item.context[locale]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
              {uiCopy.work.implementationLabel[locale]}
            </h4>
            <p className="mt-1.5 leading-relaxed text-[var(--text)]">
              {item.implementation[locale]}
            </p>
          </div>

          <div>
            <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              {uiCopy.work.currentStateLabel[locale]}
            </h4>
            <p className="mt-1.5 leading-relaxed text-[var(--text-secondary)]">
              {item.currentState[locale]}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-4">
          <ul className="flex flex-wrap gap-1.5">
            {item.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {item.technicalNotes.length > 0 ? (
            <button
              type="button"
              aria-expanded={notesOpen}
              onClick={() => setNotesOpen((prev) => !prev)}
              className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 text-[var(--accent)] transition-transform duration-200 ${
                  notesOpen ? "rotate-180" : ""
                }`}
              />
              <span>
                {notesOpen
                  ? uiCopy.work.technicalNotesHide[locale]
                  : uiCopy.work.technicalNotesShow[locale]}
              </span>
            </button>
          ) : null}
        </div>

        {notesOpen && item.technicalNotes.length > 0 ? (
          <ul className="mt-4 space-y-2 border-l border-[var(--accent-border)] pl-4 text-xs leading-relaxed text-[var(--text-secondary)]">
            {item.technicalNotes.map((note) => (
              <li key={note.en}>{note[locale]}</li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}
