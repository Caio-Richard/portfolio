"use client";

import { useEffect, useRef } from "react";

const SMALL_SCREEN = 600;
const SAMPLE_STEP = 8;
/** Altura da tela em que a agulha fica enquanto a pessoa rola. */
const NEEDLE_LINE = 0.68;

/**
 * Linha que costura a página: passa pela margem de cada seção `[data-knot]`,
 * troca de lado entre elas e termina solta em cima do contato.
 */
export function SewingThread() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    const page = svg?.parentElement;
    if (!svg || !page) return;

    const guide = svg.querySelector<SVGPathElement>("[data-guide]")!;
    const threads = svg.querySelectorAll<SVGPathElement>("[data-thread]");
    const needle = svg.querySelector<SVGGElement>("[data-needle]")!;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let samples: DOMPoint[] = [];
    let current = 0;
    let frame = 0;

    const draw = () => {
      let count = 1;
      while (count < samples.length && samples[count].y <= current) count++;
      const d = `M${samples
        .slice(0, count)
        .map((point) => `${point.x.toFixed(1)} ${point.y.toFixed(1)}`)
        .join("L")}`;
      threads.forEach((thread) => thread.setAttribute("d", d));

      const finished = count >= samples.length || count < 4;
      needle.style.opacity = finished ? "0" : "1";
      const tip = samples[count - 1];
      const tail = samples[Math.max(0, count - 6)];
      const angle = (Math.atan2(tip.y - tail.y, tip.x - tail.x) * 180) / Math.PI + 90;
      needle.setAttribute("transform", `translate(${tip.x} ${tip.y}) rotate(${angle})`);
    };

    const target = () => {
      const last = samples[samples.length - 1].y + 1;
      const atEnd = window.scrollY + window.innerHeight >= page.offsetHeight - 80;
      return atEnd
        ? last
        : Math.min(last, window.scrollY + window.innerHeight * NEEDLE_LINE);
    };

    const follow = () => {
      const distance = target() - current;
      // Com animações reduzidas, a agulha segue a rolagem direto, sem deslizar depois dela.
      const settled = reducedMotion.matches || Math.abs(distance) < 0.5;
      current += settled ? distance : distance * 0.16;
      draw();
      frame = settled ? 0 : requestAnimationFrame(follow);
    };

    const requestFollow = () => {
      if (samples.length && !frame) frame = requestAnimationFrame(follow);
    };

    const build = () => {
      const width = page.clientWidth;
      const content = page.querySelector(".piece")!.getBoundingClientRect();
      const pluck = page.querySelector<HTMLElement>(".pluck")!;
      const topOf = (element: Element) =>
        element.getBoundingClientRect().top - page.getBoundingClientRect().top;

      const small = width <= SMALL_SCREEN;
      const left = small ? 13 : Math.max(16, content.left / 2);
      const right = small ? 13 : Math.min(width - 16, (content.right + width) / 2);

      let x = small ? 13 : content.left + 14;
      let y = topOf(pluck) + pluck.offsetHeight * 0.36;
      let d = `M${x} ${y}`;

      page.querySelectorAll<HTMLElement>("[data-knot]").forEach((section, index) => {
        const top = topOf(section);
        if (section.dataset.knot === "end") {
          const endY = topOf(section.querySelector("h2")!) - 40;
          d += `C${x} ${top + 40} ${width / 2 + Math.min(160, width / 4)} ${top - 10} ${width / 2} ${endY}`;
          return;
        }
        const side = index % 2 ? right : left;
        const start = top + 120;
        const end = top + section.offsetHeight - 30;
        d += `C${x} ${y + 110} ${side} ${top - 20} ${side} ${start}`;
        const bends = small ? 1 : 3;
        const span = (end - start) / bends;
        for (let bend = 0; bend < bends; bend++) {
          const sway = small ? 3 : bend % 2 ? -13 : 13;
          const from = start + span * bend;
          d += `C${side + sway} ${from + span * 0.33} ${side - sway} ${from + span * 0.66} ${side} ${from + span}`;
        }
        x = side;
        y = end;
      });

      guide.setAttribute("d", d);
      const total = guide.getTotalLength();
      samples = [];
      for (let at = 0; at < total; at += SAMPLE_STEP) samples.push(guide.getPointAtLength(at));
      samples.push(guide.getPointAtLength(total));
      current = Math.min(current || samples[0].y, target());
      draw();
      requestFollow();
    };

    const observer = new ResizeObserver(build);
    observer.observe(page);
    window.addEventListener("scroll", requestFollow, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", requestFollow);
    };
  }, []);

  return (
    <svg ref={svgRef} className="sewing" aria-hidden="true">
      <defs>
        <linearGradient id="steel" x1="0" x2="1">
          <stop offset="0" stopColor="#8d9a9f" />
          <stop offset=".4" stopColor="#ffffff" />
          <stop offset="1" stopColor="#7d8a90" />
        </linearGradient>
      </defs>
      <path data-guide="" className="sewing-guide" />
      <path data-thread="" className="sewing-shadow" />
      <path data-thread="" className="sewing-edge" />
      <path data-thread="" className="sewing-floss" />
      <path data-thread="" className="sewing-twist" />
      <g data-needle="" style={{ opacity: 0 }}>
        <path className="needle-shadow" d="M5 9 L1.4 -2 L1.8 -56 Q5 -64 8.2 -56 L8.6 -2 Z" />
        <path
          className="needle"
          d="M0 4 L-3.3 -10 L-2.9 -60 Q0 -69 2.9 -60 L3.3 -10 Z"
          fill="url(#steel)"
        />
        <ellipse className="needle-eye" cy={-55} rx={1.2} ry={5.5} />
      </g>
    </svg>
  );
}
