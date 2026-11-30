"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { uiCopy, type Locale } from "@/data/i18n";
import { profile } from "@/data/profile";

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="pt-14 pb-12 sm:pt-20 sm:pb-14">
      <div className="mb-5 flex items-center gap-3">
        <span className="h-[1px] w-6 bg-[var(--accent)]" aria-hidden="true" />
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
          {uiCopy.hero.eyebrow[locale]}
        </p>
      </div>

      <h1 className="max-w-3xl text-3xl font-medium tracking-[-0.03em] text-[var(--text)] sm:text-[2.65rem] sm:leading-[1.12]">
        {uiCopy.hero.headline[locale]}
      </h1>

      <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
        {uiCopy.hero.bio[locale]}
      </p>

      <div className="mt-7 flex flex-wrap items-center gap-3 text-xs">
        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:bg-[var(--surface-elevated)]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[var(--accent-bright)]" />
              <span>{uiCopy.hero.emailCopied[locale]}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" />
              <span>{profile.email}</span>
            </>
          )}
        </button>

        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 py-2 font-mono text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
        >
          <span>GitHub</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>

        {profile.linkedinUrl ? (
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 py-2 font-mono text-[var(--text-secondary)] transition-colors hover:border-[var(--border-hover)] hover:text-[var(--text)]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        ) : null}

        <span className="font-mono text-[11px] text-[var(--text-muted)] sm:ml-2">
          {profile.role[locale]} · {profile.location[locale]}
        </span>
      </div>

      <p className="mt-5 font-mono text-[11px] tracking-[0.04em] text-[var(--text-muted)]">
        {profile.focusAreas[locale].join(" · ")}
      </p>
    </section>
  );
}
