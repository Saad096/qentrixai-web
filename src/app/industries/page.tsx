import Image from "next/image";
import Link from "next/link";
import { DomainFlow } from "@/components/art/DomainFlow";
import { DomainOrbit } from "@/components/art/DomainOrbit";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CtaBlock } from "@/components/sections/FaqCta";
import { industries } from "@/data/industries";
import { caseStudies } from "@/data/caseStudies";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

/**
 * The industries hub, 2026-09-21.
 *
 * It did not exist. The domains lived only as a tab strip on the homepage,
 * which meant the footer's six industry links all pointed at the same
 * anchor -- six labels, one destination, and nothing for a search engine or
 * an answer engine to land on. Each domain now has a page of its own.
 */
export const metadata = buildMetadata({
  title: "Industries we build for",
  path: "/industries",
  description:
    "Sixteen domains, each with the constraint that shapes the system: offline-first clinical, per-field extraction, on-device biometrics, cost per conversation.",
});

export default function IndustriesPage() {
  const backed = industries.filter((i) => i.cases.length > 0 || (i.products?.length ?? 0) > 0);

  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("Industries we build for", industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })))
          ),
        }}
      />
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Industries", path: "/industries" },
            ])
          ),
        }}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-7">
                            <h1 className="max-w-[20ch] text-hero text-text">
                AI systems by industry
              </h1>
              <p className="mt-7 max-w-measure text-md text-text-2">
                A retrieval system for a hospital and one for a sales team share a diagram and
                almost nothing else. What differs is the constraint that comes first. Where may the
                data be processed, what does a wrong answer cost, and does the thing have to keep
                working when the network does not?
              </p>
              <div className="mt-9">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
              </div>

              {/* The stats sat in the right column, which left three short
                  numbers holding half a hero. They belong under the copy;
                  the column they were in now carries the art. */}
              <dl className="mt-11 grid max-w-measure gap-5 sm:grid-cols-3">
                {[
                  [`${industries.length}`, "domains"],
                  [`${backed.length}`, "backed by shipped work"],
                  [`${caseStudies.length}`, "case studies"],
                ].map(([v, k]) => (
                  <div key={k}>
                    <dt className="sr-only">{k}</dt>
                    <dd>
                      <span className="block text-2xl text-text">{v}</span>
                      <span className="mt-1.5 block text-base text-muted">{k}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <DomainOrbit />
            </div>
          </div>
        </Container>
      </section>

      {[
        {
          title: "Where we've shipped",
          lede: "Each of these has a case study or an internal product behind it.",
          items: industries.filter((ind) => ind.cases.length + (ind.products?.length ?? 0) > 0),
        },
        {
          title: "Where we're ready to build",
          lede: "Sectors where we're taking first engagements. Each page describes the system we'd build and links to the closest work we've shipped.",
          items: industries.filter((ind) => ind.cases.length + (ind.products?.length ?? 0) === 0),
        },
      ]
        .filter((g) => g.items.length > 0)
        .map((g, gi) => (
          <Section key={g.title} ground={gi === 0 ? "band" : "base"} heading={g.title} lede={g.lede}>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2">
              {g.items.map((ind, i) => {
                const n = ind.cases.length + (ind.products?.length ?? 0);
                const evidence = n > 0 ? `${n} shipped ${n === 1 ? "project" : "projects"}` : "Taking first engagements";
                return (
                  <Card
                    as="li"
                    key={ind.slug}
                    interactive
                    className={`overflow-hidden${
                      i === g.items.length - 1 && g.items.length % 2 === 1 ? " sm:col-span-2" : ""
                    }`}
                  >
                    <Link href={`/industries/${ind.slug}`} data-reveal className="flex h-full flex-col">
                      {ind.image ? (
                        <div className="relative aspect-[16/9] w-full">
                          <Image
                            src={ind.image}
                            alt={ind.imageAlt ?? ""}
                            fill
                            sizes="(min-width: 640px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <DomainFlow stages={ind.flow ?? []} className="rounded-none" />
                      )}
                      <div className="flex flex-1 flex-col gap-3 p-7">
                        <span className="text-sm text-muted">{evidence}</span>
                        <h3 className="text-xl text-text">{ind.name}</h3>
                        <p className="text-base text-text-2">{ind.line}</p>
                      </div>
                    </Link>
                  </Card>
                );
              })}
            </ul>
          </Section>
        ))}

      <CtaBlock />
    </>
  );
}
