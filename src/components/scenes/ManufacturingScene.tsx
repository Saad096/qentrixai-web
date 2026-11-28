"use client";

/**
 * Manufacturing: a production line seen from the side. Parts ride a belt past
 * a press, a camera station and packing. Two switches show what our systems
 * add:
 *
 * - Defect detection: the camera checks each part. Faulty ones are marked,
 *   dropped into the review bin and counted with a reason. Off, they ride
 *   through to packing and are counted as missed.
 * - Predictive maintenance: vibration on the belt drive climbs over the
 *   shift. On, a repair ticket is raised at the warning line and the drive is
 *   serviced at the shift change. Off, nobody sees it coming and the line
 *   stops when the drive fails.
 *
 * One clock drives everything (one tick = one minute on the line). Parts move
 * with CSS keyframes timed to that clock, so the belt is compositor-only.
 */
import * as React from "react";
import { cn } from "@/lib/utils";
import s from "./scenes.module.css";
import { SceneShell } from "./SceneShell";
import { PanelHeading, PauseButton, SceneToggle, StatusChip, type Tone } from "./SceneParts";
import { LineDrawing } from "./ManufacturingArt";
import { useOnScreen, useTicker } from "./useSceneClock";

const TICK = 1000;
const TO_CAMERA = 6;
const PASS_TICKS = 11;
const DIVERT_TICKS = 8;
const WARN = 62;
const FAIL = 100;
const WEAR_STEP = 3.4;
const SERVICE_AFTER = 7;
const STOP_TICKS = 6;
const HISTORY = 22;

const REASONS = ["Scratch on housing", "Hole out of position", "Clip missing", "Dent on edge"];
const isFaulty = (id: number) => id % 6 === 4;

