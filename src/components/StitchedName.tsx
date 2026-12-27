import type { CSSProperties } from "react";
import { nameStrokes } from "@/data/name-strokes";
import { profile } from "@/data/profile";

const SEWING_SECONDS = 2.8;
const totalLength = nameStrokes.reduce((sum, stroke) => sum + stroke.length, 0);

const strokes = nameStrokes.map((stroke, index) => {
  const before = nameStrokes.slice(0, index).reduce((sum, s) => sum + s.length, 0);
  return {
    ...stroke,
    delay: 0.25 + (before / totalLength) * SEWING_SECONDS,
    duration: (stroke.length / totalLength) * SEWING_SECONDS,
  };
});

/** O nome bordado: cada traço aparece na ordem em que a mão o escreveria. */
export function StitchedName() {
  return (
    <svg className="name" viewBox="-20 50 5670 950" role="img" aria-label={profile.name}>
      <defs>
        {strokes.map((stroke, index) => (
          <mask
            key={index}
            id={`stroke-${index}`}
            maskUnits="userSpaceOnUse"
            x={-100}
            y={0}
            width={5850}
            height={1100}
          >
            <path
              className="name-reveal"
              d={stroke.d}
              pathLength={1}
              style={
                {
                  "--delay": `${stroke.delay.toFixed(3)}s`,
                  "--duration": `${stroke.duration.toFixed(3)}s`,
                } as CSSProperties
              }
            />
          </mask>
        ))}
      </defs>
      {strokes.map((stroke, index) => (
        <path key={index} className="name-chalk" d={stroke.d} />
      ))}
      {strokes.map((stroke, index) => (
        <g key={index} mask={`url(#stroke-${index})`}>
          <path className="name-edge" d={stroke.d} />
          <path className="name-floss" d={stroke.d} />
          <path className="name-twist" d={stroke.d} />
        </g>
      ))}
    </svg>
  );
}
