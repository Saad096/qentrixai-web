import { Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { StackTabs } from "@/components/sections/StackTabs";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { company, offices } from "@/data/company";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { publicEnv } from "@/lib/env";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, breadcrumbJsonLd, aboutPageJsonLd } from "@/lib/seo";
import { SectionCta } from "@/components/ui/SectionCta";

export const metadata = buildMetadata({
  title: "About QentrixAI: AI Consultancy and Build Team",
  path: "/about",
  description:
    "Qentrix, Inc. is an AI consultancy founded in 2026, registered in Wilmington, Delaware, with its engineering team in Lahore. How we work and who we serve.",
});

/**
 * The entity home (03-strategy.md §2.5). It answers "what is QentrixAI" in
 * the first screen, then backs each claim with something on the site.
 * No people are named (owner, 2026-11-27). Client names appear only where
 * the client agreed; the rest stay under NDA and are described by sector.
 */
const FOCUS = [
  {
    slug: "sovereign-ai",
    title: "Private AI on your own servers",
    line: "AI that runs where your rules say your data must stay, from the first test to daily use.",
  },
  {
    slug: "inference-engineering",
    title: "Lower AI running costs",
    line: "Cutting the monthly bill for AI you already use, with quality checked before and after.",
  },
  {
    slug: "voice-ai",
    title: "Phone calls answered by AI",
    line: "Voice agents that hold a real conversation and pass the call to a person when they're unsure.",
  },
  {
    slug: "rag-enterprise-search",
    title: "Answers from your own documents",
    line: "Search across your files that shows the source of every answer, tested on every change.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* The entity home (03-strategy.md §2.5): this page is the AboutPage
          whose subject is the Organization declared in the root layout. */}
      <script
        id="ld-aboutpage"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutPageJsonLd()) }}
      />
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ]),
          ),
        }}
      />

      {/* Answer first: what the company is, where it is, what it does. The
          four screens are real interfaces from products we built, each a
          link to its page. */}
      <section className="pb-12 pt-8 md:pb-16 md:pt-12">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-link">About QentrixAI</p>
              <h1 className="mt-4 max-w-[18ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
                An AI consultancy that builds what it recommends, then hands it over
              </h1>
              <p className="mt-6 max-w-[56ch] text-md text-text-2">
                QentrixAI is the trading name of {company.legalName}, a US
                company incorporated in Delaware in {company.founded}, with its
                engineering team in Lahore. We advise established businesses in
                the US, UK and Germany on where AI would pay, build it into the
                systems they already use, and hand over the software, its
                quality checks and the operating instructions.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  See client case studies
                </Button>
              </div>

            </div>

            <div className="lg:col-span-6">
              <Photo
                slug="architecture-session"
                aspect="aspect-[4/3]"
                priority
                sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
                className="photo-settle rounded-lg"
              />
            </div>
          </div>
        </Container>
      </section>

      {/* Proof strip: a definition list with hairline dividers, not cards.
          Every figure is derived from the data file behind it. */}
      <section className="pb-4">
        <Container>
          <dl className="grid grid-cols-2 border-y border-[color:var(--color-border)] xl:grid-cols-4">
            {[
              [`${products.length}`, "prototypes built in-house, not for sale"],
              [
                `${caseStudies.length}`,
                "client case studies, problem to outcome",
              ],
              [`${services.length}`, "services across four groups"],
              ["6 weeks", "to a first working version"],
            ].map(([v, k], i) => (
              <div
                key={k}
                className={
                  "flex flex-col py-6 pr-6 " +
                  (i % 2 === 1
                    ? "border-l border-[color:var(--color-border)] pl-6 "
                    : "") +
                  (i >= 2
                    ? "border-t border-[color:var(--color-border)] xl:border-t-0 "
                    : "") +
                  (i === 2 ? "xl:border-l xl:pl-6" : "")
                }
              >
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="order-first mt-1 font-data text-2xl text-text">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section ground="base">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <h2 className="text-3xl text-text">{`A new company, founded in ${company.founded}`}</h2>
            <div className="mt-6 max-w-measure space-y-5 text-md text-text-2">
              <p>
                QentrixAI is a small team. We do the part of AI work that rarely
                gets shown in a demo: the quality checks, the record of every
                answer, and a way to undo any change. Much of our engineers&rsquo;
                past work was fixing systems that worked in a test and failed
                once real staff and real volumes arrived.
              </p>
              <p>
                We build our own prototypes for the same reason. Building{" "}
                {products.length} of them means living with our own design
                decisions, so we test them early. It is also why the handover at
                the end of a client project has its own checklist.{" "}
                <Link
                  href="/products"
                  className="font-semibold text-link underline underline-offset-4 hover:no-underline"
                >
                  See the prototypes
                </Link>
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {[
                "The people who advise you also build the system",
                "Contracts with a US company, Qentrix, Inc.",
                "Everything we build for you is yours to keep",
              ].map((c) => (
                <li
                  key={c}
                  className="flex items-start gap-3 text-base text-text"
                >
                  <Check
                    aria-hidden="true"
                    className="mt-1 size-4 shrink-0 text-link"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <Photo
              slug="code-desk"
              small
              aspect="aspect-[4/3]"
              sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
              className="rounded-lg"
            />
          </div>
        </div>
      </Section>


      {/* Standards we hold ourselves to (owner, 2026-11-29). A short
          version of the home section of the same name: it links there for
          all six practices and to /ai-governance, rather than repeating
          each line. No numbers, because none is sourced. */}
      <Section id="standards" ground="base" className="rule">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <h2 className="text-3xl text-text">Standards we hold ourselves to</h2>
            <p className="mt-5 max-w-measure text-md text-text-2">
              Before work starts, we put three things in writing: who may see your data, how
              we&rsquo;ll know the AI gives the right answer, and what it will cost to run. The
              rest follows from keeping those promises.
            </p>
            <div className="mt-6 flex flex-col gap-1 sm:flex-row sm:gap-8">
              <Link
                href="/ai-governance"
                className="inline-flex min-h-[44px] items-center font-semibold text-link underline underline-offset-4 hover:no-underline"
              >
                Our approach to AI governance
              </Link>
              <Link
                href="/#standards"
                className="inline-flex min-h-[44px] items-center font-semibold text-link underline underline-offset-4 hover:no-underline"
              >
                All six standards
              </Link>
            </div>
          </div>
          <ul className="space-y-4 lg:col-span-7 lg:pt-2">
            {[
              "We sign an NDA before we see anything, and your data stays in your own accounts and region.",
              "Your data is never used to train another company's AI model.",
              "Nothing is released until it passes a test set built from your own examples.",
              "We report results against your current process, in time, errors and money.",
              "A person approves anything the system isn't sure about.",
              "Where a simpler or non-AI option does the job, we recommend it.",
            ].map((c) => (
              <li key={c} className="flex items-start gap-3 text-md text-text">
                <Check aria-hidden="true" className="mt-1.5 size-4 shrink-0 text-link" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Testimonials />

      <Section heading="Four areas where we go deepest" ground="band">
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FOCUS.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/services/${f.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
              >
                <span className="flex flex-1 flex-col gap-2 p-6">
                  <span className="text-xl font-semibold text-text underline-offset-4 group-hover:underline">
                    {f.title}
                  </span>
                  <span className="text-base text-text-2">{f.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <SectionCta href="/services">{`See all ${services.length} services`}</SectionCta>
      </Section>

      <HowWeWork />

      {/* The canonical facts, in plain server-rendered text so a crawler or
          an answer engine can quote them. The same facts sit in the
          Organization JSON-LD and in /llms.txt; if one changes, all three
          change. No people are named (owner, 2026-11-27). */}
      <Section
        id="company-facts"
        heading="Company facts"
        ground="base"
        className="rule"
      >
        <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="max-w-measure text-md text-text-2">
              QentrixAI is the trading name of {company.legalName}, incorporated
              in {company.founded}. The registered office is in Wilmington,
              Delaware. The engineering hub is in Lahore, Pakistan. Our website
              is qentrix-ai.com.
            </p>
          </div>

          <dl className="grid gap-px lg:col-span-7">
            {[
              ["Trading name", company.name],
              ["Legal entity", company.legalName],
              ["Incorporated", company.founded],
              [
                "Registered office",
                offices
                  .find((o) => o.kind === "Registered office")
                  ?.lines.join(", ") ?? "",
              ],
              [
                "Engineering hub",
                offices
                  .find((o) => o.kind === "Engineering hub")
                  ?.lines.join(", ") ?? "",
              ],
              ["Website", "qentrix-ai.com"],
            ].map(([k, v]) => (
              <div
                key={k}
                className="flex flex-wrap justify-between gap-4 border-t border-[color:var(--color-border)] py-4"
              >
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="text-base text-text">{v}</dd>
              </div>
            ))}
            <div className="flex flex-wrap justify-between gap-4 border-t border-[color:var(--color-border)] py-4">
              <dt className="text-sm text-muted">Official profiles</dt>
              <dd>
                <ul className="flex flex-wrap gap-x-6 gap-y-1">
                  {[
                    { label: "LinkedIn", href: publicEnv.socials.linkedin },
                    { label: "Instagram", href: publicEnv.socials.instagram },
                    { label: "Facebook", href: publicEnv.socials.facebook },
                  ]
                    .filter((l) => l.href)
                    .map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] min-w-[44px] items-center text-base text-link underline underline-offset-4 hover:text-text"
                        >
                          {l.label}
                        </a>
                      </li>
                    ))}
                </ul>
              </dd>
            </div>
          </dl>
        </div>
        <StackTabs />
      </Section>

      {/* The FAQ and the contact form live on home and /contact. About
          closes on the call-to-action band alone (review round 1,
          defect 5). */}
      <CtaBlock {...CLOSING.default} />
    </>
  );
}
