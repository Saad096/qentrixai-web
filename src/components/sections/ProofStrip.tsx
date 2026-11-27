/**
 * The numbers that hold, stated once. Values come from company.ts so they
 * can't disagree with anywhere else on the site.
 */
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

export function ProofStrip() {
  const [, shipped, geographies] = company.stats;
  const facts = [
    { value: shipped.value, label: "AI systems shipped by our engineers" },
    { value: geographies.value, label: "countries our clients work from" },
    { value: "6 weeks", label: "from kickoff to a first release" },
    { value: "Yours", label: "the code, evals and runbook, at handover" },
  ];

  return (
    <section aria-labelledby="proof-title" className="border-b border-[color:var(--color-border)]">
      <Container className="py-12 md:py-16">
        <h2 id="proof-title" className="max-w-[28ch] text-2xl text-text">
          {shipped.value} AI systems shipped for clients across {geographies.value} countries.
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`pr-6 ${i % 2 === 1 ? "border-l border-[color:var(--color-border)] pl-6" : ""} ${
                i === 2 ? "lg:border-l lg:pl-6" : ""
              }`}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="font-data block font-display text-3xl font-semibold text-text">{f.value}</span>
                <span className="mt-2 block max-w-[24ch] text-sm text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
