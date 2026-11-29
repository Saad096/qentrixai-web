"use client";

/**
 * Construction: a project board that reads what the site sends in. Drawings,
 * design questions (RFIs), daily reports and safety photos arrive one at a
 * time, are sorted into their row and tagged with what matters: a missing
 * sign-off, an answer that is due, a missing hard hat. Pick any card to read
 * the summary and the suggested next step.
 *
 * It opens with a drawing already arriving in "Coming in" (review round 1,
 * defect 9), so the first beat files it rather than the board sitting idle.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import s from "./scenes.module.css";
import { SceneShell } from "./SceneShell";
import { PanelHeading, PauseButton } from "./SceneParts";
import { Board, CardFace, ItemDetail, type Placed } from "./ConstructionArt";
import { BY_ID, FEED, LANES, LANE_LABEL, START, type Lane } from "./constructionData";
import { useOnScreen, useTicker } from "./useSceneClock";

const BEAT = 1600;

const initialLanes = () => {
  const lanes = Object.fromEntries(LANES.map((l) => [l, [] as Placed[]])) as Record<Lane, Placed[]>;
  for (const id of START) lanes[BY_ID[id].lane].push({ key: `start-${id}`, item: BY_ID[id] });
  return lanes;
};

const FIRST_IN: Placed = { key: "in-0", item: BY_ID[FEED[0]] };

export function ConstructionScene() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(rootRef);
  const [paused, setPaused] = React.useState(false);
  const [lanes, setLanes] = React.useState(initialLanes);
  const [incoming, setIncoming] = React.useState<Placed | null>(FIRST_IN);
  const [selected, setSelected] = React.useState<Placed>(() => ({ key: "start-ph-l3", item: BY_ID["ph-l3"] }));
  const beat = React.useRef(1);
  const incomingRef = React.useRef<Placed | null>(FIRST_IN);

  useTicker(onScreen && !paused, BEAT, () => {
    const n = beat.current++;
    if (n % 2 === 0) {
      const id = FEED[(n / 2) % FEED.length];
      const next = { key: `in-${n}`, item: BY_ID[id] };
      incomingRef.current = next;
      setIncoming(next);
    } else if (incomingRef.current) {
      const p = incomingRef.current;
      incomingRef.current = null;
      setIncoming(null);
      setLanes((l) => ({ ...l, [p.item.lane]: [p, ...l[p.item.lane]].slice(0, 2) }));
    }
  });

  return (
    <SceneShell scene="construction" interactive>
      <div
        ref={rootRef}
        className={cn(s.root, "grid h-full md:grid-cols-[minmax(0,1fr)_minmax(250px,36%)]")}
        data-paused={!onScreen || paused}
      >
        <div className="flex min-h-0 min-w-0 flex-col">
          <div className="flex min-h-[76px] items-center gap-3 px-4 pt-4 lg:px-5">
            <span className="shrink-0 text-sm text-muted">Coming in</span>
            <div className="h-[62px] min-w-0 max-w-[280px] flex-1" aria-live="off">
              {incoming ? (
                <div
                  key={incoming.key}
                  className={cn(s.enter, "h-full rounded-sm border border-[color:var(--color-border-strong)] bg-bg shadow-1")}
                >
                  <CardFace item={incoming.item} />
                </div>
              ) : (
                <div className="flex h-full items-center rounded-sm border border-dashed border-[color:var(--color-border)] px-3 text-xs text-muted">
                  Sorting into the board
                </div>
              )}
            </div>
            <span className="ml-auto">
              <PauseButton paused={paused} onChange={setPaused} />
            </span>
          </div>

          <div className="min-h-0 flex-1 px-4 pb-4 pt-3 lg:px-5">
            <Board
              lanes={lanes}
              renderCard={(p) => {
                const isSel = p.key === selected.key;
                return (
                  <button
                    type="button"
                    aria-pressed={isSel}
                    aria-label={`${LANE_LABEL[p.item.lane]}: ${p.item.title}. ${p.item.flags.map((f) => f.text).join(", ")}`}
                    onClick={() => setSelected(p)}
                    className={cn(
                      s.fade,
                      "h-full min-h-[44px] w-full rounded-sm border bg-bg transition-[background-color,border-color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)] active:scale-[0.97] motion-reduce:active:scale-100",
                      isSel
                        ? "border-[color:rgb(var(--color-brand))] bg-brand/10"
                        : "border-[color:var(--color-border)] hover:border-[color:var(--color-border-strong)]"
                    )}
                  >
                    <CardFace item={p.item} />
                  </button>
                );
              }}
            />
          </div>
        </div>

        <div className="flex min-h-0 min-w-0 flex-col gap-2 overflow-hidden border-l bg-bg p-4 lg:p-5">
          <PanelHeading>Selected item</PanelHeading>
          <div key={selected.key} aria-live="polite" className={s.fade}>
            <ItemDetail item={selected.item} />
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
