/**
 * "A first working version in six weeks", on petrol: the offer itself.
 *
 * Review round 1 (defect 5): this band used to carry the full five-stage
 * timeline, which also appeared on every service page and on About. The
 * stages are now named once in a single line, and the full explanation
 * lives on /about#how-we-work and the six-week pilot page. Phase names
 * still come from company.ts.
 */
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { phases } from "@/data/company";
import { PRIMARY_CTA } from "@/data/navigation";

export function MvpOffer() {
  return (
    <section id="mvp" className="on-petrol">
      <Container className="py-16 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="text-3xl text-text">A first working version in six weeks</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              We agree one problem with you and build a working version on your real data. It comes
              with its quality checks, an activity log and written operating instructions, so your
              staff can keep running it after we step back.
            </p>
            <p className="mt-5 max-w-measure text-base text-text-2">
              <span className="font-semibold text-text">
                {phases.length} stages: {phases.map((p) => p.title.toLowerCase()).join(", ")}.
              </span>{" "}
              Each one ends with something your company keeps.{" "}
              <Link
                href="/about#how-we-work"
                className="font-semibold text-link underline underline-offset-4 hover:no-underline"
              >
                How a project runs
              </Link>
            </p>
          </div>
          <div className="flex flex-col items-start gap-3 sm:flex-row lg:col-span-5 lg:items-end lg:justify-end">
            <Button href={PRIMARY_CTA.href}>{PRIMARY_CTA.label}</Button>
            <Button href="/services/ai-mvp-development" variant="secondary">
              What the six weeks include
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
