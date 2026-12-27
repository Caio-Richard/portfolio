import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";

const { cycle } = content;

/** As cinco etapas presas numa volta de linha, que termina onde começou. */
export function MeasuringCycle({ locale }: { locale: Locale }) {
  return (
    <div className="cycle">
      <h3>{cycle.title[locale]}</h3>
      <p>{cycle.intro[locale]}</p>
      <div className="loop">
        <ol>
          {cycle.steps.map((step) => (
            <li key={step.name.en}>
              <h4>{step.name[locale]}</h4>
              <p>{step.text[locale]}</p>
            </li>
          ))}
        </ol>
        <span className="loop-again">{cycle.again[locale]}</span>
      </div>
    </div>
  );
}
