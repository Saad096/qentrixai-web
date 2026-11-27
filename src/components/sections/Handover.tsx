/**
 * "What you own when we hand over". The handover list is the offer itself,
 * so it can be stated without a single invented number.
 */
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";

const ITEMS: { item: string; detail: string }[] = [
  { item: "The code", detail: "In your repository, under your organisation, with the prompts and configs." },
  { item: "An eval suite", detail: "Runs in your CI on every change, so a model swap that drops quality fails the build." },
  { item: "Tracing", detail: "Every model call and tool call, searchable, so a bad answer can be explained." },
  { item: "A cost view", detail: "Spend per route, per model and per day, so the bill has no surprises." },
  { item: "The runbook", detail: "How to deploy, roll back and respond when it pages. Your team runs both before we leave." },
];

export function Handover() {
  return (
    <Section ground="base">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <h2 className="text-3xl text-text">What you own when we hand over</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            Whatever we build, the same five things are yours at the end. Nothing stays locked in our
            accounts.
          </p>
          <Photo slug="code-desk" small aspect="aspect-[4/3]" sizes="(min-width: 1024px) 38vw, 100vw" className="mt-9 rounded-lg" />
        </div>
        <ul className="lg:col-span-7">
          {ITEMS.map((h) => (
            <li key={h.item} className="flex gap-5 border-t border-[color:var(--color-border)] py-7 first:border-t-0 first:pt-0">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="mt-1 size-6 shrink-0 text-link">
                <path d="M5 12.5l4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <div>
                <h3 className="text-2xl text-text">{h.item}</h3>
                <p className="mt-2 max-w-measure text-md text-text-2">{h.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
