"use client";

/**
 * Inference economics -- the interactive dial.
 *
 * The reference artifact for this made a point worth keeping: its animation
 * served usability rather than decoration, coupling a control to instant
 * feedback. So this is not scroll-scrubbed. Scroll-scrubbing would mean the
 * reader cannot go back to a step they did not follow, and the interesting
 * part here is the comparison between steps.
 *
 * It plays itself through once when it first comes into view, so a passive
 * reader sees the curve, then stops and hands over. After that every step is
 * a button.
 *
 * The honest part: batching buys cost and *charges* tail latency for it. A
 * chart where every number improves at once would be a sales chart, not an
 * engineering one, so p99 is shown moving the wrong way at step two.
 */
import * as React from "react";
import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/utils";

type Step = { technique: string; detail: string; cost: number; p99: number };

const STEPS: Step[] = [
  {
    technique: "Starting point",
    detail: "One large AI model answers every request, one at a time, at the supplier's list price.",
    cost: 100,
    p99: 100,
  },
  {
    technique: "Handle requests together",
    detail:
      "The server works on many requests at once instead of queuing them one by one, so the hardware you pay for is never idle. The slowest answers get a little slower at this step, which is why that figure rises before it falls.",
    cost: 62,
    p99: 118,
  },
  {
    technique: "Reuse repeated work",
    detail:
      "Text that appears in every request, such as the standing instructions and the same policy extracts, is processed once and reused.",
    cost: 48,
    p99: 86,
  },
  {
    technique: "Use a compressed model",
    detail:
      "The model is stored in a compressed form that needs less hardware. It goes live only if the automatic quality checks still pass.",
    cost: 31,
    p99: 64,
  },
  {
    technique: "Send easy questions to a small model",
    detail:
      "A small, cheap model answers first and passes the question to a large one only when it isn't confident. Most requests never need the large one.",
    cost: 18,
    p99: 52,
  },
];

/**
 * A bare "18%" does not say whether 18 is good. Indices here are relative to
 * a baseline of 100, so the number that carries the meaning is the change:
 * -82% on cost, and +18% on p99 at step two, where batching genuinely makes
 * the tail worse before the later steps pull it back. The sign is the whole
 * point -- it is what stops this being a sales chart.
 */
function delta(index: number) {
  const d = index - 100;
  return `${d > 0 ? "+" : d < 0 ? "\u2212" : "\u00b1"}${Math.abs(d)}%`;
}

/** Count between two values so the dial reads as movement, not a jump. */
function useEased(target: number, ms = 520) {
  const [value, setValue] = React.useState(target);
  const from = React.useRef(target);
  React.useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = target;
      setValue(target);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(a + (target - a) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
      else from.current = target;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return value;
}

export function InferenceEconomics() {
  const [active, setActive] = React.useState(0);
  const [hasPlayed, setHasPlayed] = React.useState(false);
  const rootRef = React.useRef<HTMLDivElement>(null);

  const step = STEPS[active];
  const cost = useEased(step.cost);
  const p99 = useEased(step.p99);

  // Play through once on first view, then hand over to the reader.
  React.useEffect(() => {
    const el = rootRef.current;
    if (!el || hasPlayed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setHasPlayed(true);
        let i = 0;
        const id = window.setInterval(() => {
          i += 1;
          setActive(i);
          if (i >= STEPS.length - 1) window.clearInterval(id);
        }, 900);
      },
      { threshold: 0.45 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [hasPlayed]);

  const circumference = 2 * Math.PI * 52;

  return (
    <Section
      id="inference"
      heading="Four ways we lower the monthly AI bill"
      lede="Every question your staff or customers put to an AI system is billed by the supplier. At high volume, running the AI on servers you rent can cost less. These four changes are what make that pay, in the order we usually make them."
      ground="base"
    >
      <div ref={rootRef} className="mt-8 grid items-center gap-6 md:mt-12 md:gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          {/* On a phone the dial is a screen tall and repeats the list
              beside it, so the summary figure stands in for it (review
              round 2, defect 9). */}
          <p className="text-md text-text-2 md:hidden">
            After all four steps, the running cost is{" "}
            <span className="font-data font-semibold text-text">{100 - STEPS[STEPS.length - 1].cost}%</span>{" "}
            lower than at the start, and the slowest answers take{" "}
            <span className="font-data font-semibold text-text">{100 - STEPS[STEPS.length - 1].p99}%</span>{" "}
            less time.
          </p>
          <div className="relative mx-auto hidden aspect-square w-full max-w-[320px] place-items-center md:grid">
            <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="52" fill="none" strokeWidth="9"
                className="stroke-[color:var(--color-border)]" />
              <circle
                cx="60" cy="60" r="52" fill="none" strokeWidth="9" strokeLinecap="round"
                className="stroke-[color:rgb(var(--color-link))] transition-[stroke-dashoffset] duration-500 ease-out"
                /* The arc draws the saving, not the remaining spend. It used
                   to fill to `cost`, so at the last step a nearly empty ring
                   sat next to a headline reading -82%, which is the same fact
                   drawn backwards. */
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (cost / 100)}
              />
            </svg>
            <div className="absolute grid place-items-center text-center">
              <span className="font-data text-3xl text-text">{delta(cost)}</span>
              <span className="mt-1 text-sm text-muted">running cost vs. start</span>
              <span className="mt-1 text-sm text-muted">
                <span className="font-data text-text-2">{cost}</span> where start = 100
              </span>
              <span className="mt-4 text-sm text-muted">
                slowest answers <span className="font-data text-text">{delta(p99)}</span>
              </span>
            </div>
          </div>
          <p className="mt-3 max-w-[40ch] text-sm text-muted md:mx-auto md:mt-6">
            Illustrative figures, with the starting point set to 100. They show the shape of
            the change. They are not a measured client result.
          </p>
        </div>

        <ol className="lg:col-span-7">
          {STEPS.map((s, i) => (
            <li key={s.technique} className="border-t border-[color:var(--color-border)] last:border-b">
              <button
                type="button"
                onClick={() => {
                  setHasPlayed(true);
                  setActive(i);
                }}
                aria-current={i === active ? "step" : undefined}
                className={cn(
                  "-mx-3 flex min-h-[60px] w-[calc(100%+1.5rem)] items-baseline gap-4 rounded-sm px-3 py-4 text-left transition-colors duration-[var(--motion-fast)]",
                  i === active ? "text-text" : "text-text-2 hover:bg-text/[0.04] hover:text-text"
                )}
              >
                <span className="font-data text-sm text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">
                  <span className="block text-md font-semibold">{s.technique}</span>
                  {i === active && <span className="mt-2 block text-base text-text-2">{s.detail}</span>}
                </span>
                <span className="shrink-0 text-right text-sm">
                  <span className="block font-data font-semibold text-link">{delta(s.cost)}</span>
                  <span className="mt-1 block text-muted">
                    slowest <span className="font-data">{delta(s.p99)}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
