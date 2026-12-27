import type { ReactNode } from "react";
import { content } from "@/data/content";
import type { Locale } from "@/data/i18n";

const { care } = content;
type CareIcon = (typeof care.items)[number]["icon"];

/** Símbolos no estilo das etiquetas de roupa. */
const icons: Record<CareIcon, ReactNode> = {
  password: (
    <>
      <circle cx="11" cy="20" r="5.5" />
      <path d="M16.5 20H33M28 20v6M33 20v5M6 6l28 28M34 6L6 34" />
    </>
  ),
  mask: (
    <>
      <rect x="4" y="9" width="32" height="22" rx="2" />
      <path d="M10 16h8M10 24h5" />
      <path className="care-solid" d="M22 13.5h9v5h-9zM19 21.5h12v5H19z" />
    </>
  ),
  read: (
    <>
      <path d="M3 20c5-8 11-11 17-11s12 3 17 11c-5 8-11 11-17 11S8 28 3 20z" />
      <circle cx="20" cy="20" r="5" />
    </>
  ),
  approve: (
    <>
      <circle cx="20" cy="20" r="15.5" />
      <path d="M13 20.5l5 5 9.5-11" />
    </>
  ),
};

export function CareLabel({ locale }: { locale: Locale }) {
  return (
    <aside className="care">
      <div className="care-head">
        <h3>{care.title[locale]}</h3>
        <p>{care.subtitle[locale]}</p>
      </div>
      <ul>
        {care.items.map((item) => (
          <li key={item.icon}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              {icons[item.icon]}
            </svg>
            <p>{item.text[locale]}</p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
