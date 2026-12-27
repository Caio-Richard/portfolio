"use client";

import { useState } from "react";
import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";

const { doc } = content;

export function ArticleSwap({ locale }: { locale: Locale }) {
  const [forAi, setForAi] = useState(false);

  return (
    <div>
      <div className="switch" role="group" aria-label={doc.switchLabel[locale]}>
        <button type="button" aria-pressed={!forAi} onClick={() => setForAi(false)}>
          {doc.forPeople[locale]}
        </button>
        <button type="button" aria-pressed={forAi} onClick={() => setForAi(true)}>
          {doc.forAi[locale]}
        </button>
      </div>
      <article className={`doc paper stitched ${forAi ? "doc-ai" : ""}`} aria-live="polite">
        <small>{doc.note[locale]}</small>
        <h3>{doc.title[locale]}</h3>
        {/* As duas versões ocupam o mesmo espaço, para a página não pular na troca. */}
        <div className="doc-versions">
          <div className="doc-version" data-visible={!forAi} aria-hidden={forAi}>
            {doc.people.map((paragraph) => (
              <p key={paragraph.en}>{paragraph[locale]}</p>
            ))}
          </div>
          <dl className="doc-version" data-visible={forAi} aria-hidden={!forAi}>
            {doc.ai.map((step) => (
              <div key={step.term.en}>
                <dt>{step.term[locale]}</dt>
                <dd>{step.text[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
      </article>
    </div>
  );
}
