/**
 * Runbook hero (2026-11). Server component: the <h1> is the LCP element and
 * must not wait for hydration.
 *
 * Left: what we build, for whom, and the two actions. Right: the handover
 * sheet, the most characteristic object in our work. It lists what a client
 * owns at the end of an engagement, which is the offer itself, so it can be
 * true without a single invented number.
 */
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { clients } from "@/data/clients";
import { PRIMARY_CTA } from "@/data/navigation";

const HANDOVER: { item: string; detail: string }[] = [
  { item: "The code", detail: "In your repository, under your organisation" },
  { item: "An eval suite", detail: "Runs in your CI on every change" },
  { item: "Tracing", detail: "Every model call and tool call, searchable" },
  { item: "A cost view", detail: "Spend per route, per model, per day" },
  { item: "The runbook", detail: "Deploy, roll back, and what to do when it pages" },
];

const PIPELINE = ["Request", "Router", "Model", "Tools", "Review"];

export function Hero() {
  const names = clients.map((c) => c.name);
  const shippedFor =
    names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];

  return (
    <section className="relative pb-16 pt-14 md:pb-24 md:pt-20">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7 lg:pt-6">
            <h1 className="max-w-[16ch] text-hero text-text">
              AI systems your team can run, at a cost you can see.
            </h1>

            <p className="hero-in hero-in-1 mt-7 max-w-[54ch] text-md text-text-2">
              QentrixAI is an AI product studio. We build agentic AI, RAG and voice AI systems for
              startups and mid-market teams, then hand over the code, the evals and the runbook so
              your engineers own what we built.
            </p>

            <div className="hero-in hero-in-2 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={PRIMARY_CTA.href} size="lg">
                {PRIMARY_CTA.label}
              </Button>
              <Button href="/case-studies" size="lg" variant="secondary">
                See case studies
              </Button>
            </div>

            <p className="hero-in hero-in-3 mt-8 text-base text-muted">
              Shipped for <span className="font-semibold text-text">{shippedFor}</span>.
            </p>
          </div>

          <aside
            aria-labelledby="handover-title"
            className="hero-in hero-in-2 rounded-lg bg-surface shadow-2 lg:col-span-5"
          >
            <div className="border-b border-[color:var(--color-border)] px-6 py-5 md:px-7">
              <p id="handover-title" className="text-lg font-semibold text-text">
                What you own at handover
              </p>
              <p className="mt-1 text-sm text-muted">Every engagement, whatever we build.</p>
            </div>

            <ol
              aria-label="How a request moves through a typical system we build"
              className="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-[color:var(--color-border)] px-6 py-4 text-sm text-text-2 md:px-7"
            >
              {PIPELINE.map((step, i) => (
                <li key={step} className="flex items-center gap-2">
                  <span className="rounded-sm bg-surface-2 px-2 py-1">{step}</span>
                  {i < PIPELINE.length - 1 && (
                    <svg aria-hidden="true" viewBox="0 0 12 12" className="size-3 text-muted">
                      <path d="M2 6h8M7 3l3 3-3 3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                  )}
                </li>
              ))}
            </ol>

            <ul className="divide-y divide-[color:var(--color-border)] px-6 md:px-7">
              {HANDOVER.map((h) => (
                <li key={h.item} className="flex gap-4 py-4">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 20 20"
                    className="mt-0.5 size-5 shrink-0 text-link"
                  >
                    <path
                      d="M4 10.5l4 4 8-9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <div>
                    <p className="font-semibold text-text">{h.item}</p>
                    <p className="text-sm text-muted">{h.detail}</p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>
    </section>
  );
}
