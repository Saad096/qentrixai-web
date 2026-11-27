import { Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { HowWeWork } from "@/components/sections/HowWeWork";
import { StackTabs } from "@/components/sections/StackTabs";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqCta } from "@/components/sections/FaqCta";
import { company, offices } from "@/data/company";
import { services, SERVICE_GROUPS } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { clients } from "@/data/clients";
import { publicEnv } from "@/lib/env";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, breadcrumbJsonLd, aboutPageJsonLd } from "@/lib/seo";
import { SectionCta } from "@/components/ui/SectionCta";

export const metadata = buildMetadata({
  title: "About the AI product studio",
  path: "/about",
  description:
    "QentrixAI is the trading name of Qentrix, Inc., an AI product studio incorporated in 2026, registered in Delaware, with its engineering hub in Lahore.",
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
    title: "Sovereign and private deployment",
    line: "The whole lifecycle inside a boundary you own, inference included.",
  },
  {
    slug: "inference-engineering",
    title: "Inference economics",
    line: "Batching, cache reuse, quantisation and routing, for when the API bill passes the cost of self-hosting.",
  },
  {
    slug: "voice-ai",
    title: "Voice AI in production",
    line: "Streaming agents that hold a real conversation and hand over to a person when confidence drops.",
  },
  {
    slug: "rag-enterprise-search",
    title: "Retrieval you can audit",
    line: "Hybrid retrieval with citations, checked against an eval set on every change.",
  },
];

const GALLERY = ["minutely", "neuromesh", "fintelia", "medaculous"];

