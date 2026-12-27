"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { content } from "@/data/content";
import { dailyResults } from "@/data/daily-results";
import type { Locale } from "@/data/i18n";

const { chart } = content;
const TOP_PERCENT = 50;
const mostCases = Math.max(...dailyResults.map((result) => result.cases));
const percentages = dailyResults.map((result) => (result.solved / result.cases) * 100);
const eventDays = dailyResults.flatMap((result, index) => (result.event ? [index] : []));

const formatPercent = (value: number, locale: Locale) =>
  `${value.toLocaleString(locale === "pt" ? "pt-BR" : "en-US", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}%`;

const formatDay = (day: number, locale: Locale) =>
  locale === "pt" ? `${String(day).padStart(2, "0")}/12` : `Dec ${day}`;

function getLayout(width: number) {
  const small = width < 560;
  const left = small ? 32 : 46;
  const columnWidth = (width - left - 4) / dailyResults.length;
  const perRow = small ? 3 : 5;
  const cell = Math.min(10, (columnWidth * (small ? 0.92 : 0.84)) / perRow);
  const lineTop = small ? 22 : 40;
  const axis = lineTop + (small ? 130 : 190);
  const stitchesTop = axis + 34;
  return {
    small,
    left,
    columnWidth,
    perRow,
    cell,
    lineTop,
    axis,
    stitchesTop,
    width,
    height: stitchesTop + Math.ceil(mostCases / perRow) * cell + 6,
    centerX: (index: number) => left + columnWidth * (index + 0.5),
    percentY: (value: number) => axis - (value / TOP_PERCENT) * (axis - lineTop - 14),
  };
}

type Layout = ReturnType<typeof getLayout>;

/** Pontos de cruz de `from` até `to`, preenchendo a coluna do dia de cima para baixo. */
function crossStitches(layout: Layout, column: number, from: number, to: number) {
  const { cell, perRow, stitchesTop } = layout;
  const startX = layout.centerX(column) - (perRow * cell) / 2;
  const inset = cell * 0.2;
  let d = "";
  for (let i = from; i < to; i++) {
    const x = startX + (i % perRow) * cell;
    const y = stitchesTop + Math.floor(i / perRow) * cell;
    const x1 = (x + inset).toFixed(1);
    const x2 = (x + cell - inset).toFixed(1);
    const y1 = (y + inset).toFixed(1);
    const y2 = (y + cell - inset).toFixed(1);
    d += `M${x1} ${y1}L${x2} ${y2}M${x2} ${y1}L${x1} ${y2}`;
  }
  return d;
}

function percentLine(layout: Layout) {
  return percentages.reduce((d, value, index) => {
    const x = layout.centerX(index);
    const y = layout.percentY(value);
    if (index === 0) return `M${x} ${y}`;
    const middle = layout.columnWidth / 2;
    const previousY = layout.percentY(percentages[index - 1]);
    return `${d}C${x - middle} ${previousY} ${x - middle} ${y} ${x} ${y}`;
  }, "");
}

