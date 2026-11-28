"use client";

/**
 * Property: a building you can click. Items arrive for different units
 * (a tenant question, a repair request, a rent review, a lease) and each is
 * handled in a beat: answered from the lease, routed to the right contractor,
 * drafted for your approval, or checked against your terms. The unit pings
 * when something lands. Click any unit to see everything handled for it.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import s from "./scenes.module.css";
import { SceneShell } from "./SceneShell";
import { PanelHeading, PauseButton, StatusChip } from "./SceneParts";
import { Building, Panes } from "./PropertyArt";
import { FEED, KIND_LABEL, UNITS, historyFor, type Handled } from "./propertyData";
import { useOnScreen, useTicker } from "./useSceneClock";

const BEAT = 1400;

type Entry = Handled & { key: string };
type Incoming = { key: string; unit: string; item: Handled; handled: boolean };

const initialHistories = () =>
  Object.fromEntries(UNITS.map((u, i) => [u.id, historyFor(i, u).map((h, j) => ({ ...h, key: `${u.id}-0-${j}` }))])) as Record<
    string,
    Entry[]
  >;

export function PropertyScene() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(rootRef);
  const [paused, setPaused] = React.useState(false);
  const [selected, setSelected] = React.useState("3B");
  const [histories, setHistories] = React.useState(initialHistories);
  const [incoming, setIncoming] = React.useState<Incoming | null>(null);
  const beat = React.useRef(0);
  const incomingRef = React.useRef<Incoming | null>(null);

  const show = (next: Incoming) => {
    incomingRef.current = next;
    setIncoming(next);
  };

  useTicker(onScreen && !paused, BEAT, () => {
    const n = beat.current++;
    const cur = incomingRef.current;
    if (n % 2 === 0) {
      const f = FEED[(n / 2) % FEED.length];
      show({ key: `in-${n}`, unit: f.unit, item: f.item, handled: false });
    } else if (cur && !cur.handled) {
      setHistories((h) => ({ ...h, [cur.unit]: [{ ...cur.item, key: cur.key }, ...h[cur.unit]].slice(0, 4) }));
      show({ ...cur, handled: true });
    }
  });

  const unit = UNITS.find((u) => u.id === selected)!;
  const list = histories[selected];

  return (
    <SceneShell scene="property" interactive>
      <div
        ref={rootRef}
        className={cn(s.root, "grid h-full md:grid-cols-[minmax(0,1fr)_minmax(260px,38%)]")}
        data-paused={!onScreen || paused}
      >
        <div className="flex min-w-0 flex-col">
          <div className="flex min-h-[76px] items-center gap-3 px-4 pt-4 lg:px-5">
            <div className="min-w-0 flex-1" aria-live="off">
              {incoming ? (
                <p key={incoming.key + String(incoming.handled)} className={cn(s.enter, "text-sm leading-snug")}>
                  <span className="text-muted">{incoming.handled ? "Handled" : "New"}</span>{" "}
                  <span className="font-semibold">
                    {KIND_LABEL[incoming.item.kind].toLowerCase()} for {incoming.unit}
                  </span>
                  {incoming.handled ? (
                    <StatusChip tone={incoming.item.tone} className="ml-2 align-middle">
                      {incoming.item.status}
                    </StatusChip>
                  ) : null}
                </p>
              ) : (
                <p className="text-sm text-muted">Select a unit to see what was handled for it.</p>
              )}
            </div>
            <PauseButton paused={paused} onChange={setPaused} />
          </div>

          <div className="flex min-h-0 flex-1 justify-center px-6 pb-5 pt-2 lg:px-10">
            <Building
              renderUnit={(u) => {
                const isSel = u.id === selected;
                const isNew = incoming?.unit === u.id;
                return (
                  <button
                    type="button"
                    aria-pressed={isSel}
                    aria-label={`Unit ${u.id}, ${u.kind}${u.vacant ? ", vacant" : ""}`}
                    onClick={() => setSelected(u.id)}
                    className={cn(
                      "relative h-full w-full rounded-[4px] border-2 text-left transition-[background-color,border-color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100",
                      isSel
                        ? "border-[color:rgb(var(--color-brand))] bg-brand/10"
                        : "border-transparent bg-bg hover:border-[color:var(--color-border-strong)]",
                      u.vacant && !isSel && "bg-bg/50"
                    )}
                  >
                    <span className="absolute left-[8%] top-[10%] text-xs font-semibold leading-none">{u.id}</span>
                    {u.vacant ? (
                      <span className="absolute right-[8%] top-[10%] text-[11px] leading-none text-muted">Vacant</span>
                    ) : null}
                    <Panes vacant={u.vacant} />
                    {isNew ? (
                      <span
                        key={incoming!.key}
                        aria-hidden="true"
                        className={cn(
                          s.ping,
                          "absolute -right-1 -top-1 size-3 rounded-full border-2 border-[color:rgb(var(--color-bg))]",
                          incoming!.handled ? "bg-success" : "bg-brand"
                        )}
                      />
                    ) : null}
                  </button>
                );
              }}
            />
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col border-l bg-bg p-4 lg:p-5">
          <div aria-live="polite">
            <div className="flex items-center justify-between gap-3">
              <p className="text-lg font-semibold">Unit {unit.id}</p>
              <StatusChip tone={unit.vacant ? "neutral" : "success"}>{unit.vacant ? "Vacant" : "Let"}</StatusChip>
            </div>
            <p className="text-sm text-muted">{unit.kind}</p>
          </div>
          <PanelHeading className="mt-4">Handled for this unit</PanelHeading>
          <ol className="mt-2 min-h-0 flex-1 space-y-3 overflow-hidden">
            {list.slice(0, 3).map((h) => (
              <li key={h.key} className={cn(s.enter, "border-t border-[color:var(--color-border)] pt-3")}>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold">{KIND_LABEL[h.kind]}</span>
                  <StatusChip tone={h.tone}>{h.status}</StatusChip>
                </div>
                <p className="mt-1 text-xs text-muted">{h.asked}</p>
                <p className="mt-0.5 text-xs leading-snug text-text-2">{h.done}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </SceneShell>
  );
}
