import { Check } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import Image from "next/image";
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
    photo: "datacentre",
    title: "Sovereign and private deployment",
    line: "The whole lifecycle inside a boundary you own, inference included.",
  },
  {
    slug: "inference-engineering",
    photo: "network",
    title: "Inference economics",
    line: "Batching, cache reuse, quantisation and routing, for when the API bill passes the cost of self-hosting.",
  },
  {
    slug: "voice-ai",
    photo: "voice-calls",
    title: "Voice AI in production",
    line: "Streaming agents that hold a real conversation and hand over to a person when confidence drops.",
  },
  {
    slug: "rag-enterprise-search",
    photo: "documents",
    title: "Retrieval you can audit",
    line: "Hybrid retrieval with citations, checked against an eval set on every change.",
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
              <h1 className="mt-4 max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">
                An AI development studio that hands over what it builds.
              </h1>
              <p className="mt-6 max-w-[56ch] text-md text-text-2">
                QentrixAI is the trading name of {company.legalName}, a US
                company incorporated in Delaware in {company.founded}, with its
                engineering hub in Lahore. We design, build and run AI agents,
                RAG search and voice AI for startups and mid-market teams, then
                hand over the repo, the eval harness and the runbook.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  See case studies
                </Button>
              </div>

              <div className="mt-10">
                <p className="text-sm text-muted">Shipped for</p>
                {/* Logos keep their own colours on a white chip, as in the
                    homepage hero: two of the three files have filled
                    backgrounds. */}
                <ul className="mt-3 flex flex-wrap items-center gap-3">
                  {clients.map((c) => (
                    <li
                      key={c.name}
                      className="flex h-12 items-center rounded-sm bg-white px-4 shadow-1"
                    >
                      <Image
                        src={c.logo}
                        alt={c.name}
                        width={120}
                        height={32}
                        className="h-6 w-auto max-w-[110px] object-contain"
                      />
                    </li>
                  ))}
                </ul>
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
              [`${products.length}`, "products built in-house as showcases"],
              [
                `${caseStudies.length}`,
                "client case studies, problem to outcome",
              ],
              [`${services.length}`, "services across four groups"],
              ["12", "client geographies served"],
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
            <h2 className="text-3xl text-text">{`Incorporated in ${company.founded}, built in Lahore.`}</h2>
            <div className="mt-6 max-w-measure space-y-5 text-md text-text-2">
              <p>
                QentrixAI is a small senior team. We do the part of AI work that
                rarely gets demoed: the evaluation harness, the tracing and the
                rollback path. The company is new; the engineers are not. Each
                has five or more years shipping AI and data systems, much of it
                fixing systems that worked in a notebook and failed under real
                load.
              </p>
              <p>
                We build our own products for the same reason. Running{" "}
                {products.length} of them means living with our own architecture
                decisions, so we argue about them early. It is also why the
                handover at the end of a client engagement is a deliverable with
                its own checklist.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {[
                "Senior engineers on every engagement",
                "Clients in 12 geographies",
                "You own the code, the prompts and the weights",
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

      <Section heading="Teams we have built for" ground="band">
        <ul className="mt-10 grid gap-4 sm:grid-cols-3">
          {clients.map((c) => (
            <li
              key={c.name}
              className="flex flex-col gap-4 rounded-lg bg-bg p-6 shadow-1"
            >
              <span className="flex h-14 items-center rounded-sm bg-white px-4 shadow-1 w-fit">
                <Image
                  src={c.logo}
                  alt=""
                  width={140}
                  height={36}
                  className="h-7 w-auto max-w-[130px] object-contain"
                />
              </span>
              <span>
                <span className="block text-xl font-semibold text-text">
                  {c.name}
                </span>
                {c.industry && (
                  <span className="mt-1 block text-base text-muted">
                    {c.industry}
                  </span>
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-measure text-base text-muted">
          More engagements are under NDA. The case studies describe them by
          sector.
        </p>
      </Section>

      <Testimonials />

      <Section
        heading="Products we built and run ourselves"
        lede={`Four of the ${products.length} internal showcases. None is for sale; each is where we prove an architecture before a client depends on it.`}
        ground="base"
      >
        <ul className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {shots.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="group block">
                <DeviceFrame
                  src={p.cover}
                  alt={`${p.name} interface`}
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
        <SectionCta href="/products">{`All ${products.length} products`}</SectionCta>
      </Section>

      <Section
        heading={`${services.length} services, in four groups.`}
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
        <SectionCta href="/services">{`All ${services.length} services`}</SectionCta>
      </Section>

      <StackTabs />

      <Section heading="Four areas where we go deepest." ground="band">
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
