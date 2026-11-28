/**
 * Still versions of the four industry scenes. Rendered on the server, so they
 * are in the HTML before any JavaScript runs. They are what phones (under
 * 768px) and visitors who ask for reduced motion keep seeing. From 768px up
 * each fills the same 16:10 stage as its interactive scene, so the swap does
 * not move the page. Under 768px the stage has no fixed ratio and the content
 * stacks.
 *
 * No hooks and no "use client": this file adds nothing to the client bundle.
 */
import { cn } from "@/lib/utils";
import s from "./scenes.module.css";
import { SceneShell } from "./SceneShell";
import { PanelHeading, StatusChip, type Tone } from "./SceneParts";
import type { SceneId } from "./meta";
import { LineDrawing } from "./ManufacturingArt";
import { Building, Panes } from "./PropertyArt";
import { KIND_LABEL, UNITS, historyFor } from "./propertyData";
import { DocCard, PIPE, Pipeline, PersonGlyph } from "./ProfessionalArt";
import { DOCS, STATIONS, TYPE_LABEL } from "./professionalData";
import { Board, CardFace, ItemDetail, type Placed } from "./ConstructionArt";
import { BY_ID, LANES, START, type Lane } from "./constructionData";

export function SceneFallback({ scene }: { scene: SceneId }) {
  return (
    <SceneShell scene={scene} interactive={false}>
      {scene === "manufacturing" ? (
        <ManufacturingStill />
      ) : scene === "property" ? (
        <PropertyStill />
      ) : scene === "professional-services" ? (
        <ProfessionalStill />
      ) : (
        <ConstructionStill />
      )}
    </SceneShell>
  );
}

const panel = "flex min-w-0 flex-col gap-3 border-t bg-bg p-4 md:border-l md:border-t-0 lg:p-5";

/* ---- Manufacturing -------------------------------------------------------- */

// Where the parts sit on the belt in the still: before the camera, after it,
// and one already in the review bin.
const STILL_PARTS = [6, 16, 26, 36, 46, 66, 76, 86];

