"use client";

/**
 * A working interface, not a drawing: one agent run stepping through its
 * calls with timing and cost, the way our tracing views show it. The run is
 * an illustrative example (labelled as such) and loops while on screen.
 *
 * Motion answers the content: each step lands when its call "finishes",
 * the totals count with it. Under prefers-reduced-motion the finished run
 * is shown still. Off-screen it pauses, so it costs nothing while you read.
 */
import * as React from "react";

type Step = { label: string; detail: string; ms: number; cost: number; kind: "model" | "tool" | "review" };

const RUN: Step[] = [
  { label: "Classify request", detail: "small model, routed", ms: 180, cost: 0.0002, kind: "model" },
  { label: "Search knowledge base", detail: "hybrid retrieval, 6 passages", ms: 240, cost: 0.0001, kind: "tool" },
  { label: "Draft answer", detail: "large model, cited", ms: 1320, cost: 0.0041, kind: "model" },
  { label: "Check against policy", detail: "eval rule set", ms: 90, cost: 0, kind: "tool" },
  { label: "Refund over limit", detail: "sent to a person to approve", ms: 0, cost: 0, kind: "review" },
];

const fmtMs = (ms: number) => (ms >= 1000 ? `${(ms / 1000).toFixed(2)} s` : `${ms} ms`);

export function LiveRun({ className = "" }: { className?: string }) {
  const [done, setDone] = React.useState(RUN.length);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let visible = true;
    let step = 0;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.2 });
    if (ref.current) io.observe(ref.current);

    const tick = () => {
      if (visible) {
        step = step >= RUN.length + 2 ? 0 : step + 1; // hold the finished run for two beats
        setDone(Math.min(step, RUN.length));
      }
      const wait = step === 0 ? 700 : step <= RUN.length ? Math.max(520, Math.min(RUN[step - 1].ms, 1400)) : 1600;
      timer = setTimeout(tick, wait);
    };
    setDone(0);
    timer = setTimeout(tick, 600);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
  }, []);

  const shown = RUN.slice(0, done);
  const totalMs = shown.reduce((a, s) => a + s.ms, 0);
  const totalCost = shown.reduce((a, s) => a + s.cost, 0);
  const finished = done >= RUN.length;

  return (
    <div
      ref={ref}
      className={`rounded-md bg-surface text-text shadow-2 ${className}`}
      role="group"
      aria-label="Example trace of one agent run: classify, search, draft, check, then a person approves"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[color:var(--color-border)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${finished ? "bg-success" : "bg-brand live-dot"}`}
          />
          <span className="text-sm font-semibold">Support agent, run 4,812</span>
        </div>
        <span className="text-xs text-muted">Example trace</span>
      </div>

      <ol className="px-5 py-2" aria-live="off">
        {RUN.map((s, i) => {
          const isDone = i < done;
          const isNext = i === done;
          return (
            <li
              key={s.label}
              className={`flex items-center gap-3 border-b border-[color:var(--color-border)] py-3 last:border-b-0 transition-colors duration-[var(--motion-base)] ${
                isDone ? "text-text" : "text-muted"
              }`}
            >
              <span
                aria-hidden="true"
                className={`grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold ${
                  s.kind === "review"
                    ? "bg-warn/15 text-warn"
                    : isDone
                      ? "bg-brand/15 text-link"
                      : "bg-surface-2 text-muted"
                }`}
              >
                {s.kind === "review" ? "!" : isDone ? "✓" : i + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold">{s.label}</span>
                <span className={`block truncate text-xs ${isDone ? "text-text-2" : "text-muted"}`}>{s.detail}</span>
              </span>
              <span className="font-data shrink-0 text-right text-xs text-text-2">
                {s.kind === "review" ? (isDone ? "waiting" : "") : isDone ? fmtMs(s.ms) : isNext ? "running" : ""}
              </span>
            </li>
          );
        })}
      </ol>

      <dl className="grid grid-cols-3 border-t border-[color:var(--color-border)] text-center">
        {[
          ["Latency", fmtMs(totalMs)],
          ["Cost", `$${totalCost.toFixed(4)}`],
          ["Traced", `${done}/${RUN.length} steps`],
        ].map(([k, v]) => (
          <div key={k} className="border-r border-[color:var(--color-border)] px-2 py-3 last:border-r-0">
            <dt className="text-xs text-muted">{k}</dt>
            <dd className="font-data mt-0.5 text-sm font-semibold">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
