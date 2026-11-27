/**
 * The one place the site makes the anti-demo argument (keyword: "AI pilot
 * to production"). Three causes, each answered by something we hand over.
 */
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";

const CAUSES = [
  {
    cause: "Nobody can tell if it got worse.",
    fix: "An eval suite runs on every change, so a model update that drops quality fails the build.",
  },
  {
    cause: "The bill arrives before the value does.",
    fix: "Cost is tracked per route and per model from the first release, with routing to cheaper models where quality holds.",
  },
  {
    cause: "Only the vendor knows how it works.",
    fix: "The code, the prompts and the runbook live in your repository, and your team runs a deploy and a rollback before we leave.",
  },
];

export function PilotGap() {
  return (
    <Section ground="base">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <h2 className="text-3xl text-text">Why AI pilots stall after the demo</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            Most AI projects work in a demo and stall before production. The model is rarely the
            reason. These three are.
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
