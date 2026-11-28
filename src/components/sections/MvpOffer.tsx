/**
 * "A first working version in six weeks", on petrol. The five phases are a real
 * sequence, so they're numbered, and the rule under the timeline fills
 * once as it comes into view. Phases come from company.ts.
 */
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { phases } from "@/data/company";
import { PRIMARY_CTA } from "@/data/navigation";

export function MvpOffer() {
  return (
    <section id="mvp" className="on-petrol">
      <Container className="py-20 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-3xl text-text">A first working version in six weeks</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              We agree one problem with you and build a working version on your real data. It comes
              with its quality checks, an activity log and written operating instructions, so your
              staff can keep running it after we step back.
            </p>
          </div>
          <div className="flex items-end gap-3 lg:col-span-6 lg:justify-end">
            <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
            <Button href="/services/ai-mvp-development" variant="secondary">
              What the six weeks include
            </Button>
          </div>
        </div>

        <div className="relative mt-14">
          <div aria-hidden="true" className="absolute left-0 right-0 top-[15px] hidden h-px bg-[color:var(--color-border-strong)] lg:block" />
          <div aria-hidden="true" data-reveal className="rule-fill absolute left-0 right-0 top-[15px] hidden h-px bg-brand lg:block" />
          <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
            {phases.map((p) => (
              <li key={p.step} className="lg:pt-0">
                <span className="relative z-10 grid size-8 place-items-center rounded-full bg-brand text-sm font-semibold text-on-brand">
                  {Number(p.step)}
                </span>
                <h3 className="mt-5 text-xl text-text">{p.title}</h3>
                <p className="mt-2 text-base text-text-2">{p.body}</p>
                <p className="mt-3 text-sm text-muted">
                  You keep <span className="text-text">{p.artifact}</span>
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
