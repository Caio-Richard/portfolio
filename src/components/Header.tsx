"use client";

import { ArrowUpRight } from "lucide-react";
import { uiCopy, type Locale } from "@/data/i18n";
import { profile } from "@/data/profile";

interface HeaderProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
}

export function Header({ locale, onLocaleChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40">
      <div
        className="h-[2px] w-full bg-gradient-to-r from-[var(--accent)] via-[var(--accent)]/40 to-transparent"
        aria-hidden="true"
      />
      <div className="border-b border-[var(--border)] bg-[#08080a]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
          <a
            href="#"
            className="group inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-[var(--text)] transition-colors hover:text-white"
          >
            <span
              className="h-1.5 w-1.5 bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
            <span>{profile.name}</span>
          </a>

          <div className="flex items-center gap-5">
            <nav
              aria-label="Social links"
              className="hidden items-center gap-4 text-xs text-[var(--text-secondary)] sm:flex"
            >
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
              >
                <span>{uiCopy.nav.githubLabel[locale]}</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              {profile.linkedinUrl ? (
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[var(--text)]"
                >
                  <span>{uiCopy.nav.linkedinLabel[locale]}</span>
                  <ArrowUpRight className="h-3 w-3 opacity-70" />
                </a>
              ) : null}
            </nav>

            <div
              role="group"
              aria-label={uiCopy.nav.languageSwitchLabel[locale]}
              className="inline-flex items-center rounded-md border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono text-[11px]"
            >
              <button
                type="button"
                aria-pressed={locale === "pt"}
                onClick={() => onLocaleChange("pt")}
                className={`cursor-pointer rounded-[4px] px-2 py-1 transition-colors ${
                  locale === "pt"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                PT
              </button>
              <button
                type="button"
                aria-pressed={locale === "en"}
                onClick={() => onLocaleChange("en")}
                className={`cursor-pointer rounded-[4px] px-2 py-1 transition-colors ${
                  locale === "en"
                    ? "bg-[var(--accent)] text-white"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
