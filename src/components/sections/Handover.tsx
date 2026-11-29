/**
 * "What you keep when we hand over". The handover list is the offer itself,
 * so it can be stated without a single invented number. Written for the
 * owner's real fear: being locked in to one supplier.
 *
 * Review round 1 (defect 5): tightened for phones. The photo shows from lg
 * up only, and the items are a two-column list on tablets, so the section
 * is about a third shorter at 360 without losing any item.
 */
import { Section } from "@/components/ui/Section";

const ITEMS: { item: string; short: string; detail: string }[] = [
  { item: "The software", short: "All the code, in your own accounts.", detail: "All of the code, kept in your company's own accounts, with the instructions it gives the AI." },
  { item: "Automatic quality checks", short: "A worse answer is stopped before it goes live.", detail: "Tests built from real examples of your work. A change that makes the answers worse is stopped before it goes live." },
  { item: "A record of every answer", short: "Any wrong answer can be traced.", detail: "What the system did and why, searchable, so any wrong answer can be traced and explained." },
  { item: "A running-cost view", short: "Spend per task, per day and per supplier.", detail: "Spend per task, per day and per AI supplier, so the monthly bill holds no surprises." },
  { item: "Written operating instructions", short: "How to update it, and how to undo an update.", detail: "How to release an update, how to undo one and what to do when something fails. Your staff do both before we step back." },
];

export function Handover() {
  return (
    <Section ground="base">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="text-3xl text-text">What you keep when we hand over</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            Whatever we build, the same five things are yours at the end. Your own staff or another
            supplier can run it without us.
          </p>
        </div>
        <ul className="lg:col-span-7">
          {ITEMS.map((h) => (
            <li key={h.item} className="flex gap-3 border-t border-[color:var(--color-border)] py-3.5 first:border-t-0 first:pt-0 md:gap-5 md:py-7">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 size-5 shrink-0 text-link md:size-6">
                <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {/* On a phone, one short line per item (review round 3,
                  defect 6); the full sentence from md up. */}
              <div>
                <h3 className="text-lg text-text md:text-2xl">{h.item}</h3>
                <p className="mt-0.5 max-w-measure text-base text-text-2 md:hidden">{h.short}</p>
                <p className="mt-2 hidden max-w-measure text-md text-text-2 md:block">{h.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
