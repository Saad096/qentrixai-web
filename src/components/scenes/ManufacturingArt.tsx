/**
 * The still drawing of the production line, shared by the interactive scene
 * and its server-rendered fallback. Viewbox 160 x 100 matches the 16:10 frame
 * it sits in, so HTML laid over it in percentages lines up.
 */
import type { Tone } from "./SceneParts";
import { ArtLabel } from "./SceneParts";

/** The still parts of the line: frame, stations, camera, bin, drive motor. */
export function LineDrawing({ detect, drive }: { detect: boolean; drive: Tone }) {
  const ink = "rgb(var(--color-text))";
  const soft = "rgb(var(--color-text) / 0.55)";
  const panel = "rgb(var(--color-bg))";
  const driveColor =
    drive === "danger" ? "rgb(var(--color-danger))" : drive === "warn" || drive === "brand" ? "rgb(var(--color-warn))" : "rgb(var(--color-success))";
  return (
    <>
      <svg viewBox="0 0 160 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <rect x="0" y="90" width="160" height="10" fill="rgb(var(--color-surface-2))" />
        <g transform="translate(0 10)">
        {/* floor */}
        <line x1="0" x2="160" y1="80" y2="80" stroke={soft} strokeWidth="0.4" />
        {/* belt frame and legs */}
        <rect x="4.8" y="44.6" width="150.4" height="4" rx="2" fill={panel} stroke={ink} strokeWidth="0.5" />
        <circle cx="6.8" cy="46.6" r="2.4" fill={panel} stroke={ink} strokeWidth="0.5" />
        <circle cx="153.2" cy="46.6" r="2.4" fill={panel} stroke={ink} strokeWidth="0.5" />
        {[22, 50, 110, 138].map((x) => (
          <line key={x} x1={x} x2={x} y1="48.6" y2="80" stroke={ink} strokeWidth="0.6" />
        ))}

        {/* press */}
        <rect x="20" y="12" width="22" height="16" rx="1.5" fill={panel} stroke={ink} strokeWidth="0.5" />
        <rect x="28.5" y="28" width="5" height="9" fill="rgb(var(--color-surface-2))" stroke={ink} strokeWidth="0.5" />
        <rect x="25" y="37" width="12" height="2.4" rx="0.6" fill={ink} />
        <line x1="20" x2="20" y1="28" y2="44.6" stroke={ink} strokeWidth="0.5" />
        <line x1="42" x2="42" y1="28" y2="44.6" stroke={ink} strokeWidth="0.5" />

        {/* camera on its arm */}
        <line x1="89.6" x2="89.6" y1="4" y2="18" stroke={ink} strokeWidth="0.6" />
        <line x1="80" x2="99" y1="4" y2="4" stroke={ink} strokeWidth="0.6" />
        <rect x="85" y="18" width="9.2" height="7" rx="1.2" fill={detect ? ink : panel} stroke={ink} strokeWidth="0.5" />
        <rect x="87.6" y="25" width="4" height="2.2" fill={ink} />
        <polygon
          points="89.6,27.2 81.6,44.6 97.6,44.6"
          fill={detect ? "rgb(var(--color-brand) / 0.12)" : "none"}
          stroke={detect ? "rgb(var(--color-brand) / 0.7)" : "rgb(var(--color-text) / 0.18)"}
          strokeWidth="0.4"
          strokeDasharray="1.2 1"
          style={{ transition: "fill 320ms ease, stroke 320ms ease" }}
        />

        {/* chute and review bin */}
        <path d="M92 48.6 L96 64 L104 64 L100 48.6" fill="none" stroke={soft} strokeWidth="0.4" />
        <path d="M84 64 L86 79 L112 79 L114 64" fill={panel} stroke={ink} strokeWidth="0.5" />

        {/* packing */}
        <path d="M128 26 L150 26 L150 44.6 L128 44.6 Z" fill="rgb(var(--color-surface-2))" stroke={ink} strokeWidth="0.5" />
        <path d="M128 26 L132 20 L146 20 L150 26" fill="none" stroke={ink} strokeWidth="0.5" />

        {/* belt drive motor */}
        <rect x="6" y="56" width="12" height="9" rx="1.4" fill={panel} stroke={ink} strokeWidth="0.5" />
        <line x1="12" x2="8" y1="56" y2="48.6" stroke={ink} strokeWidth="0.5" />
        <circle cx="15.4" cy="58.6" r="1.3" fill={driveColor} style={{ transition: "fill 320ms ease" }} />
        </g>
      </svg>

      {/* Labels are real text so they can be translated. */}
      <ArtLabel className="left-[12.5%] top-[13.6%]">Press</ArtLabel>
      {/* Under 768px the label sits above the camera's arm, centred on it:
          beside the camera it ran into the glyph (review round 2, defect 26). */}
      <ArtLabel className="left-[61.5%] top-[29.8%] max-md:left-[56%] max-md:top-[1%] max-md:-translate-x-1/2" muted={!detect}>
        {detect ? "Camera check" : "Camera off"}
      </ArtLabel>
      <ArtLabel className="left-[79%] top-[21.7%]">Packing</ArtLabel>
      <ArtLabel className="left-[52.5%] top-[91.5%]" muted={!detect}>
        Review bin
      </ArtLabel>
      <ArtLabel className="left-[3%] top-[76%]">Belt drive</ArtLabel>
    </>
  );
}
