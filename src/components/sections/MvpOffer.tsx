/**
 * The fixed-scope offer, and the one place the site says the anti-demo line.
 * Phases come from company.ts (single source), shown here as a sequence
 * because they are one: numbering is earned.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { phases } from "@/data/company";
import { PRIMARY_CTA } from "@/data/navigation";

export function MvpOffer() {
  return (
    <Section id="mvp" ground="band">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5" data-reveal>
          <h2 className="text-3xl text-text">A working MVP in six weeks, built to keep running.</h2>
          <p className="mt-6 max-w-measure text-md text-text-2">
            A demo answers well once. An MVP has to answer well on Tuesday after a model update, with
            someone on your team able to say why. So the eval suite, the tracing and the runbook ship
            with the first version, not after the first incident.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
            <Button href="/services/ai-mvp-development" variant="secondary">
              What the MVP includes
            </Button>
          </div>
        </div>

        <ol className="lg:col-span-7" data-reveal>
          {phases.map((p) => (
            <li
              key={p.step}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-[color:var(--color-border)] py-5 first:border-t-0 first:pt-0 sm:grid-cols-[3rem_9rem_1fr]"
            >
              <span className="font-data text-sm text-muted">{p.step}</span>
              <h3 className="text-lg text-text">{p.title}</h3>
              <div className="col-start-2 mt-1 sm:col-start-3 sm:mt-0">
                <p className="text-text-2">{p.body}</p>
                <p className="mt-2 text-sm text-muted">
                  You keep <span className="text-text">{p.artifact}</span>
                </p>
              </div>
            </li>
          ))}
          <li className="pt-2">
            <Link href="/about#how-we-work" className="text-sm font-semibold text-link underline-offset-4 hover:underline">
              How each phase works in detail
            </Link>
          </li>
        </ol>
      </div>
    </Section>
  );
}
