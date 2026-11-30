import Image from "next/image";
import { ArrowUpRight, Code2 } from "lucide-react";
import { uiCopy, type Locale } from "@/data/i18n";
import type { PersonalProject } from "@/data/personal-projects";

interface PersonalProjectCardProps {
  project: PersonalProject;
  locale: Locale;
}

export function PersonalProjectCard({
  project,
  locale,
}: PersonalProjectCardProps) {
  const isFeatured = Boolean(project.featured);

  return (
    <article
      className={`group overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-300 hover:border-[var(--border-hover)] ${
        isFeatured ? "md:col-span-2 md:grid md:grid-cols-12" : "flex flex-col"
      }`}
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden bg-[var(--diagram-bg)] ${
          isFeatured
            ? "border-b border-[var(--border)] md:col-span-6 md:aspect-auto md:min-h-[280px] md:border-r md:border-b-0"
            : "border-b border-[var(--border)]"
        }`}
      >
        <Image
          src={project.image}
          alt={project.imageAlt[locale]}
          fill
          sizes={
            isFeatured
              ? "(max-width: 768px) 100vw, 50vw"
              : "(max-width: 768px) 100vw, 480px"
          }
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          priority={isFeatured}
        />
      </div>

      <div
        className={`flex flex-1 flex-col justify-between p-6 ${
          isFeatured ? "md:col-span-6 md:p-7" : ""
        }`}
      >
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] tracking-[0.12em] text-[var(--text-muted)]">
              {project.index} · {project.year}
            </span>
            {isFeatured ? (
              <span className="inline-flex items-center gap-1.5 rounded border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
                <span className="h-1 w-1 rounded-full bg-[var(--accent)]" />
                {uiCopy.personal.featuredBadge[locale]}
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text)]">
            {project.title}
          </h3>

          <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
            {project.tagline[locale]}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.description[locale]}
          </p>
        </div>

        <div className="mt-6 space-y-5">
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
              >
                {tech}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.repoUrl) && (
            <div className="flex flex-wrap items-center gap-4 border-t border-[var(--border)] pt-4 text-xs">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[var(--text)] transition-colors hover:text-[var(--accent-bright)]"
                >
                  <span>{uiCopy.personal.liveDemo[locale]}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                </a>
              ) : null}

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
                >
                  <Code2 className="h-3.5 w-3.5" />
                  <span>{uiCopy.personal.sourceCode[locale]}</span>
                </a>
              ) : null}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
