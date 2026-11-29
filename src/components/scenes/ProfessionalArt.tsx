/**
 * The still pipeline for the professional-services scene: four stations in a
 * row, then three outcomes, one of which is a person. Positions are shared
 * with the moving document card through `PIPE`, so card and slots line up.
 * No hooks: renders on the server too.
 */
import { cn } from "@/lib/utils";
import { OUTCOME_LABEL, STATIONS, type Outcome } from "./professionalData";

/** Centres in percent of the pipeline box (x of width, y of height). */
export const PIPE = {
  stationX: [8, 25, 42, 59],
  outcomeX: 91,
  outcomeLabelX: 69.5,
  y: 50,
  outcomeY: { approved: 18, review: 50, filed: 82 } as Record<Outcome, number>,
};

const OUTCOMES: Outcome[] = ["approved", "review", "filed"];

export function PersonGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={cn("size-4 shrink-0 fill-current", className)}>
      <circle cx="8" cy="5" r="3" />
      <path d="M2.5 15c0-3.3 2.4-5.5 5.5-5.5s5.5 2.2 5.5 5.5z" />
    </svg>
  );
}

export function Pipeline({
  at,
  outcome,
  reviewing,
  notes,
  tally,
}: {
  /** Documents that reached each outcome earlier today (illustrative). */
  tally?: Record<Outcome, number>;
  /** Index of the station the document is at, or -1. */
  at: number;
  outcome: Outcome | null;
  reviewing: boolean;
  /** A short word under each station once the document has passed it. */
  notes: (string | null)[];
}) {
  const last = PIPE.stationX[PIPE.stationX.length - 1];
  return (
    <>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <line
          x1={PIPE.stationX[0]}
          x2={last}
          y1={PIPE.y}
          y2={PIPE.y}
          stroke="rgb(var(--color-text) / 0.3)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          vectorEffect="non-scaling-stroke"
        />
        {OUTCOMES.map((o) => (
          <path
            key={o}
            d={`M${last} ${PIPE.y} C ${last + 5} ${PIPE.y}, ${PIPE.outcomeLabelX - 5} ${PIPE.outcomeY[o]}, ${PIPE.outcomeLabelX - 1} ${PIPE.outcomeY[o]}`}
            fill="none"
            stroke={outcome === o ? "rgb(var(--color-brand))" : "rgb(var(--color-text) / 0.3)"}
            strokeWidth="1.5"
            strokeDasharray={outcome === o ? undefined : "4 4"}
            vectorEffect="non-scaling-stroke"
            style={{ transition: "stroke 320ms ease" }}
          />
        ))}
      </svg>

      {STATIONS.map((label, i) => (
        <div
          key={label}
          className="absolute w-[14cqw] -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${PIPE.stationX[i]}%`, top: `${PIPE.y}%` }}
        >
          <p
            className={cn(
              "mb-1.5 truncate text-center text-xs font-semibold transition-colors duration-[var(--motion-base)]",
              at === i ? "text-text" : "text-muted"
            )}
          >
            {label}
          </p>
          <div
            className={cn(
              "mx-auto h-[30cqh] w-[12cqw] rounded-sm border border-dashed bg-bg transition-colors duration-[var(--motion-base)]",
              at === i ? "border-[color:rgb(var(--color-brand))]" : "border-[color:var(--color-border-strong)]"
            )}
          />
          <p className="mt-1.5 h-4 truncate text-center text-xs text-text-2">{notes[i] ?? ""}</p>
        </div>
      ))}

      {OUTCOMES.map((o) => {
        const on = outcome === o;
        return (
          <div
            key={o}
            className={cn(
              "absolute flex h-[28cqh] -translate-y-1/2 items-center gap-2 rounded-sm border pl-2 pr-[13cqw] transition-colors duration-[var(--motion-base)]",
              on ? "border-[color:rgb(var(--color-brand))] bg-brand/[0.06]" : "border-[color:var(--color-border)] bg-bg/60"
            )}
            style={{ left: `${PIPE.outcomeLabelX}%`, right: "1%", top: `${PIPE.outcomeY[o]}%` }}
          >
            <span className={cn("flex items-center gap-1.5 text-xs font-semibold leading-tight", on ? "text-text" : "text-muted")}>
              {o === "review" ? <PersonGlyph className={reviewing ? "text-link" : undefined} /> : null}
              {OUTCOME_LABEL[o]}
            </span>
            {tally ? (
              <span className="ml-auto shrink-0 whitespace-nowrap font-data text-xs text-text-2">{tally[o]} today</span>
            ) : null}
          </div>
        );
      })}
    </>
  );
}

/** The document itself: a sheet with its type and a few ruled lines. */
export function DocCard({ label, stamp, tone }: { label: string; stamp?: string; tone?: "success" | "warn" }) {
  return (
    <div className="flex h-full w-full flex-col rounded-[6px] border border-[color:var(--color-border-strong)] bg-n-0 p-[0.8cqw] shadow-2">
      <span className="truncate text-xs font-semibold leading-tight text-text">{label}</span>
      <span aria-hidden="true" className="mt-[0.6cqw] block h-[2px] w-[80%] rounded bg-text/15" />
      <span aria-hidden="true" className="mt-[0.5cqw] block h-[2px] w-[60%] rounded bg-text/15" />
      <span aria-hidden="true" className="mt-[0.5cqw] block h-[2px] w-[70%] rounded bg-text/15" />
      {stamp ? (
        <span
          className={cn(
            "mt-auto self-start truncate rounded-full px-1.5 text-[11px] font-semibold leading-5",
            tone === "warn" ? "bg-warn/[0.12] text-warn" : "bg-success/[0.12] text-success"
          )}
        >
          {stamp}
        </span>
      ) : null}
    </div>
  );
}