/** Repeatable jitter in [0, 1) so the gauges look measured, not drawn. */
const jitter = (n: number) => {
  const x = Math.sin(n * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

type Part = { id: number; born: number; faulty: boolean; reason: string; checked: boolean };
type LogLine = { id: number; time: string; text: string; tone: Tone };

type Sim = {
  clock: number; // minutes since 09:00, always runs
  line: number; // belt ticks, stops when the line stops
  nextId: number;
  parts: Part[];
  passed: number;
  held: number;
  missed: number;
  lastHeld: { reason: string; at: number } | null;
  wear: number;
  history: number[];
  ticket: { at: number } | null;
  stoppedUntil: number | null;
  stops: number;
  log: LogLine[];
};

const TONE_TEXT: Record<Tone, string> = {
  success: "text-success",
  warn: "text-warn",
  danger: "text-danger",
  brand: "text-link",
  neutral: "text-text-2",
};

const fmtClock = (m: number) => {
  const h = 9 + Math.floor(m / 60);
  return `${String(h).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};

function newPart(id: number, born: number, detect: boolean): Part {
  const faulty = isFaulty(id);
  return { id, born, faulty, reason: REASONS[Math.floor(id / 6) % REASONS.length], checked: detect };
}

function initialSim(): Sim {
  // Start with a full belt: parts born before tick 0 mount with a negative
  // animation delay, so they appear mid-ride rather than all at the start.
  const parts: Part[] = [];
  for (let b = -10; b < 0; b++) parts.push(newPart(b + 10, b, false));
  return {
    clock: 0,
    line: 0,
    nextId: 10,
    parts,
    passed: 0,
    held: 0,
    missed: 0,
    lastHeld: null,
    wear: 34,
    history: Array.from({ length: HISTORY }, (_, i) => 22 + i * 0.6 + jitter(i) * 4),
    ticket: null,
    stoppedUntil: null,
    stops: 0,
    log: [],
  };
}

function step(prev: Sim, detect: boolean, maintain: boolean): Sim {
  const sim: Sim = { ...prev, clock: prev.clock + 1 };
  const log: LogLine[] = [];
  const say = (text: string, tone: Tone) => log.push({ id: sim.clock * 10 + log.length, time: fmtClock(sim.clock), text, tone });

  if (sim.stoppedUntil !== null) {
    if (sim.clock >= sim.stoppedUntil) {
      sim.stoppedUntil = null;
      sim.wear = 8;
      say("Belt drive replaced, line restarted", "neutral");
    }
  } else {
    const line = prev.line + 1;
    sim.line = line;
    let { passed, held, missed, lastHeld } = sim;
    const parts: Part[] = [];
    for (const p of prev.parts) {
      if (p.born + TO_CAMERA === line) {
        if (!p.faulty) passed++;
        else if (p.checked) {
          held++;
          lastHeld = { reason: p.reason, at: sim.clock };
          say(`Part held: ${p.reason.toLowerCase()}`, "danger");
        } else missed++;
      }
      const life = p.faulty && p.checked ? DIVERT_TICKS : PASS_TICKS;
      if (line - p.born < life) parts.push(p);
    }
    parts.push(newPart(sim.nextId, line, detect));
    Object.assign(sim, { parts, passed, held, missed, lastHeld, nextId: sim.nextId + 1 });
    sim.wear = prev.wear + WEAR_STEP * (0.7 + jitter(sim.clock) * 0.6);
  }

  if (maintain && !sim.ticket && sim.stoppedUntil === null && sim.wear >= WARN) {
    sim.ticket = { at: sim.clock };
    say("Ticket raised: belt drive bearing wearing. Fix booked for shift change", "warn");
  }
  if (sim.ticket && sim.clock >= sim.ticket.at + SERVICE_AFTER) {
    sim.ticket = null;
    sim.wear = 12;
    say("Belt drive serviced at shift change. No stoppage", "success");
  }
  if (sim.stoppedUntil === null && sim.wear >= FAIL) {
    sim.stoppedUntil = sim.clock + STOP_TICKS;
    sim.stops = prev.stops + 1;
    sim.ticket = null;
    say("Line stopped: belt drive failed without warning", "danger");
  }

  const reading = Math.min(sim.wear, FAIL) + (jitter(sim.clock + 7) - 0.5) * 5;
  sim.history = [...prev.history.slice(1), Math.max(4, reading)];
  sim.log = [...log.reverse(), ...prev.log].slice(0, 4);
  return sim;
}

/**
 * Review round 1, defect 9: the scene used to open with both checks off and
 * every counter at zero. It now opens mid-shift with both checks on, the
 * same picture as the still version, so the first view already tells the
 * story; switching a check off shows what changes. The warm-up runs the real
 * simulation, then rebases the belt so the parts on it mount mid-ride.
 */
const WARM_TICKS = 48;
function warmSim(): Sim {
  let sim = initialSim();
  sim = { ...sim, parts: sim.parts.map((p) => ({ ...p, checked: true })) };
  for (let i = 0; i < WARM_TICKS; i++) sim = step(sim, true, true);
  const offset = sim.line;
  return { ...sim, line: 0, parts: sim.parts.map((p) => ({ ...p, born: p.born - offset })) };
}

export function ManufacturingScene() {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(rootRef);
  const [paused, setPaused] = React.useState(false);
  const [detect, setDetect] = React.useState(true);
  const [maintain, setMaintain] = React.useState(true);
  const [sim, setSim] = React.useState(warmSim);

  const running = onScreen && !paused;
  useTicker(running, TICK, () => setSim((prev) => step(prev, detect, maintain)));

  const stopped = sim.stoppedUntil !== null;
  const beltStill = !running || stopped;
  const driveState: { label: string; tone: Tone } = stopped
    ? { label: "Failed", tone: "danger" }
    : sim.ticket
      ? { label: "Fix booked", tone: "brand" }
      : sim.wear >= WARN
        ? { label: "Wearing", tone: "warn" }
        : { label: "Normal", tone: "success" };
  const showHeld = detect && sim.lastHeld && sim.clock - sim.lastHeld.at < 3;

  return (
    <SceneShell scene="manufacturing" interactive>
      <div
        ref={rootRef}
        className={cn(s.root, "grid h-full md:grid-cols-[minmax(0,1fr)_minmax(250px,34%)]")}
        data-paused={beltStill}
        style={{ "--tick": `${TICK}ms` } as React.CSSProperties}
      >
        {/* Line */}
        <div className="flex min-w-0 flex-col">
          <div className="flex flex-wrap items-center gap-2 px-4 pt-4 lg:px-5">
            <SceneToggle label="Defect detection" on={detect} onChange={setDetect} />
            <SceneToggle label="Predictive maintenance" on={maintain} onChange={setMaintain} />
            <span className="ml-auto">
              <PauseButton paused={paused} onChange={setPaused} />
            </span>
          </div>

          <div className="flex flex-1 items-center px-4 lg:px-5">
            <div
              role="img"
              aria-label={`Side view of a production line: parts pass a press, a camera station and packing. Defect detection is ${
                detect ? "on" : "off"
              }, predictive maintenance is ${maintain ? "on" : "off"}.${stopped ? " The line has stopped." : ""}`}
              className={cn(s.cq, "relative aspect-[16/10] w-full overflow-hidden")}
            >
              <LineDrawing detect={detect} drive={driveState.tone} />

              {/* Moving belt surface */}
              <div className="absolute left-[3%] right-[3%] top-[54.6%] h-[4%] overflow-hidden rounded-[2px]">
                <div className={cn(s.beltSurface, s.anim)} />
              </div>

              {/* Parts */}
              {sim.parts.map((p) => {
                const atCamera = sim.line >= p.born + TO_CAMERA;
                const held = p.faulty && p.checked;
                return (
                  <div
                    key={p.id}
                    className={cn(s.part, s.anim, held ? s.partDivert : s.partPass, "left-0 -ml-[2.1cqw] top-[calc(54.6%-3.1cqw)]")}
                    style={{ animationDelay: `${Math.min(0, p.born) * TICK}ms` }}
                    aria-hidden="true"
                  >
                    <div
                      className={cn(
                        "relative h-[3.1cqw] w-[4.2cqw] rounded-[0.5cqw] border-[0.2cqw] bg-n-0 transition-colors duration-[var(--motion-base)]",
                        held && atCamera ? "border-danger" : "border-n-700"
                      )}
                    >
                      <span className="absolute left-1/2 top-1/2 size-[1.1cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[0.2cqw] border-n-500" />
                      {p.faulty ? (
                        <span className="absolute left-[12%] top-[22%] h-[0.25cqw] w-[45%] rotate-[-24deg] rounded-full bg-danger" />
                      ) : null}
                      {p.checked && !p.faulty && atCamera ? (
                        <span className="absolute -right-[0.7cqw] -top-[0.7cqw] size-[1.3cqw] rounded-full border-[0.2cqw] border-n-0 bg-success" />
                      ) : null}
                    </div>
                  </div>
                );
              })}

              {/* What the camera just held back */}
              {showHeld && sim.lastHeld ? (
                <div
                  key={sim.lastHeld.at}
                  className={cn(
                    s.enter,
                    "absolute left-[65%] top-[63%] max-w-[34%] rounded-sm border border-[color:var(--color-border)] bg-bg px-2.5 py-1.5 text-xs shadow-1"
                  )}
                >
                  <span className="font-semibold text-danger">Held</span>{" "}
                  <span className="text-text-2">{sim.lastHeld.reason.toLowerCase()}</span>
                </div>
              ) : null}

              {stopped ? (
                <div className="absolute inset-x-0 top-[2%] flex justify-center">
                  <div className={cn(s.enter, "rounded-sm bg-danger px-3 py-1.5 text-sm font-semibold text-n-0 shadow-2")}>
                    Line stopped: belt drive failed
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Readout */}
        <div className="flex min-w-0 flex-col gap-4 border-l bg-bg p-4 lg:p-5">
          <div className="flex items-baseline justify-between">
            <PanelHeading>This shift so far</PanelHeading>
            <span className="font-data text-xs text-muted">{fmtClock(sim.clock)}</span>
          </div>
          <dl className="-mt-2 grid grid-cols-3 gap-2">
            {(
              [
                ["Passed", sim.passed, "text-text"],
                ["Held", sim.held, sim.held ? "text-danger" : "text-text"],
                ["Missed", sim.missed, sim.missed ? "text-warn" : "text-text"],
              ] as const
            ).map(([k, v, c]) => (
              <div key={k} className="rounded-sm bg-surface px-2.5 py-2">
                <dt className="text-xs text-muted">{k}</dt>
                <dd className={cn("font-data text-lg font-semibold", c)}>{v}</dd>
              </div>
            ))}
          </dl>
          <p className="-mt-2 text-xs text-text-2">
            {detect
              ? "Every part is checked by the camera. Faulty ones go to the review bin."
              : "Detection is off. Faulty parts go through to packing unchecked."}
          </p>

          <div>
            <div className="flex items-center justify-between gap-2">
              <PanelHeading>Machine health</PanelHeading>
              {maintain ? null : <StatusChip tone="neutral">Not watched</StatusChip>}
            </div>
            <ul className="mt-2 space-y-1.5">
              <HealthRow name="Press motor" series={quietSeries(sim.clock, 1)} watched={maintain} state={{ label: "Normal", tone: "success" }} />
              <HealthRow name="Belt drive" series={sim.history} watched={maintain} state={driveState} />
              <HealthRow name="Packing arm" series={quietSeries(sim.clock, 2)} watched={maintain} state={{ label: "Normal", tone: "success" }} />
            </ul>
          </div>

          <div className="hidden min-h-0 flex-1 lg:block">
            <PanelHeading>What happened</PanelHeading>
            <ol className="mt-2 space-y-2" aria-live="off">
              {sim.log.length === 0 ? (
                <li className="text-xs text-muted">Switch a check on to see what changes.</li>
              ) : (
                sim.log.slice(0, 3).map((l) => (
                  <li key={l.id} className={cn(s.enter, "flex gap-2.5 text-xs leading-snug")}>
                    <span className="font-data shrink-0 text-muted">{l.time}</span>
                    <span className={TONE_TEXT[l.tone]}>{l.text}</span>
                  </li>
                ))
              )}
            </ol>
          </div>
        </div>
      </div>
    </SceneShell>
  );
}

function quietSeries(clock: number, seed: number) {
  return Array.from({ length: HISTORY }, (_, i) => 18 + jitter((clock + i) * seed + seed * 31) * 10);
}

function HealthRow({
  name,
  series,
  watched,
  state,
}: {
  name: string;
  series: number[];
  watched: boolean;
  state: { label: string; tone: Tone };
}) {
  const pts = series.map((v, i) => `${((i / (series.length - 1)) * 100).toFixed(1)},${(30 - (v / FAIL) * 28).toFixed(1)}`).join(" ");
  const warnY = 30 - (WARN / FAIL) * 28;
  const color =
    state.tone === "danger" ? "--color-danger" : state.tone === "warn" || state.tone === "brand" ? "--color-warn" : "--color-text-2";
  return (
    <li className="grid grid-cols-[minmax(0,1fr)_64px_88px] items-center gap-2.5">
      <span className="truncate text-sm">{name}</span>
      <svg viewBox="0 0 100 32" preserveAspectRatio="none" className="h-6 w-16" aria-hidden="true">
        <line x1="0" x2="100" y1={warnY} y2={warnY} stroke="rgb(var(--color-text) / 0.25)" strokeDasharray="3 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        {watched ? (
          <polyline points={pts} fill="none" stroke={`rgb(var(${color}))`} strokeWidth="1.6" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
        ) : (
          <line x1="0" x2="100" y1="26" y2="26" stroke="rgb(var(--color-text) / 0.2)" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        )}
      </svg>
      {watched || state.tone === "danger" ? (
        <StatusChip tone={state.tone} className="justify-self-end">{state.label}</StatusChip>
      ) : (
        <span className="justify-self-end text-xs text-muted">No data</span>
      )}
    </li>
  );
}
