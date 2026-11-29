"use client";

/**
 * Professional services: one document at a time travels through the office.
 * It is received, sorted, its key details are read, it is checked against
 * your rules, and then it is approved, filed or handed to a person. When a
 * person is needed the scene waits on them: the reviewer's decision is its
 * own step before the document moves on.
 *
 * The visitor picks the document type; when they leave it alone the scene
 * sends the next one itself. The card moves with a transform transition, so
 * a new pick mid-journey simply starts a fresh card.
 *
 * It opens mid-morning rather than empty (review round 1, defect 9): an
 * invoice is already read and checked, and each outcome shows how many
 * documents reached it earlier today. The tallies are illustrative, like
 * everything in the scene, and grow as documents finish.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import s from "./scenes.module.css";
import { SceneShell } from "./SceneShell";
import { ChoiceButton, PanelHeading, PauseButton, StatusChip } from "./SceneParts";
import { DocCard, PIPE, Pipeline } from "./ProfessionalArt";
import { DOCS, ORDER, TYPE_LABEL, type Doc, type DocType, type Outcome } from "./professionalData";
import { useOnScreen, useTicker } from "./useSceneClock";

const STEP = 1250;

type Run = { doc: Doc; key: number; stage: number };

/** Where the day stands when the scene opens. Illustrative. */
const START_TALLY: Record<Outcome, number> = { approved: 9, review: 3, filed: 6 };

const endOf = (d: Doc) => (d.outcome === "review" ? 9 : 7);

function placeOf(run: Run): { x: number; y: number; outcome: Outcome | null } {
  const { doc, stage } = run;
  if (stage <= 3) return { x: PIPE.stationX[stage], y: PIPE.y, outcome: null };
  const o = stage >= 6 && doc.reviewer ? doc.reviewer.then : doc.outcome;
  return { x: PIPE.outcomeX, y: PIPE.outcomeY[o], outcome: o };
}

/** The next variant of a document type, so repeat picks show different outcomes. */
function pick(counts: Record<DocType, number>, type: DocType) {
  const i = ++counts[type];
  return DOCS[type][i % DOCS[type].length];
}

