import { Globe2 } from "lucide-react";

export type RegionCode = "eu" | "ru" | "africa" | "asia";

const STAR_ANGLES = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);
const CX = 2;
const CY = 1.5;
const RADIUS = 1.05;

const badge = "h-[18px] w-6 shrink-0 overflow-hidden rounded-[3px] ring-1 ring-black/10";

/**
 * Small flag-style badge next to a region label. EU, Russia and South Africa (as
 * the flag supplied for "African") get real flags; "Other Asian Countries" is a
 * multi-country region with no single flag, so it gets a neutral globe mark
 * instead of a fabricated one.
 */
export function RegionFlag({ code }: { code: RegionCode }) {
  if (code === "ru") {
    return (
      <svg viewBox="0 0 4 3" className={badge} role="img" aria-label="Russia">
        <rect width="4" height="1" fill="#fff" />
        <rect y="1" width="4" height="1" fill="#0039a6" />
        <rect y="2" width="4" height="1" fill="#d52b1e" />
      </svg>
    );
  }
  if (code === "eu") {
    return (
      <svg viewBox="0 0 4 3" className={badge} role="img" aria-label="European Union">
        <rect width="4" height="3" fill="#039" />
        {STAR_ANGLES.map((angle, i) => (
          <text
            key={i}
            x={CX + RADIUS * Math.sin(angle)}
            y={CY - RADIUS * Math.cos(angle)}
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="0.55"
            fill="#fc0"
          >
            ★
          </text>
        ))}
      </svg>
    );
  }
  if (code === "africa") {
    return (
      <svg viewBox="0 0 4 3" className={badge} role="img" aria-label="South Africa">
        <rect width="4" height="1.5" fill="#e03c31" />
        <rect y="1.5" width="4" height="1.5" fill="#001489" />
        <polygon points="0,0.55 1.7,0.98 4,0.98 4,2.02 1.7,2.02 0,2.45" fill="#fff" />
        <polygon points="0,0.65 1.7,1.08 4,1.08 4,1.92 1.7,1.92 0,2.35" fill="#007a4d" />
        <polygon points="0,0.95 0.95,1.5 0,2.05" fill="#ffb612" />
        <polygon points="0,1.05 0.75,1.5 0,1.95" fill="#000" />
      </svg>
    );
  }
  return (
    <span
      role="img"
      aria-label="Other Asian countries"
      className={`${badge} flex items-center justify-center bg-cyan-800 text-cyan-200`}
    >
      <Globe2 aria-hidden="true" className="size-3" />
    </span>
  );
}
