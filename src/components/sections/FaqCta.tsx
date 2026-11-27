import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { faqs } from "@/data/faqs";
import { PRIMARY_CTA } from "@/data/navigation";
import { Plus } from "lucide-react";

/**
 * Split in two on 2026-09-22.
 *
 * `FaqCta` rendered both halves and was on twelve route files, which after
 * the dynamic routes meant the same twelve questions and answers appeared
 * on about fifty pages. Three problems in one: it is a wall of duplicate
 * content for a crawler, it breaks the copy deck's "say it once" rule
 * fifty times, and it puts nine hundred words of boilerplate under every
 * short page.
 *
 * `Faq` now renders only where someone is deciding -- home, about, contact
 * -- and everywhere else `CtaBlock` carries the ask on its own. Capability
 * pages already have their own two specific questions, which is the right
 * amount of FAQ for a page about one capability.
 */
export function Faq({ form = true }: { form?: boolean } = {}) {
  return (
    <Section id="faq" ground="band">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5" data-reveal>
          <h2 className="text-3xl text-text">What buyers ask us before a first call.</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            If your question isn&rsquo;t here, ask it on the call. We answer scoping and
            architecture questions before there&rsquo;s a contract.
          </p>
          {/* The form, not a second booking button: CtaBlock below already
              carries the booking ask, and this gives the other way in. */}
          {form && (
            <div className="mt-8 rounded-md bg-surface p-6 shadow-1 md:p-7">
              <h3 className="text-lg text-text">Send a brief</h3>
              <p className="mt-1 text-base text-muted">
                For when writing it down suits you better than a call.
              </p>
              <div className="mt-5">
                <ContactForm compact />
              </div>
            </div>
          )}
        </div>

        {/* Answers come from src/data/faqs.ts, the single source that also
            feeds the FAQPage JSON-LD. */}
        <ul className="lg:col-span-7">
          {faqs.map((faq, i) => (
            <li key={faq.question} className="border-t border-[color:var(--color-border)] last:border-b">
              {/* First one open, so the pattern is visible without a click. */}
              <details className="group" open={i === 0}>
                <summary className="-mx-3 flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-6 rounded-sm px-3 py-4 text-md font-semibold text-text transition-colors duration-[var(--motion-fast)] marker:content-none hover:bg-text/[0.04] [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <Plus
                    aria-hidden="true"
                    className="size-5 shrink-0 text-muted transition-transform duration-[var(--motion-fast)] ease-[var(--ease-out)] group-open:rotate-45 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-measure pb-6 pr-10 text-base text-text-2">{faq.answer}</p>
              </details>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

/**
 * The closing ask. The one centred block on the site, on a flat brand fill:
 * no gradient, no glow (DESIGN.md › Banned). The button inverts to paper on
 * green so it stays the strongest thing in the band.
 */
export function CtaBlock() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="rounded-md bg-brand px-6 py-14 text-center text-on-brand sm:px-9 md:px-12 md:py-20">
          <h2 className="mx-auto max-w-[26ch] text-2xl">
            Bring the problem. Leave with an architecture and a timeline.
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-md">
            Thirty minutes on your problem, with no pitch deck. If we&rsquo;re the wrong fit,
            we&rsquo;ll say so on the call.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={PRIMARY_CTA.href}
              size="lg"
              className="w-full bg-on-brand text-brand hover:bg-on-brand/90 sm:w-auto"
            >
              {PRIMARY_CTA.label}
            </Button>
            <Button
              href="/contact"
              size="lg"
              variant="secondary"
              className="w-full border-on-brand/50 text-on-brand hover:border-on-brand hover:bg-on-brand/10 sm:w-auto"
            >
              Send a brief
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * Both halves, for the three pages that want them. Kept as a named export
 * so those call sites read as intent rather than as two adjacent imports.
 */
export function FaqCta({ form = true }: { form?: boolean } = {}) {
  return (
    <>
      <Faq form={form} />
      <CtaBlock />
    </>
  );
}
