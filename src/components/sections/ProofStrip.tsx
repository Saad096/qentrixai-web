/**
 * Facts, not cards. Each value comes from company.ts so the number on this
 * strip and the number anywhere else on the site can never disagree.
 */
import { Container } from "@/components/ui/Container";
import { company } from "@/data/company";

export function ProofStrip() {
  const [, shipped, geographies] = company.stats;
  const facts = [
    { value: shipped.value, label: "production systems shipped by our engineers" },
    { value: geographies.value, label: "countries our clients work from" },
    { value: "6 weeks", label: "from kickoff to a working MVP" },
    { value: "US entity", label: "Qentrix, Inc. in Delaware, engineering in Lahore" },
  ];

  return (
    <section aria-label="QentrixAI in numbers" className="border-y border-[color:var(--color-border)]">
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={[
                "py-7 pr-6 lg:py-9",
                i % 2 === 1 ? "pl-6 border-l border-[color:var(--color-border)]" : "",
                i >= 2 ? "border-t border-[color:var(--color-border)] lg:border-t-0" : "",
                i === 2 ? "lg:pl-6 lg:border-l" : "",
              ].join(" ")}
            >
              <dt className="sr-only">{f.label}</dt>
              <dd>
                <span className="font-data block font-display text-2xl font-semibold text-text">
                  {f.value}
                </span>
                <span className="mt-1.5 block text-sm text-muted">{f.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
