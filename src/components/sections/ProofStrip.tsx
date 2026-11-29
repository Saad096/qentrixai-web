/**
 * Facts a buyer can check, stated once. No counts we can't source
 * (owner, 2026-11-27): the strip says how we work, not how much we've done.
 */
import { Container } from "@/components/ui/Container";

const FACTS = [
  { value: "6 weeks", label: "from the first meeting to a first working version" },
  { value: "NDA first", label: "signed before you share a single document with us" },
  { value: "Yours", label: "the software, the data and the documentation, when we hand over" },
  { value: "US contract", label: "with Qentrix, Inc., a Delaware company" },
];

export function ProofStrip() {
  return (
    <section aria-label="How we work, in four facts" className="border-b border-[color:var(--color-border)]">
      <Container className="py-12 md:py-14">
        <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className={`pr-4 min-[400px]:pr-6 ${i % 2 === 1 ? "border-l border-[color:var(--color-border)] pl-4 min-[400px]:pl-6" : ""} ${
                i === 2 ? "lg:border-l lg:pl-6" : ""
              }`}
            >
              {/* The short fact is the term and the caption its description,
                  so each is read once (review round 1, defect 14). */}
              {/* One line each: at 360 the 2xl size broke "NDA first" and "US
                  contract" in two (review round 3, defect 8). */}
              <dt className="block whitespace-nowrap font-display text-xl font-semibold text-text min-[400px]:text-2xl">{f.value}</dt>
              <dd className="mt-2 block max-w-[26ch] text-sm text-muted">{f.label}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
