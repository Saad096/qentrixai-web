/**
 * The one place the site makes the "pilots that stall" argument (keyword:
 * "AI pilot to production"). Three causes, each answered by something we
 * hand over. The figure is from docs/research-2026-11.md §B1, quoted with
 * its source and year.
 */
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";

const CAUSES = [
  {
    cause: "Nobody can tell whether it got worse.",
    fix: "We build automatic quality checks from real examples of your work. Every change must pass them before it goes live, so a supplier's update can't quietly lower the quality.",
  },
  {
    cause: "The bill arrives before the value does.",
    fix: "You see the running cost of each task from the first version. Simple tasks go to cheaper AI models wherever the quality checks still pass.",
  },
  {
    cause: "Only the supplier knows how it works.",
    fix: "The software, its instructions to the AI and the written operating guide are yours. Your staff release an update and undo one themselves before we step back.",
  },
];

export function PilotGap() {
  return (
    <Section ground="base">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-3xl text-text">Why AI pilots stall after the demo</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            42% of companies abandoned most of their AI projects before they went live (S&amp;P
            Global, 2025). The technology is rarely the reason. These three usually are.
          </p>
          <Photo
            slug="architecture-session"
            aspect="aspect-[4/3]"
            small
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="mt-9 rounded-lg"
          />
        </div>
        <ol className="lg:col-span-7 lg:pt-2">
          {CAUSES.map((c, i) => (
            <li key={c.cause} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-[color:var(--color-border)] py-8 first:border-t-0 first:pt-0">
              <span className="font-data text-xl text-link">{i + 1}</span>
              <div>
                <h3 className="text-2xl text-text">{c.cause}</h3>
                <p className="mt-3 max-w-measure text-md text-text-2">{c.fix}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
