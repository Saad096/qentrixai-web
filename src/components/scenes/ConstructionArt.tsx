/**
 * Still pieces of the construction scene: the safety photo drawn as a simple
 * scaffold with two figures, and the item detail panel. Both are shared with
 * the server-rendered fallback, so no hooks.
 */
import { cn } from "@/lib/utils";
import { StatusChip } from "./SceneParts";
import { LANES, LANE_LABEL, type Lane, type SiteItem } from "./constructionData";

/**
 * A drawn site photo: scaffold, two figures without faces. When `ppeMissing`
 * one figure has no hard hat and a detection box sits around its head.
 */
export function SafetyPhoto({ ppeMissing, className }: { ppeMissing: boolean; className?: string }) {
  const ink = "rgb(var(--color-text) / 0.75)";
  const hat = "rgb(var(--color-warn))";
  return (
    <div className={cn("relative overflow-hidden rounded-sm border bg-surface-2", className)}>
      <svg viewBox="0 0 200 110" className="block h-auto w-full" aria-hidden="true">
        <rect x="0" y="96" width="200" height="14" fill="rgb(var(--color-text) / 0.08)" />
        {/* scaffold */}
        {[20, 80, 140, 196].map((x) => (
          <line key={x} x1={x} x2={x} y1="8" y2="96" stroke={ink} strokeWidth="1.4" />
        ))}
        {[30, 62, 94].map((y) => (
          <line key={y} x1="14" x2="200" y1={y} y2={y} stroke={ink} strokeWidth="1.4" />
        ))}
        <line x1="20" x2="80" y1="62" y2="30" stroke={ink} strokeWidth="0.8" />
        <line x1="140" x2="196" y1="62" y2="30" stroke={ink} strokeWidth="0.8" />
        {/* figure with a hard hat */}
        <g fill="rgb(var(--color-text) / 0.55)">
          <circle cx="104" cy="40" r="5" />
          <path d="M96 62 L98 48 Q104 45 110 48 L112 62 Z" />
        </g>
        <path d="M98.5 38 Q104 30 109.5 38 Z" fill={hat} />
        {/* figure without one */}
        <g fill="rgb(var(--color-text) / 0.55)">
          <circle cx="160" cy="40" r="5" />
          <path d="M152 62 L154 48 Q160 45 166 48 L168 62 Z" />
        </g>
        {ppeMissing ? null : <path d="M154.5 38 Q160 30 165.5 38 Z" fill={hat} />}
        {ppeMissing ? (
          <rect x="149" y="28" width="22" height="22" fill="none" stroke="rgb(var(--color-danger))" strokeWidth="1.4" rx="1.5" />
        ) : (
          <rect x="92" y="28" width="80" height="36" fill="none" stroke="rgb(var(--color-success))" strokeWidth="1.2" strokeDasharray="3 2" rx="1.5" />
        )}
      </svg>
      <span
        className={cn(
          "absolute right-[3%] top-[3%] rounded-[4px] px-1.5 text-[11px] font-semibold leading-5 text-n-0",
          ppeMissing ? "bg-danger" : "bg-success"
        )}
      >
        {ppeMissing ? "Hard hat not detected" : "Hard hats on"}
      </span>
    </div>
  );
}

/** Everything known about one item: summary, flags, the suggested next step. */
export function ItemDetail({ item, compact }: { item: SiteItem; compact?: boolean }) {
  return (
    <div className="flex min-h-0 flex-col gap-3">
      <div>
        <p className="text-md font-semibold leading-snug">{item.title}</p>
        <p className="text-xs text-muted">{item.from}</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {item.flags.map((f) => (
          <StatusChip key={f.text} tone={f.tone}>
            {f.text}
          </StatusChip>
        ))}
      </div>
      {item.lane === "safety" && !compact ? <SafetyPhoto ppeMissing={!!item.ppeMissing} /> : null}
      <div className="text-sm leading-snug text-text-2">
        <p>{item.summary[0]}</p>
        <p>{item.summary[1]}</p>
      </div>
      <div className="rounded-sm bg-surface px-3 py-2.5">
        <p className="text-xs font-semibold text-muted">Next step</p>
        <p className="mt-0.5 text-sm leading-snug">{item.next}</p>
      </div>
    </div>
  );
}

export type Placed = { key: string; item: SiteItem };

/**
 * The board: one row per kind of paperwork, newest card first. Cards come
 * from `renderCard` so the scene can make them buttons and the fallback tiles.
 */
export function Board({
  lanes,
  renderCard,
}: {
  lanes: Record<Lane, Placed[]>;
  renderCard: (p: Placed) => React.ReactNode;
}) {
  return (
    <div className="grid h-full grid-rows-4 gap-2">
      {LANES.map((lane) => (
        <div
          key={lane}
          className="grid min-h-0 grid-cols-[minmax(84px,22%)_minmax(0,1fr)_minmax(0,1fr)] items-stretch gap-2 rounded-sm border border-[color:var(--color-border)] bg-bg/60 p-1.5"
        >
          <div className="flex min-w-0 flex-col justify-center px-1.5">
            <p className="text-sm font-semibold leading-tight">{LANE_LABEL[lane]}</p>
          </div>
          {[0, 1].map((i) => {
            const p = lanes[lane][i];
            return (
              <div key={p ? p.key : `empty-${i}`} className="min-h-0 min-w-0">
                {p ? renderCard(p) : <div className="h-full rounded-sm border border-dashed border-[color:var(--color-border)]" />}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** The face of one card on the board. */
export function CardFace({ item }: { item: SiteItem }) {
  const flag = item.flags[0];
  return (
    <span className="flex h-full min-w-0 flex-col justify-center gap-1 px-2.5 py-1.5 text-left">
      <span className="block truncate text-sm font-semibold leading-tight">{item.title}</span>
      <StatusChip tone={flag.tone} className="self-start">
        {flag.text}
      </StatusChip>
    </span>
  );
}