export function DailyChart({ locale }: { locale: Locale }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const [width, setWidth] = useState(940);
  const [sewn, setSewn] = useState(false);
  const [selected, setSelected] = useState(eventDays[0]);

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const resize = new ResizeObserver(() => setWidth(box.clientWidth));
    resize.observe(box);
    const reveal = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSewn(true);
        reveal.disconnect();
      },
      { threshold: 0.3 },
    );
    reveal.observe(box);
    return () => {
      resize.disconnect();
      reveal.disconnect();
    };
  }, []);

  const layout = getLayout(width);
  const result = dailyResults[selected];
  const line = percentLine(layout);

  const onKeyDown = (event: KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const next = Math.min(dailyResults.length - 1, Math.max(0, selected + move));
    setSelected(next);
    svgRef.current?.querySelector<SVGGElement>(`[data-day="${next}"]`)?.focus();
  };

  return (
    <div className="board paper stitched">
      <div className="board-head">
        <h3>{chart.title[locale]}</h3>
        <ul className="legend">
          <li>
            <svg viewBox="0 0 12 12" className="key-solved" aria-hidden="true">
              <path d="M2 2L10 10M10 2L2 10" />
            </svg>
            {chart.legendSolved[locale]}
          </li>
          <li>
            <svg viewBox="0 0 12 12" className="key-other" aria-hidden="true">
              <path d="M2 2L10 10M10 2L2 10" />
            </svg>
            {chart.legendOther[locale]}
          </li>
          <li>
            <svg viewBox="0 0 22 12" className="key-line" aria-hidden="true">
              <path d="M1 9C8 9 12 3 21 3" />
            </svg>
            {chart.legendLine[locale]}
          </li>
        </ul>
      </div>

      <div className="changes" role="group" aria-label={chart.changes[locale]}>
        {eventDays.map((index) => (
          <button
            key={index}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
          >
            <b>{formatDay(dailyResults[index].day, locale)}</b>{" "}
            {dailyResults[index].event?.name[locale]}
          </button>
        ))}
      </div>

      <div ref={boxRef}>
        <svg
          ref={svgRef}
          className="chart"
          viewBox={`0 0 ${layout.width} ${layout.height}`}
          role="group"
          aria-label={chart.description[locale]}
          onKeyDown={onKeyDown}
        >
          <defs>
            <clipPath id="sewn-so-far">
              <rect
                className="chart-reveal"
                data-sewn={sewn}
                width={layout.width}
                height={layout.height}
              />
            </clipPath>
          </defs>

          <rect
            className="chart-selection"
            width={layout.columnWidth}
            height={layout.height - 4}
            rx={4}
            style={{ transform: `translateX(${layout.left + layout.columnWidth * selected}px)` }}
          />

          {[0, 25, 50].map((value) => (
            <g key={value}>
              <line
                className={value ? "chart-rule" : "chart-axis"}
                x1={layout.left}
                x2={layout.width - 4}
                y1={layout.percentY(value)}
                y2={layout.percentY(value)}
              />
              <text x={layout.left - 7} y={layout.percentY(value) + 4} textAnchor="end">
                {value}%
              </text>
            </g>
          ))}

          {eventDays.map((index) => (
            <g key={index} className="chart-event" data-on={selected === index}>
              <line
                x1={layout.centerX(index)}
                x2={layout.centerX(index)}
                y1={layout.lineTop - 14}
                y2={layout.axis}
              />
              <circle cx={layout.centerX(index)} cy={layout.lineTop - 16} r={5} />
            </g>
          ))}

          {dailyResults.map((day, index) => (
            <path
              key={day.day}
              className="stitch-other"
              d={crossStitches(layout, index, day.solved, day.cases)}
              strokeWidth={layout.cell * 0.15}
            />
          ))}
          {dailyResults.map((day, index) => (
            <path
              key={day.day}
              className="stitch-empty"
              d={crossStitches(layout, index, 0, day.solved)}
              strokeWidth={layout.cell * 0.15}
            />
          ))}

          <g clipPath="url(#sewn-so-far)">
            {dailyResults.map((day, index) => (
              <path
                key={day.day}
                className="stitch-solved"
                d={crossStitches(layout, index, 0, day.solved)}
                strokeWidth={layout.cell * 0.24}
              />
            ))}
            <path className="chart-line-shadow" d={line} />
            <path className="chart-line" d={line} />
            <path className="chart-line-twist" d={line} />
          </g>

          {dailyResults.map((day, index) => (
            <g
              key={day.day}
              className="chart-day"
              data-day={index}
              data-on={selected === index}
              role="button"
              tabIndex={selected === index ? 0 : -1}
              aria-pressed={selected === index}
              aria-label={`${formatDay(day.day, locale)}: ${formatPercent(percentages[index], locale)}`}
              onClick={() => setSelected(index)}
            >
              <rect
                x={layout.left + layout.columnWidth * index}
                width={layout.columnWidth}
                height={layout.height}
              />
              <circle
                cx={layout.centerX(index)}
                cy={layout.percentY(percentages[index])}
                r={layout.small ? 3.2 : 4.5}
              />
              {layout.columnWidth >= 16 || index % 2 === 0 ? (
                <text x={layout.centerX(index)} y={layout.axis + 21} textAnchor="middle">
                  {String(day.day).padStart(2, "0")}
                </text>
              ) : null}
            </g>
          ))}
        </svg>
      </div>

      <div className="readout" aria-live="polite">
        <strong>{formatPercent(percentages[selected], locale)}</strong>
        <div>
          <p>
            <b>
              {formatDay(result.day, locale)}
              {result.event ? `, ${result.event.name[locale]}` : ""}
            </b>
            {" · "}
            {locale === "pt"
              ? `${result.solved} de ${result.cases} casos resolvidos pela IA`
              : `${result.solved} of ${result.cases} cases solved by the AI`}
          </p>
          <p className="readout-detail">{(result.event?.detail ?? result.note)?.[locale]}</p>
        </div>
      </div>
      <p className="fine">{chart.source[locale]}</p>
    </div>
  );
}
