/**
 * The five delivery phases, as an index: one row per phase, hairline
 * between rows. Not cards, because a phase is not something you open
 * (DESIGN.md › Components). Numbered, because it is a real sequence.
 *
 * The id `how-we-work` is linked from the homepage and the About menu
 * (/about#how-we-work). Keep it.
 *
 * `data-pin-sequence` / `data-pin-step` / `pin-step` drive the desktop
 * scroll highlight in ScrollReveal.tsx: the active row gets a brand rule
 * down its leading edge. Copy stays fully legible at every position.
 */
import { cn } from "@/lib/utils";
import { Section } from "@/components/ui/Section";
import { phases } from "@/data/company";

export function HowWeWork() {
  return (
    <Section
      id="how-we-work"
      eyebrow="How we work"
      heading={`${phases.length} phases, and what you own after each one.`}
      lede="Each phase ends with an artifact your team keeps. It's named under the phase, so you know what to expect before we start."
      ground="base"
    >
      <div data-pin-sequence>
        <ol className="mt-12 border-b border-[color:var(--color-border)]">
          {phases.map((p) => (
            <li
              key={p.step}
              data-pin-step
              /* The global .is-step-active rule lifts and shadows a card.
                 These are rows, so only its brand rule (::before) is kept. */
              className={cn(
                "pin-step grid gap-x-10 gap-y-3 border-t border-[color:var(--color-border)] py-8 pl-5 lg:grid-cols-12",
                "[&.is-step-active]:!transform-none [&.is-step-active]:!shadow-none"
              )}
            >
              <div className="flex items-baseline gap-3 lg:col-span-3">
                <span className="font-data text-md text-muted">{p.step}</span>
                <h3 className="text-xl text-text">{p.title}</h3>
              </div>

              <div className="space-y-3 lg:col-span-6">
                <p className="text-md text-text">{p.body}</p>
                <p className="text-base text-text-2">{p.detail}</p>
              </div>

              <p className="text-base text-text lg:col-span-3">
                <span className="font-semibold">You own</span> <span className="text-text-2">{p.artifact}</span>
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