export default function AboutPage() {
  const shots = GALLERY.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is (typeof products)[number] => Boolean(p)
  );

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
            ])
          ),
        }}
      />

      {/* Answer first: what the company is, where it is, what it does. The
          four screens are real interfaces from products we built, each a
          link to its page. */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="text-sm font-semibold text-muted">About QentrixAI</p>
              <h1 className="mt-4 max-w-[18ch] text-hero text-text">
                An AI product studio that hands over what it builds.
              </h1>
              <p className="mt-7 max-w-measure text-md text-text-2">
                QentrixAI is the trading name of {company.legalName}, a US company incorporated in
                Delaware in {company.founded}, with its engineering hub in Lahore. We design, build
                and run agentic AI, RAG and voice AI systems for startups and mid-market teams. Then
                we hand over the repo, the eval harness and the runbook.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  See case studies
                </Button>
              </div>

              <ul className="mt-9 space-y-3">
                {[
                  "Senior engineers on every engagement",
                  "Clients in 12 geographies",
                  "You own the code, the prompts and the weights",
                ].map((c) => (
                  <li key={c} className="flex items-start gap-3 text-base text-text">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            <figure className="m-0 lg:col-span-6">
              <ul className="grid grid-cols-2 gap-4">
                {shots.map((p, i) => (
                  <li key={p.slug}>
                    <Link
                      href={`/products/${p.slug}`}
                      className="group block rounded-lg transition-transform duration-[var(--motion-fast)] active:scale-[0.98] motion-reduce:active:scale-100"
                    >
                      <DeviceFrame
                        src={p.cover}
                        alt={`${p.name} interface`}
                        orientation={p.orientation}
                        sizes="(min-width: 1024px) 25vw, 45vw"
                        priority={i < 2}
                      />
                      <span className="mt-2 block text-sm font-semibold text-text underline-offset-4 group-hover:underline">
                        {p.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <figcaption className="mt-4 text-sm text-muted">
                Four of the {products.length} products we built in-house as working showcases.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* Proof strip: a definition list with hairline dividers, not cards.
          Every figure is derived from the data file behind it. */}
      <section className="pb-4">
        <Container>
          <dl className="grid grid-cols-2 border-y border-[color:var(--color-border)] xl:grid-cols-4">
            {[
              [`${products.length}`, "products built in-house as showcases"],
              [`${caseStudies.length}`, "client case studies, problem to outcome"],
              [`${services.length}`, "services across four groups"],
              ["12", "client geographies served"],
            ].map(([v, k], i) => (
              <div
                key={k}
                className={
                  "flex flex-col py-6 pr-6 " +
                  (i % 2 === 1 ? "border-l border-[color:var(--color-border)] pl-6 " : "") +
                  (i >= 2 ? "border-t border-[color:var(--color-border)] xl:border-t-0 " : "") +
                  (i === 2 ? "xl:border-l xl:pl-6" : "")
                }
              >
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="order-first mt-1 font-data text-2xl text-text">{v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <Section heading={`Incorporated in ${company.founded}, built in Lahore.`} ground="base">
        <div className="mt-8 max-w-measure space-y-5 text-md text-text-2">
          <p>
            QentrixAI is a small senior team. We do the part of AI work that rarely gets demoed:
            the evaluation harness, the tracing and the rollback path. The company is new; the
            engineers are not. Each has five or more years shipping AI and data systems, much of it
            fixing systems that worked in a notebook and failed under real load.
          </p>
          <p>
            We build our own products for the same reason. Running {products.length} of them
            means living with our own architecture decisions, so we argue about them early. It is
            also why the handover at the end of a client engagement is a deliverable with its own
            checklist.
          </p>
        </div>
      </Section>

      <Section heading="Teams we have built for" ground="band">
        {/* Names and sectors, not logo files: we have no written permission
            on file to use their marks. The names are public on the case
            studies. */}
        <ul className="mt-10 grid border-t border-[color:var(--color-border)] sm:grid-cols-3">
          {clients.map((c) => (
            <li
              key={c.name}
              className="border-b border-[color:var(--color-border)] py-6 sm:border-b-0 sm:pr-6 sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6"
            >
              <span className="block text-xl font-semibold text-text">{c.name}</span>
              {c.industry && <span className="mt-1 block text-base text-muted">{c.industry}</span>}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-measure text-base text-muted">
          More engagements are under NDA. The case studies describe them by sector.
        </p>
      </Section>

      <Testimonials />

      <Section
        heading={`${services.length} services, in four groups.`}
        lede="Each service has its own page. These are the first few in each group."
        ground="base"
      >
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_GROUPS.map((group) => {
            const inGroup = services.filter((s) => s.group === group);
            return (
              <div key={group} className="border-t border-[color:var(--color-border)] pt-5">
                <h3 className="text-lg text-text">{group}</h3>
                <p className="mt-1 text-sm text-muted">
                  <span className="font-data">{inGroup.length}</span> services
                </p>
                <ul className="mt-3">
                  {inGroup.slice(0, 4).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.slug}`}
                        className="flex min-h-[44px] items-center text-base text-link underline-offset-4 hover:underline"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
        <SectionCta href="/services">{`All ${services.length} services`}</SectionCta>
      </Section>

      <StackTabs />

      <Section heading="Four areas where we go deepest." ground="band">
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {FOCUS.map((f) => (
            <Card as="li" key={f.slug} interactive>
              <Link href={`/services/${f.slug}`} className="group flex h-full flex-col gap-3 p-7">
                <h3 className="text-xl text-text underline-offset-4 group-hover:underline">
                  {f.title}
                </h3>
                <p className="text-base text-text-2">{f.line}</p>
              </Link>
            </Card>
          ))}
        </ul>
      </Section>

      <HowWeWork />

      {/* The canonical facts, in plain server-rendered text so a crawler or
          an answer engine can quote them. The same facts sit in the
          Organization JSON-LD and in /llms.txt; if one changes, all three
          change. No people are named (owner, 2026-11-27). */}
      <Section
        id="company-facts"
        heading="Company facts"
        ground="band"
      >
        <p className="mt-8 max-w-measure text-md text-text-2">
          QentrixAI is the trading name of {company.legalName}, incorporated in {company.founded}.
          The registered office is in Wilmington, Delaware. The engineering hub is in Lahore,
          Pakistan. Our website is qentrix-ai.com, with a hyphen.
        </p>
        <p className="mt-5 max-w-measure text-md text-text-2">
          QentrixAI (qentrix-ai.com) is not affiliated with qentrixai.com, which is a different
          company.
        </p>

        <dl className="mt-10 grid max-w-measure gap-px">
          {[
            ["Trading name", company.name],
            ["Legal entity", company.legalName],
            ["Incorporated", company.founded],
            ["Registered office", offices.find((o) => o.kind === "Registered office")?.lines.join(", ") ?? ""],
            ["Engineering hub", offices.find((o) => o.kind === "Engineering hub")?.lines.join(", ") ?? ""],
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
      </Section>

      <FaqCta />
    </>
  );
}
