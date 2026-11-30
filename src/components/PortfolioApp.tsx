"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { uiCopy, type Locale } from "@/data/i18n";
import { personalProjects } from "@/data/personal-projects";
import { profile } from "@/data/profile";
import { workProjects } from "@/data/work-projects";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { PersonalProjectCard } from "./PersonalProjectCard";
import { WorkCaseCard } from "./WorkCaseCard";

type ActiveTab = "work" | "personal";

const LOCALE_STORAGE_KEY = "caio-portfolio-locale";

export function PortfolioApp() {
  const [locale, setLocale] = useState<Locale>("pt");
  const [activeTab, setActiveTab] = useState<ActiveTab>("work");
  const [indicator, setIndicator] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const workTabRef = useRef<HTMLButtonElement>(null);
  const personalTabRef = useRef<HTMLButtonElement>(null);

  // Sync persisted locale and URL hash after mount to avoid hydration mismatches
  useEffect(() => {
    try {
      const savedLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (savedLocale === "pt" || savedLocale === "en") {
        setLocale(savedLocale);
      }
    } catch {
      // Ignore storage access errors
    }

    if (window.location.hash === "#personal") {
      setActiveTab("personal");
    } else if (window.location.hash === "#work") {
      setActiveTab("work");
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const measureIndicator = useCallback(() => {
    const activeButton =
      activeTab === "work" ? workTabRef.current : personalTabRef.current;
    if (!activeButton) return;
    setIndicator({
      left: activeButton.offsetLeft,
      width: activeButton.offsetWidth,
    });
  }, [activeTab]);

  useEffect(() => {
    measureIndicator();

    const observer = new ResizeObserver(() => {
      measureIndicator();
    });

    if (workTabRef.current) observer.observe(workTabRef.current);
    if (personalTabRef.current) observer.observe(personalTabRef.current);

    return () => observer.disconnect();
  }, [measureIndicator, locale]);

  const handleLocaleChange = (nextLocale: Locale) => {
    setLocale(nextLocale);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage access errors
    }
  };

  const handleTabChange = (nextTab: ActiveTab) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${nextTab}`);
    }
  };

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const nextTab: ActiveTab = activeTab === "work" ? "personal" : "work";
      handleTabChange(nextTab);
      if (nextTab === "work") {
        workTabRef.current?.focus();
      } else {
        personalTabRef.current?.focus();
      }
    }
  };

  const workCount = String(workProjects.length).padStart(2, "0");
  const personalBadge =
    personalProjects.length > 0
      ? String(personalProjects.length).padStart(2, "0")
      : uiCopy.personal.emptyBadge[locale];

  return (
    <div className="flex min-h-screen flex-col">
      <Header locale={locale} onLocaleChange={handleLocaleChange} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pb-20">
        <Hero locale={locale} />

        {/* Two-tab switcher */}
        <section aria-label="Portfolio sections">
          <div className="relative border-b border-[var(--border)]">
            <div
              role="tablist"
              aria-label="Portfolio categories"
              className="flex items-center gap-8"
            >
              <button
                ref={workTabRef}
                id="tab-work"
                role="tab"
                type="button"
                aria-selected={activeTab === "work"}
                aria-controls="panel-work"
                tabIndex={activeTab === "work" ? 0 : -1}
                onClick={() => handleTabChange("work")}
                onKeyDown={handleTabKeyDown}
                className={`group relative cursor-pointer py-3.5 text-sm font-medium transition-colors ${
                  activeTab === "work"
                    ? "text-[var(--text)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                <span>{uiCopy.tabs.work.label[locale]}</span>
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  {workCount}
                </span>
              </button>

              <button
                ref={personalTabRef}
                id="tab-personal"
                role="tab"
                type="button"
                aria-selected={activeTab === "personal"}
                aria-controls="panel-personal"
                tabIndex={activeTab === "personal" ? 0 : -1}
                onClick={() => handleTabChange("personal")}
                onKeyDown={handleTabKeyDown}
                className={`group relative cursor-pointer py-3.5 text-sm font-medium transition-colors ${
                  activeTab === "personal"
                    ? "text-[var(--text)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                }`}
              >
                <span>{uiCopy.tabs.personal.label[locale]}</span>
                <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                  {personalBadge}
                </span>
              </button>
            </div>

            {/* Measured crimson underline indicator */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[2px] bg-[var(--accent)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                transform: `translateX(${indicator.left}px)`,
                width: `${indicator.width}px`,
                opacity: indicator.width > 0 ? 1 : 0,
              }}
            />
          </div>

          <p className="mt-5 max-w-2xl text-sm text-[var(--text-secondary)]">
            {activeTab === "work"
              ? uiCopy.tabs.work.description[locale]
              : uiCopy.tabs.personal.description[locale]}
          </p>

          {/* Tab Panel 1: Professional Work (NDA-safe) */}
          {activeTab === "work" ? (
            <div
              key={`work-${locale}`}
              id="panel-work"
              role="tabpanel"
              aria-labelledby="tab-work"
              className="animate-panel-enter mt-8 space-y-6"
            >
              <div className="flex items-start gap-3 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-subtle)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-bright)]" />
                <div>
                  <span className="font-mono font-medium text-[var(--text)]">
                    {uiCopy.work.ndaNoticeTitle[locale]}:{" "}
                  </span>
                  <span>{uiCopy.work.ndaNoticeBody[locale]}</span>
                </div>
              </div>

              <div className="space-y-6">
                {workProjects.map((item) => (
                  <WorkCaseCard key={item.id} item={item} locale={locale} />
                ))}
              </div>
            </div>
          ) : (
            /* Tab Panel 2: Personal Projects */
            <div
              key={`personal-${locale}`}
              id="panel-personal"
              role="tabpanel"
              aria-labelledby="tab-personal"
              className="animate-panel-enter mt-8"
            >
              {personalProjects.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {personalProjects.map((project) => (
                    <PersonalProjectCard
                      key={project.id}
                      project={project}
                      locale={locale}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-10">
                  <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    <span>{uiCopy.personal.emptyBadge[locale]}</span>
                  </div>

                  <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[var(--text)]">
                    {uiCopy.personal.emptyTitle[locale]}
                  </h3>

                  <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                    {uiCopy.personal.emptyBody[locale]}
                  </p>

                  <div className="mt-6">
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] px-4 py-2 font-mono text-xs text-[var(--text)] transition-colors hover:border-[var(--accent-border)] hover:text-[var(--accent-bright)]"
                    >
                      <span>{uiCopy.personal.visitGithub[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 px-6 py-6 font-mono text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center">
          <span>
            {profile.name} · {new Date().getFullYear()}
          </span>
          <span>
            {uiCopy.footer.builtWith[locale]} · {uiCopy.footer.rights[locale]}
          </span>
        </div>
      </footer>
    </div>
  );
}
