import { Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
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
    photo: "datacentre",
    title: "Private AI on your own servers",
    line: "AI that runs where your rules say your data must stay, from the first test to daily use.",
  },
  {
    slug: "inference-engineering",
    photo: "network",
    title: "Lower AI running costs",
    line: "Cutting the monthly bill for AI you already use, with quality checked before and after.",
  },
  {
    slug: "voice-ai",
    photo: "voice-calls",
    title: "Phone calls answered by AI",
    line: "Voice agents that hold a real conversation and pass the call to a person when they're unsure.",
  },
  {
    slug: "rag-enterprise-search",
    photo: "documents",
    title: "Answers from your own documents",
    line: "Search across your files that shows the source of every answer, tested on every change.",
  },
];

const GALLERY = ["minutely", "neuromesh", "fintelia", "medaculous"];

export default function AboutPage() {
  const shots = GALLERY.map((slug) =>
    products.find((p) => p.slug === slug),
  ).filter((p): p is (typeof products)[number] => Boolean(p));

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
                sizes="(min-width: 1024px) 46vw, 100vw"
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
                the end of a client project has its own checklist.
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
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="rounded-lg"
            />
          </div>
        </div>
      </Section>


      <Testimonials />

      <Section
        eyebrow="Built by us, not for sale"
        heading="Prototypes we built to test our methods"
        lede={`Four of our ${products.length} prototypes. None is for sale and none has customers. Each is where we try a method before a client relies on it.`}
        ground="base"
      >
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {shots.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group block">
                <DeviceFrame
                  src={p.cover}
                  alt={`${p.name} prototype screen, showing demo data`}
                  orientation={p.orientation}
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
                />
                <span className="mt-3 block text-lg font-semibold text-text underline-offset-4 group-hover:underline">
                  {p.name}
                </span>
                <span className="mt-1 block text-sm text-muted">
                  {p.category}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <SectionCta href="/products">{`See all ${products.length} prototypes`}</SectionCta>
      </Section>

      <Section
        heading={`${services.length} services, in four groups`}
        lede="Each service has its own page. These are the first few in each group."
        ground="band"
      >
        <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_GROUPS.map((group) => {
            const inGroup = services.filter((s) => s.group === group);
            return (
              <div
                key={group}
                className="border-t border-[color:var(--color-border)] pt-5"
              >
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
        <SectionCta href="/services">{`See all ${services.length} services`}</SectionCta>
      </Section>

      <StackTabs />

      <Section heading="Four areas where we go deepest" ground="band">
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {FOCUS.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/services/${f.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
              >
                <Photo
                  slug={f.photo}
                  small
                  aspect="aspect-[16/10]"
                  sizes="(min-width: 1280px) 24vw, (min-width: 640px) 45vw, 100vw"
                  decorative
                />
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
              is qentrix-ai.com, with a hyphen.
            </p>
            <p className="mt-5 max-w-measure text-md text-text-2">
              QentrixAI (qentrix-ai.com) is not affiliated with qentrixai.com,
              which is a different company.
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
      </Section>

      <FaqCta />
    </>
  );
}