function ManufacturingStill() {
  return (
    <div className="grid md:h-full md:grid-cols-[minmax(0,1fr)_minmax(250px,34%)]">
      <div className="flex min-w-0 flex-col">
        <p className="px-4 pt-4 text-sm text-text-2 lg:px-5">Defect detection and predictive maintenance are on.</p>
        <div className="flex flex-1 items-center px-4 py-3 lg:px-5">
          <div className={cn(s.cq, "relative aspect-[16/10] w-full overflow-hidden")} aria-hidden="true">
            <LineDrawing detect drive="brand" />
            {STILL_PARTS.map((x, i) => (
              <div
                key={x}
                className="absolute left-0 top-[calc(54.6%-3.1cqw)] -ml-[2.1cqw]"
                style={{ transform: `translateX(${x}cqw)` }}
              >
                <div className="relative h-[3.1cqw] w-[4.2cqw] rounded-[0.5cqw] border-[0.2cqw] border-n-700 bg-n-0">
                  <span className="absolute left-1/2 top-1/2 size-[1.1cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.2cqw] border-n-500" />
                  {i > 4 ? (
                    <span className="absolute -right-[0.7cqw] -top-[0.7cqw] size-[1.3cqw] rounded-full border-[0.2cqw] border-n-0 bg-success" />
                  ) : null}
                </div>
              </div>
            ))}
            <div className="absolute left-0 top-[calc(54.6%-3.1cqw)] -ml-[2.1cqw]" style={{ transform: "translate(62cqw, 13cqw)" }}>
              <div className="h-[3.1cqw] w-[4.2cqw] rounded-[0.5cqw] border-[0.2cqw] border-danger bg-n-0" />
            </div>
            <div className="absolute left-[65%] top-[63%] hidden max-w-[34%] rounded-sm md:block border border-[color:var(--color-border)] bg-bg px-2.5 py-1.5 text-xs shadow-1">
              <span className="font-semibold text-danger">Held</span> <span className="text-text-2">scratch on housing</span>
            </div>
          </div>
        </div>
      </div>
      <div className={panel}>
        <PanelHeading>This shift so far</PanelHeading>
        <dl className="-mt-1 grid grid-cols-3 gap-2">
          {(
            [
              ["Passed", "42", "text-text"],
              ["Held", "3", "text-danger"],
              ["Missed", "0", "text-text"],
            ] as const
          ).map(([k, v, c]) => (
            <div key={k} className="rounded-sm bg-surface px-2.5 py-2">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className={cn("font-data text-lg font-semibold", c)}>{v}</dd>
            </div>
          ))}
        </dl>
        <PanelHeading>Machine health</PanelHeading>
        <ul className="-mt-1 space-y-1.5">
          {(
            [
              ["Press motor", "Normal", "success"],
              ["Belt drive", "Fix booked", "brand"],
              ["Packing arm", "Normal", "success"],
            ] as [string, string, Tone][]
          ).map(([n, l, t]) => (
            <li key={n} className="flex items-center justify-between gap-2 text-sm">
              {n}
              <StatusChip tone={t}>{l}</StatusChip>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-snug text-warn">
          Ticket raised: belt drive bearing wearing. Fix booked for shift change, so the line does not stop.
        </p>
      </div>
    </div>
  );
}

/* ---- Property --------------------------------------------------------------- */

function PropertyStill() {
  const i = UNITS.findIndex((u) => u.id === "3B");
  const unit = UNITS[i];
  const list = historyFor(i, unit);
  return (
    <div className="grid md:h-full md:grid-cols-[minmax(0,1fr)_minmax(260px,38%)]">
      <div className="flex min-w-0 flex-col">
        <p className="flex min-h-[60px] items-center px-4 pt-4 text-sm md:min-h-[76px] lg:px-5">
          <span className="text-muted">Handled</span>&nbsp;<span className="font-semibold">repair request for 3B</span>
          <StatusChip tone="brand" className="ml-2">
            Routed
          </StatusChip>
        </p>
        <div className="flex h-[340px] justify-center px-6 pb-5 pt-2 md:h-auto md:min-h-0 md:flex-1 lg:px-10" aria-hidden="true">
          <Building
            renderUnit={(u) => (
              <div
                className={cn(
                  "relative h-full w-full rounded-[4px] border-2",
                  u.id === "3B" ? "border-[color:rgb(var(--color-brand))] bg-brand/10" : "border-transparent bg-bg",
                  u.vacant && "bg-bg/50"
                )}
              >
                <span className="absolute left-[8%] top-[10%] text-xs font-semibold leading-none">{u.id}</span>
                <Panes vacant={u.vacant} />
              </div>
            )}
          />
        </div>
      </div>
      <div className={panel}>
        <div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-lg font-semibold">Unit {unit.id}</p>
            <StatusChip tone="success">Let</StatusChip>
          </div>
          <p className="text-sm text-muted">{unit.kind}</p>
        </div>
        <PanelHeading>Handled for this unit</PanelHeading>
        <ol className="-mt-1 space-y-3">
          {list.map((h) => (
            <li key={h.asked} className="border-t border-[color:var(--color-border)] pt-3">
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
  );
}

/* ---- Professional services ------------------------------------------------------- */

function ProfessionalStill() {
  const doc = DOCS.contract[0];
  return (
    <div className="flex flex-col md:h-full">
      <p className="px-4 pt-4 text-sm text-text-2 md:min-h-[60px] lg:px-5">
        A {TYPE_LABEL[doc.type].toLowerCase()} has been read and checked, and is waiting for a person.
      </p>

      {/* From 768px: the pipeline, frozen at the review step. */}
      <div className={cn(s.cqs, "relative mx-4 my-3 hidden min-h-0 flex-1 md:block lg:mx-5")} aria-hidden="true">
        <Pipeline
          at={-1}
          outcome="review"
          reviewing
          notes={[TYPE_LABEL[doc.type], doc.sortedAs, "4 details", "1 issue"]}
          tally={{ approved: 9, review: 3, filed: 6 }}
        />
        <div
          className="absolute left-0 top-0 h-[24cqh] w-[10.5cqw]"
          style={{ transform: `translate(calc(${PIPE.outcomeX}cqw - 5.25cqw), calc(${PIPE.outcomeY.review}cqh - 12cqh))` }}
        >
          <DocCard label={TYPE_LABEL[doc.type]} stamp="With a person" tone="warn" />
        </div>
      </div>

      {/* Under 768px: the same journey as a short list. */}
      <ol className="space-y-2 px-4 py-4 md:hidden">
        {STATIONS.map((st, i) => (
          <li key={st} className="flex items-center justify-between gap-3 text-sm">
            <span className="font-semibold">{st}</span>
            <span className="truncate text-text-2">
              {[TYPE_LABEL[doc.type], doc.sortedAs, "4 details", "1 issue"][i]}
            </span>
          </li>
        ))}
        <li className="flex items-center justify-between gap-3 text-sm">
          <span className="flex items-center gap-1.5 font-semibold">
            <PersonGlyph className="text-link" />
            Needs a person
          </span>
          <StatusChip tone="warn">With a person</StatusChip>
        </li>
      </ol>

      <div className="grid shrink-0 border-t bg-bg md:h-[38%] md:min-h-0 md:grid-cols-2">
        <div className="min-w-0 border-b p-4 md:border-b-0 md:border-r lg:px-5">
          <PanelHeading>Details read</PanelHeading>
          <dl className="mt-2 space-y-1.5">
            {doc.fields.map(([k, v]) => (
              <div key={k} className="flex gap-3 text-sm">
                <dt className="w-[42%] shrink-0 truncate text-muted">{k}</dt>
                <dd className="min-w-0 truncate font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="min-w-0 p-4 lg:px-5">
          <PanelHeading>What happened</PanelHeading>
          <ol className="mt-2 space-y-1.5 text-sm leading-snug">
            <li className="flex items-start gap-2">
              <StatusChip tone="neutral" className="mt-px">
                Step
              </StatusChip>
              <span className="text-text-2">Sorted as: {doc.sortedAs.toLowerCase()}</span>
            </li>
            <li className="flex items-start gap-2">
              <StatusChip tone="warn" className="mt-px">
                Issue
              </StatusChip>
              <span className="text-text-2">{doc.check}</span>
            </li>
            <li className="flex items-start gap-2">
              <StatusChip tone="brand" className="mt-px">
                Person
              </StatusChip>
              <span className="text-text-2">Passed to a person to review</span>
            </li>
          </ol>
        </div>
      </div>
    </div>
  );
}

/* ---- Construction ----------------------------------------------------------------- */

function ConstructionStill() {
  const lanes = Object.fromEntries(LANES.map((l) => [l, [] as Placed[]])) as Record<Lane, Placed[]>;
  for (const id of START) lanes[BY_ID[id].lane].push({ key: id, item: BY_ID[id] });
  lanes.drawings.unshift({ key: "m310", item: BY_ID.m310 });
  lanes.rfis.unshift({ key: "rfi43", item: BY_ID.rfi43 });
  const selected = BY_ID["ph-l3"];
  return (
    <div className="grid md:h-full md:grid-cols-[minmax(0,1fr)_minmax(250px,36%)]">
      <div className="flex min-h-0 min-w-0 flex-col">
        <p className="flex items-center px-4 pt-4 text-sm text-text-2 md:min-h-[76px] lg:px-5">
          Six items sorted. Three need someone on site to act.
        </p>
        <div className="hidden min-h-0 flex-1 px-4 pb-4 pt-3 md:block lg:px-5" aria-hidden="true">
          <Board
            lanes={lanes}
            renderCard={(p) => (
              <div
                className={cn(
                  "h-full rounded-sm border bg-bg",
                  p.item.id === selected.id ? "border-[color:rgb(var(--color-brand))] bg-brand/10" : "border-[color:var(--color-border)]"
                )}
              >
                <CardFace item={p.item} />
              </div>
            )}
          />
        </div>
        <ul className="space-y-2 px-4 py-4 md:hidden">
          {[BY_ID.a201, BY_ID.rfi42, BY_ID["dr-tue"]].map((it) => (
            <li key={it.id} className="flex items-center justify-between gap-3 text-sm">
              <span className="min-w-0 truncate font-semibold">{it.title}</span>
              <StatusChip tone={it.flags[0].tone}>{it.flags[0].text}</StatusChip>
            </li>
          ))}
        </ul>
      </div>
      <div className={cn(panel, "md:overflow-hidden")}>
        <PanelHeading>Selected item</PanelHeading>
        <ItemDetail item={selected} />
      </div>
    </div>
  );
}
