import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/forms/ContactForm";
import { faqs } from "@/data/faqs";
import { PRIMARY_CTA } from "@/data/navigation";
import { Plus } from "lucide-react";
import Link from "next/link";

/**
 * How many questions the home page shows (review round 1, defect 5). The
 * rest are one link away on /contact, which shows them all. The home
 * page's FAQPage JSON-LD uses the same slice, so the schema matches what
 * is on the page.
 */
export const HOME_FAQ_COUNT = 6;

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
export function Faq({ form = true, limit }: { form?: boolean; limit?: number } = {}) {
  const shown = limit ? faqs.slice(0, limit) : faqs;
  return (
    <Section id="faq" ground="band">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5" data-reveal>
          <h2 className="text-3xl text-text">Questions owners ask before a first call</h2>
          <p className="mt-5 max-w-measure text-md text-text-2">
            If yours isn&rsquo;t here, ask it on the call. We answer questions about scope, cost
            and how we&rsquo;d build it before there&rsquo;s any contract.
          </p>
          {/* The form, not a second booking button: CtaBlock below already
              carries the booking ask, and this gives the other way in. */}
          {form && (
            <div className="mt-8 rounded-md bg-surface p-6 shadow-1 md:p-7">
              <h3 className="text-lg text-text">Prefer to write it down?</h3>
              <p className="mt-1 text-base text-muted">
                Describe the problem and we&rsquo;ll reply within one business day.
              </p>
              <div className="mt-5">
                <ContactForm compact />
              </div>
            </div>
          )}
        </div>

        {/* Answers come from src/data/faqs.ts, the single source that also
            feeds the FAQPage JSON-LD. */}
        <div className="lg:col-span-7">
        <ul>
          {shown.map((faq, i) => (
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
        {shown.length < faqs.length && (
          <Link
            href="/contact#faq"
            className="mt-4 inline-flex min-h-[44px] items-center text-base font-semibold text-link underline underline-offset-4 hover:no-underline"
          >
            {`See all ${faqs.length} questions`}
          </Link>
        )}
        </div>
      </div>
    </Section>
  );
}

type Closing = {
  heading: string;
  body: string;
  /** The main button. Defaults to the booking CTA; careers overrides it. */
  primary?: { label: string; href: string };
  /** The low-commitment second button. Defaults to the written brief. */
  secondary?: { label: string; href: string };
};

/**
 * Closing lines by page type. The same sentence used to close about 75
 * pages (audit V7); each page type now gets a line that fits what the
 * reader has just read. Pages pass one of these, or their own.
 */
export const CLOSING = {
  default: {
    heading: "Tell us what slows your team down. We’ll tell you if AI is worth it.",
    body: "Thirty minutes with a senior consultant, without a sales deck. You get a straight answer, and if we’re the wrong fit, we’ll say so on the call.",
  },
  service: {
    heading: "Not sure this is the right fit? Ask us.",
    body: "Bring one example of the work you’d hand over. In 30 minutes we’ll tell you whether this approach suits it, roughly what it would cost and how long it would take.",
  },
  servicesIndex: {
    heading: "Not sure which of these you need?",
    body: "Most owners aren’t, and that’s fine. Describe the problem in your own words and we’ll tell you which service fits it, or whether none does.",
  },
  industry: {
    heading: "Show us where your team’s hours go",
    body: "Walk us through one process your staff repeat every week. We’ll say what AI could take on, what it should never touch in your sector, and what it would cost to find out.",
  },
  industriesIndex: {
    heading: "Your sector not listed? Talk to us anyway.",
    body: "The problems repeat across industries: paperwork, phone calls, searching for answers. Tell us how they show up in your business.",
  },
  caseStudy: {
    heading: "Have a problem like this one?",
    body: "Tell us how it shows up in your business. On the call we’ll say whether the same approach fits, and what we’d change for you.",
  },
  caseStudiesIndex: {
    heading: "Want to know what we’d build for you?",
    body: "Thirty minutes on one problem in your business. You leave with a plain answer on whether AI would help, and a rough cost and timeline if it would.",
  },
  prototype: {
    heading: "Want something like this for your business?",
    body: "This prototype isn’t for sale, but the approach behind it is what we build for clients. Tell us the problem and we’ll say whether it carries over.",
  },
  prototypesIndex: {
    heading: "Seen something close to what you need?",
    body: "None of these is for sale, but each one is a method we can build into your own systems, on your data, owned by you.",
  },
  articles: {
    heading: "Rather talk it through?",
    body: "If an article raised a question about your own business, bring it to a 30-minute call with a senior consultant.",
  },
  careers: {
    heading: "No role that fits? Write to us anyway.",
    body: "We read every message from experienced engineers and consultants, and we keep good ones on file for when a role opens.",
    secondary: { label: "See open roles", href: "/careers#open-roles" },
  },
} satisfies Record<string, Closing>;

/**
 * The closing ask. The one centered block on the site, on a flat brand fill:
 * no gradient, no glow (DESIGN.md › Banned). The button inverts to paper on
 * green so it stays the strongest thing in the band.
 */
export function CtaBlock({
  heading = CLOSING.default.heading,
  body = CLOSING.default.body,
  primary = { label: PRIMARY_CTA.label, href: PRIMARY_CTA.href },
  secondary = { label: "Write to us instead", href: "/contact" },
}: Partial<Closing> = {}) {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="rounded-md bg-brand px-6 py-14 text-center text-on-brand sm:px-9 md:px-12 md:py-20">
          <h2 className="mx-auto max-w-[30ch] text-2xl">{heading}</h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-md">{body}</p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button
              href={primary.href}
              size="lg"
              className="w-full bg-on-brand text-brand hover:bg-on-brand/90 sm:w-auto"
            >
              {primary.label}
            </Button>
            <Button
              href={secondary.href}
              size="lg"
              variant="secondary"
              className="w-full border-on-brand/50 text-on-brand hover:border-on-brand hover:bg-on-brand/10 sm:w-auto"
            >
              {secondary.label}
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
export function FaqCta({
  form = true,
  limit,
  closing,
}: { form?: boolean; limit?: number; closing?: Partial<Closing> } = {}) {
  return (
    <>
      <Faq form={form} limit={limit} />
      <CtaBlock {...closing} />
    </>
  );
}
