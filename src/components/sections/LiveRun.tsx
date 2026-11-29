"use client";

/**
 * One plain business example, step by step: a customer asks for a refund,
 * the system checks the order and the policy, drafts a reply, and a refund
 * over the limit goes to a manager. Each step shows its time and cost, the
 * way the activity log a client gets at handover shows it. The example is
 * illustrative (labeled as such on screen) and loops while visible.
 *
 * Motion answers the content: each step lands when its call "finishes",
 * the totals count with it. Under prefers-reduced-motion the finished run
 * is shown still. Off-screen it pauses, so it costs nothing while you read.
 * It opens on the finished run (never "0 of 5 steps") and replays from
 * there. Row text wraps on narrow phones instead of truncating.
 */
import * as React from "react";

type Step = { label: string; detail: string; ms: number; cost: number; kind: "model" | "tool" | "review" };

const RUN: Step[] = [
  { label: "Read the customer's email", detail: "Refund request: item arrived damaged", ms: 180, cost: 0.0002, kind: "model" },
  { label: "Checked order history", detail: "Order found, delivered three days ago", ms: 240, cost: 0.0001, kind: "tool" },
  { label: "Checked the refund policy", detail: "Damaged on arrival: full refund allowed", ms: 90, cost: 0, kind: "tool" },
  { label: "Drafted a reply", detail: "Apology and refund offer, ready to send", ms: 1320, cost: 0.0041, kind: "model" },
  { label: "Refund over $200", detail: "Sent to a manager to approve", ms: 0, cost: 0, kind: "review" },
];

/** Seconds, one decimal: an owner reads "1.8 s" faster than "1,830 ms". */
const fmtMs = (ms: number) => `${(ms / 1000).toFixed(1)} s`;

export function LiveRun({ className = "" }: { className?: string }) {
  const [done, setDone] = React.useState(RUN.length);
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    let visible = true;
    // Start on the finished run, already shown by the server render.
    let step = RUN.length;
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
    timer = setTimeout(tick, 1600);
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
      aria-label="Illustrative example: a customer's refund email is read, the order and refund policy are checked, a reply is drafted, and a refund over $200 goes to a manager to approve"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[color:var(--color-border)] px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${finished ? "bg-success" : "bg-brand live-dot"}`}
          />
          <span className="text-sm font-semibold">Customer email: refund request</span>
        </div>
        <span className="text-xs text-muted">Illustrative example</span>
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
                <span className="block text-sm font-semibold sm:truncate">{s.label}</span>
                <span className={`block text-xs sm:truncate ${isDone ? "text-text-2" : "text-muted"}`}>{s.detail}</span>
              </span>
              <span className="font-data shrink-0 text-right text-xs text-text-2">
                {s.kind === "review" ? (isDone ? "waiting" : "") : isDone ? fmtMs(s.ms) : isNext ? "working" : ""}
              </span>
            </li>
          );
        })}
      </ol>

      <dl className="grid grid-cols-3 border-t border-[color:var(--color-border)] text-center">
        {[
          ["Time taken", fmtMs(totalMs)],
          ["AI cost", `$${totalCost.toFixed(4)}`],
          ["Logged", `${done} of ${RUN.length} steps`],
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