export function ProfessionalServicesScene() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(rootRef);
  const [paused, setPaused] = React.useState(false);
  const variant = React.useRef<Record<DocType, number>>({ contract: 0, invoice: 0, letter: 0 });
  const autoIdx = React.useRef(1);
  const [run, setRun] = React.useState<Run>(() => ({ doc: DOCS.invoice[0], key: 0, stage: 3 }));
  const [tally, setTally] = React.useState(START_TALLY);

  const send = (type: DocType) => setRun((r) => ({ doc: pick(variant.current, type), key: r.key + 1, stage: 0 }));

  useTicker(onScreen && !paused, STEP, () => {
    setRun((r) => {
      if (r.stage < endOf(r.doc)) {
        // A document that needs no person skips the review steps.
        const next = r.stage + 1;
        return { ...r, stage: r.doc.outcome !== "review" && next === 5 ? 6 : next };
      }
      return r;
    });
  });

  // When a run has finished and been on show for its last beats, send the next one.
  const finished = run.stage >= endOf(run.doc);
  const counted = React.useRef(-1);
  React.useEffect(() => {
    if (!finished || counted.current === run.key) return;
    counted.current = run.key;
    const o = run.doc.reviewer ? run.doc.reviewer.then : run.doc.outcome;
    setTally((t) => ({ ...t, [o]: t[o] + 1 }));
  }, [finished, run]);
  React.useEffect(() => {
    if (!finished || paused || !onScreen) return;
    const t = window.setTimeout(() => {
      const type = ORDER[autoIdx.current++ % ORDER.length];
      setRun((r) => ({ doc: pick(variant.current, type), key: r.key + 1, stage: 0 }));
    }, STEP);
    return () => window.clearTimeout(t);
  }, [finished, paused, onScreen]);

  const { doc, stage } = run;
  const place = placeOf(run);
  const reviewing = doc.outcome === "review" && stage >= 4 && stage < 6;
  const done = stage >= 6;
  const notes = [
    stage >= 0 ? TYPE_LABEL[doc.type] : null,
    stage >= 1 ? doc.sortedAs : null,
    stage >= 2 ? `${doc.fields.length} details` : null,
    stage >= 3 ? (doc.checkOk ? "All clear" : "1 issue") : null,
  ];

  const happened: { text: string; tone?: "success" | "warn" | "brand" }[] = [];
  if (stage >= 1) happened.push({ text: `Sorted as: ${doc.sortedAs.toLowerCase()}` });
  if (stage >= 3) happened.push({ text: doc.check, tone: doc.checkOk ? "success" : "warn" });
  if (stage >= 4 && doc.outcome === "review") happened.push({ text: "Passed to a person to review", tone: "brand" });
  if (stage >= 5 && doc.reviewer) happened.push({ text: doc.reviewer.note });
  if (done) happened.push({ text: doc.result, tone: "success" });

  return (
    <SceneShell scene="professional-services" interactive>
      <div ref={rootRef} className={cn(s.root, "flex h-full flex-col")} data-paused={!onScreen || paused}>
        <div className="flex flex-wrap items-center gap-2 px-4 pt-4 lg:px-5">
          <span className="mr-1 text-sm text-muted" id="ps-send-label">
            Send a document
          </span>
          <div role="group" aria-labelledby="ps-send-label" className="flex flex-wrap gap-2">
            {(Object.keys(TYPE_LABEL) as DocType[]).map((t) => (
              <ChoiceButton key={t} selected={doc.type === t} onClick={() => send(t)}>
                {TYPE_LABEL[t]}
              </ChoiceButton>
            ))}
          </div>
          <span className="ml-auto">
            <PauseButton paused={paused} onChange={setPaused} />
          </span>
        </div>

        <div
          role="img"
          aria-label={`A ${TYPE_LABEL[doc.type].toLowerCase()} moving through four steps: received, sorted, details read, checked. Then it is approved, filed, or passed to a person.`}
          className={cn(s.cqs, "relative mx-4 my-3 min-h-0 flex-1 lg:mx-5")}
        >
          <Pipeline at={stage <= 3 ? stage : -1} outcome={place.outcome} reviewing={reviewing} notes={notes} tally={tally} />
          <div
            key={run.key}
            aria-hidden="true"
            className={cn(s.travel, s.fade, "absolute left-0 top-0 h-[24cqh] w-[10.5cqw]")}
            style={{ transform: `translate(calc(${place.x}cqw - 5.25cqw), calc(${place.y}cqh - 12cqh))` }}
          >
            <DocCard
              label={TYPE_LABEL[doc.type]}
              stamp={done ? (doc.result.startsWith("Approved") ? "Approved" : "Filed") : reviewing ? "With a person" : undefined}
              tone={reviewing ? "warn" : "success"}
            />
          </div>
        </div>

        <div className="grid h-[38%] min-h-0 shrink-0 grid-cols-2 border-t bg-bg">
          <div className="min-w-0 border-r p-4 lg:px-5">
            <PanelHeading>Details read</PanelHeading>
            <dl className="mt-2 space-y-1.5">
              {doc.fields.map(([k, v], i) => (
                <div
                  key={`${run.key}-${k}`}
                  className={cn(
                    "flex gap-3 text-sm transition-opacity duration-[var(--motion-base)]",
                    stage >= 2 ? "opacity-100" : "opacity-0"
                  )}
                  style={{ transitionDelay: stage >= 2 ? `${i * 70}ms` : "0ms" }}
                >
                  <dt className="w-[42%] shrink-0 truncate text-muted">{k}</dt>
                  <dd className="min-w-0 truncate font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="min-w-0 p-4 lg:px-5">
            <PanelHeading>What happened</PanelHeading>
            <ol className="mt-2 space-y-1.5">
              {happened.length === 0 ? <li className="text-sm text-muted">Received. Reading it now.</li> : null}
              {happened.map((h) => (
                <li key={`${run.key}-${h.text}`} className={cn(s.enter, "flex items-start gap-2 text-sm leading-snug")}>
                  {h.tone ? (
                    <StatusChip tone={h.tone} className="mt-px">
                      {h.tone === "success" ? "Done" : h.tone === "warn" ? "Issue" : "Person"}
                    </StatusChip>
                  ) : (
                    <StatusChip tone="neutral" className="mt-px">
                      Step
                    </StatusChip>
                  )}
                  <span className="min-w-0 text-text-2">{h.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}
