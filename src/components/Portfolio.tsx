"use client";

import { useEffect, useState } from "react";
import { content } from "@/data/content";
import type { Locale, LocalizedString } from "@/data/i18n";
import { personalProjects } from "@/data/personal-projects";
import { profile } from "@/data/profile";
import { ArticleSwap } from "./ArticleSwap";
import { CareLabel } from "./CareLabel";
import { Contact } from "./Contact";
import { CopyButton } from "./CopyButton";
import { DailyChart } from "./DailyChart";
import { MeasuringCycle } from "./MeasuringCycle";
import { PluckThread } from "./PluckThread";
import { ProjectVideo } from "./ProjectVideo";
import { SewingThread } from "./SewingThread";
import { StitchedName } from "./StitchedName";

const LOCALE_STORAGE_KEY = "caio-portfolio-locale";
const { nav, hero, knowledge, evaluation, kit, offcuts } = content;

interface PieceLabelProps {
  tag: LocalizedString;
  meta: LocalizedString;
  locale: Locale;
}

function PieceLabel({ tag, meta, locale }: PieceLabelProps) {
  return (
    <p className="label">
      <b>{tag[locale]}</b>
      <span>{meta[locale]}</span>
    </p>
  );
}

interface PortfolioProps {
  /** Idioma pedido no link (`?lang=en`). Vale mais que a preferência salva. */
  linkLocale?: Locale;
}

export function Portfolio({ linkLocale }: PortfolioProps) {
  const [locale, setLocale] = useState<Locale>(linkLocale ?? "pt");

  // Lido depois de montar, para o HTML do servidor e o do navegador coincidirem.
  useEffect(() => {
    if (linkLocale) return;
    try {
      if (window.localStorage.getItem(LOCALE_STORAGE_KEY) === "en") setLocale("en");
    } catch {
      // Sem acesso ao armazenamento: fica em português.
    }
  }, [linkLocale]);

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : "en";
  }, [locale]);

  const changeLocale = (next: Locale) => {
    setLocale(next);
    // O endereço acompanha, para o link copiado abrir no mesmo idioma.
    window.history.replaceState(null, "", `?lang=${next}${window.location.hash}`);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // A escolha vale só para esta visita.
    }
  };

  return (
    <div className="page">
      <SewingThread />
      <a className="skip" href="#work">
        {nav.skip[locale]}
      </a>

      <header>
        <div className="ruler" aria-hidden="true" />
        <div className="wrap top">
          <strong>{profile.name}</strong>
          <nav>
            <a href="#work">{nav.work[locale]}</a>
            <a href="#contact">{nav.contact[locale]}</a>
            <a
              className="nav-wide"
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <span className="language" role="group" aria-label={nav.language[locale]}>
              {(["pt", "en"] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={locale === option}
                  onClick={() => changeLocale(option)}
                >
                  {option.toUpperCase()}
                </button>
              ))}
            </span>
          </nav>
        </div>
      </header>

      <main>
        <section className="wrap hero">
          <StitchedName />
          <h1>
            {hero.title[locale]} <em>{hero.titleAccent[locale]}</em>
          </h1>
          <p className="lede">{hero.lede[locale]}</p>
          <div className="actions">
            <a className="button button-thread" href="#work">
              {hero.seeWork[locale]}
            </a>
            <CopyButton text={profile.email} label={hero.copyEmail[locale]} locale={locale} />
          </div>
          <PluckThread />
          <p className="hint">{hero.hint[locale]}</p>
        </section>

        <section className="wrap piece" id="work" data-knot="">
          <PieceLabel tag={knowledge.tag} meta={knowledge.meta} locale={locale} />
          <h2>{knowledge.title[locale]}</h2>
          <p className="intro">{knowledge.intro[locale]}</p>
          <div className="swap">
            <ArticleSwap locale={locale} />
            <div className="tally">
              {knowledge.numbers.map((number) => (
                <div key={number.label.en} className="number">
                  <strong>
                    {"before" in number ? <span>{number.before} → </span> : null}
                    {number.after}
                  </strong>
                  <p>{number.label[locale]}</p>
                </div>
              ))}
              <p className="fine">{knowledge.caveat[locale]}</p>
            </div>
          </div>
          {/* A chave recomeça o vídeo quando o idioma muda, porque o arquivo é outro. */}
          <ProjectVideo key={locale} locale={locale} />
        </section>

        <section className="wrap piece" data-knot="">
          <PieceLabel tag={evaluation.tag} meta={evaluation.meta} locale={locale} />
          <h2>{evaluation.title[locale]}</h2>
          <p className="intro">{evaluation.intro[locale]}</p>
          <div className="facts facts-ruled">
            {evaluation.facts.map((fact) => (
              <p key={fact.label.en}>
                <strong>{fact.value[locale]}</strong>
                {fact.label[locale]}
              </p>
            ))}
          </div>
          <DailyChart locale={locale} />
          <MeasuringCycle locale={locale} />
          <CareLabel locale={locale} />
        </section>

        <section className="wrap piece" data-knot="">
          <PieceLabel tag={kit.tag} meta={kit.meta} locale={locale} />
          <h2>{kit.title[locale]}</h2>
          <p className="intro">{kit.intro[locale]}</p>
          <div className="pattern">
            {kit.parts.map((part) => (
              <div key={part.title.en} className="cut">
                <h3>{part.title[locale]}</h3>
                <p>{part.text[locale]}</p>
              </div>
            ))}
          </div>
          <div className="facts">
            {kit.facts.map((fact) => (
              <p key={fact.value.en}>
                <strong>{fact.value[locale]}</strong>
                {fact.label[locale]}
              </p>
            ))}
          </div>
        </section>

        <section className="wrap piece" id="personal" data-knot="">
          <PieceLabel tag={offcuts.tag} meta={offcuts.meta} locale={locale} />
          <div className="offcuts">
            <article className="tag">
              <small>{offcuts.pipelineWhen[locale]}</small>
              <h3>{offcuts.pipelineTitle[locale]}</h3>
              <p>{offcuts.pipelineText[locale]}</p>
            </article>
            {personalProjects.length === 0 ? (
              <article className="bench">
                <h3>{offcuts.benchTitle[locale]}</h3>
                <p>{offcuts.benchText[locale]}</p>
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                  {offcuts.benchLink[locale]}
                </a>
              </article>
            ) : (
              personalProjects.map((project) => (
                <article key={project.id} className="bench">
                  <h3>{project.title}</h3>
                  <p>{project.description[locale]}</p>
                  {project.liveUrl ? (
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      {offcuts.live[locale]}
                    </a>
                  ) : null}
                  {project.repoUrl ? (
                    <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                      {offcuts.source[locale]}
                    </a>
                  ) : null}
                </article>
              ))
            )}
          </div>
        </section>

        <Contact locale={locale} />
      </main>

      <footer className="wrap">
        <p>{content.privacy[locale]}</p>
        <span>{profile.name} · 2026</span>
      </footer>
    </div>
  );
}
