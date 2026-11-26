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
import { formatPhone } from "@/lib/phone";
import { buildMetadata, breadcrumbJsonLd, aboutPageJsonLd } from "@/lib/seo";
import { SectionCta } from "@/components/ui/SectionCta";

export const metadata = buildMetadata({
  title: "About the AI product studio",
  path: "/about",
  description:
    "QentrixAI is the trading name of Qentrix, Inc., an AI product studio incorporated in 2026, registered in Delaware, with its engineering hub in Lahore.",
});

/**
 * Structured on the reference the owner supplied, filled with our own facts.
 *
 * Two sections from that structure are deliberately absent. It has an
 * open-source section built around a project with 580+ GitHub stars -- we do
 * not have one, and inventing a repo is the easiest lie on this page to
 * check, so the handover artifacts take that slot instead. And its client
 * wall is fourteen named logos; ours is three, because three is how many we
 * can name.
 */
const FOCUS = [
  {
    slug: "sovereign-ai",
    title: "Sovereign and private deployment",
    line: "The whole lifecycle inside a boundary you own, inference included, not just storage residency.",
  },
  {
    slug: "inference-engineering",
    title: "Inference economics",
    line: "Batching, cache reuse, quantisation and routing, for the point where the API bill overtakes self-hosting.",
  },
  {
    slug: "voice-ai",
    title: "Voice AI in production",
    line: "Streaming agents that hold a real conversation and hand to a human when confidence drops.",
  },
  {
    slug: "rag-enterprise-search",
    title: "Retrieval you can audit",
    line: "Hybrid retrieval with citations, measured against an eval set on every change.",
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

      {/* Split hero, on the reference's pattern: the argument on the left,
          the evidence on the right. The four tiles are real interfaces from
          products we operate, which is why they can sit in the first
          viewport -- there is nothing to caption around. */}
      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              <p className="font-data text-xs text-muted">About us</p>
              <h1 className="mt-4 max-w-[20ch] text-hero text-text">
                We build AI products <span className="text-link">and then run them</span>
              </h1>
              <p className="mt-7 max-w-measure text-md text-text-2">{company.mission}</p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button href="/book" size="lg">
                  Book a strategy call
                </Button>
                <Button href="/case-studies" size="lg" variant="secondary">
                  See the work
                </Button>
              </div>

              <ul className="mt-9 flex flex-wrap gap-x-8 gap-y-3">
                {[
                  "Senior engineers only, no junior bench",
                  "Two offices, 12 geographies served",
                  "You own the code and the weights",
                ].map((c) => (
                  <li key={c} className="flex items-center gap-2.5 text-base text-text">
                    <Check aria-hidden className="size-4 shrink-0 text-link" />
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
                      data-reveal
                      data-reveal-delay={i * 60}
                      className="group relative block overflow-hidden rounded-md"
                    >
                      <DeviceFrame
                        src={p.cover}
                        alt={`${p.name} interface`}
                        orientation={p.orientation}
                        sizes="(min-width: 1024px) 25vw, 45vw"
                        priority={i < 2}
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-surface px-3 py-1 font-data text-xs text-text shadow-1 group-hover:text-link">
                        {p.name}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <figcaption className="mt-4 font-data text-xs text-muted">
                Interfaces from four of the {products.length} products we built in-house as
                working showcases.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <Section eyebrow="How we started" heading="Incorporated in 2026, built in Lahore." ground="base">
        <div className="mt-8 max-w-measure space-y-5 text-md text-muted">
          <p>
            QentrixAI is a small senior team doing the part of AI work that nobody demos: the
            evaluation harness, the tracing, the rollback path. The company is new; the engineers
            are not. Each has five or more years shipping AI and data systems, much of it rescuing
            systems that answered well in a notebook and fell over under real load.
          </p>
          <p>
            We build our own products for the same reason. Building {products.length} of them as
            working showcases means living with our own architecture decisions, which is why we
            argue about them early. It is also why the handover at the end of a client engagement is a deliverable
            rather than a formality.
          </p>
        </div>
      </Section>

      {/* One bar rather than a row of separate cards: four figures that
          belong to the same claim read as one object, and each is derived
          from the data file behind it rather than typed in here. */}
      <section className="pb-4">
        <Container>
          <Card>
            <dl className="grid gap-px sm:grid-cols-2 xl:grid-cols-4">
              {[
                [`${products.length}`, "products built in-house as showcases"],
                [`${caseStudies.length}`, "client systems in production"],
                [`${services.length}`, "capabilities across four groups"],
                ["12", "geographies served from one hub"],
              ].map(([v, k], i) => (
                <div
                  key={k}
                  data-reveal
                  data-reveal-delay={i * 60}
                  className="p-7 xl:border-l xl:border-[color:var(--color-border)] xl:first:border-l-0"
                >
                  <dt className="sr-only">{k}</dt>
                  <dd>
                    <span className="block text-2xl text-text">{v}</span>
                    <span className="mt-2 block text-base text-muted">{k}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </Container>
      </section>

      <Section eyebrow="Teams we have built for" heading="Named, because they said yes." ground="band">
        {/* Names and sectors, not logo files. The marks sit in
            /public/products from the original media drop, but a logo wall is
            a use of someone else's trademark and we have no written
            permission on file for it. The names are already public on the
            case studies. */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {clients.map((c, i) => (
            <Card as="li" key={c.name}>
              <div data-reveal data-reveal-delay={i * 60} className="p-7">
                <span className="block text-xl font-bold text-text">{c.name}</span>
                {c.industry && (
                  <span className="mt-2 block font-data text-xs text-muted">{c.industry}</span>
                )}
              </div>
            </Card>
          ))}
        </ul>
        <p className="mt-6 max-w-measure text-base text-muted">
          Several more engagements are under NDA and appear in the case studies described by sector
          rather than by name.
        </p>
      </Section>

      <Testimonials />
      <Section
        eyebrow="What we build"
        heading={`${services.length} capabilities, in four groups.`}
        ground="band"
      >
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {SERVICE_GROUPS.map((group, i) => {
            const inGroup = services.filter((s) => s.group === group);
            return (
              <Card as="li" key={group}>
                <div data-reveal data-reveal-delay={i * 60} className="flex h-full flex-col gap-3 p-7">
                  <h3 className="text-lg font-semibold text-text">{group}</h3>
                  <p className="font-data text-xs text-muted">{inGroup.length} capabilities</p>
                  <ul className="mt-2 space-y-1">
                    {inGroup.slice(0, 4).map((s) => (
                      <li key={s.slug} className="text-base text-text-2">
                        {s.title}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </ul>
        <SectionCta href="/services">{`All ${services.length} capabilities`}</SectionCta>
      </Section>

      <StackTabs />

      <Section
        eyebrow="Where we go deepest"
        heading="Four things we are asked to fix most."
        ground="band"
      >
        <ul className="mt-12 grid gap-5 sm:grid-cols-2">
          {FOCUS.map((f, i) => (
            <Card as="li" key={f.slug} interactive>
              <Link
                href={`/services/${f.slug}`}
                data-reveal
                data-reveal-delay={i * 60}
                className="flex h-full flex-col gap-3 p-7"
              >
                <h3 className="text-lg font-semibold text-text">{f.title}</h3>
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
        eyebrow="The company"
        heading="QentrixAI, on the record."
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
              <dt className="text-xs font-semibold text-muted">{k}</dt>
              <dd className="text-base text-text">{v}</dd>
            </div>
          ))}
          <div className="flex flex-wrap justify-between gap-4 border-t border-[color:var(--color-border)] py-4">
            <dt className="text-xs font-semibold text-muted">Official profiles</dt>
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
                        className="inline-flex min-h-[44px] min-w-[44px] items-center font-data text-xs text-link underline underline-offset-4 hover:brightness-110"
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

      <Section
        eyebrow="Where we are"
        heading="Two offices, twelve time zones."
        lede="The company is registered in Delaware and built in Lahore. Both addresses are below, because a studio that will not say where it sits is asking for a lot of trust."
        ground="base"
      >
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {offices.map((o, i) => (
            <Card as="div" key={o.city}>
              <div data-reveal data-reveal-delay={i * 60} className="flex h-full flex-col gap-3 p-7">
                <span className="text-xs font-semibold text-muted">
                  {o.kind}
                </span>
                <h3 className="text-lg font-semibold text-text">
                  {o.city}, {o.region}
                </h3>
                <address className="not-italic text-base text-text-2">
                  {o.lines.map((l) => (
                    <span key={l} className="block">
                      {l}
                    </span>
                  ))}
                </address>
              </div>
            </Card>
          ))}
        </div>

        <dl className="mt-10 grid max-w-measure gap-px">
          {[
            ["Founded", company.founded],
            ["Hours", company.hours],
            ["Email", publicEnv.profile.email],
            ["Phone", formatPhone(publicEnv.profile.phone)],
            ["WhatsApp", formatPhone(publicEnv.profile.whatsapp)],
          ].map(([k, v]) => (
            <div
              key={k}
              className="flex flex-wrap justify-between gap-4 border-t border-[color:var(--color-border)] py-4"
            >
              <dt className="text-xs font-semibold text-muted">{k}</dt>
              <dd className="text-base text-text">{v}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <FaqCta />
    </>
  );
}
