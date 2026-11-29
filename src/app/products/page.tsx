import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { DeviceFrame, DevicePlaceholder, StatusChip } from "@/components/ui/DeviceFrame";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { products, type Product } from "@/data/products";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Prototypes We Built In-House",
  path: "/products",
  description:
    "Working prototypes we built to test our methods: meeting minutes, voice agents, document search and more. Not products for sale; status shown on each.",
});

const shotOf = (p: Product) => (p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "");

/**
 * "Prototypes" (docs/decisions.md #11). The screens are the content, so they start in the first
 * viewport: a compact text hero, one product large, then the rest two to a
 * row so every screenshot is big enough to read. The "not for sale" line is
 * said once, in the hero.
 */
export default function ProductsPage() {
  const [lead, ...rest] = products;
  const leadShot = shotOf(lead);

  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("AI prototypes built by QentrixAI", products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })))
          ),
        }}
      />
      <script id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Prototypes", path: "/products" },
            ])
          ),
        }}
      />

      <PageHero
        eyebrow="Built by us, not for sale"
        title="Prototypes we built to test our methods"
        lede={`${products.length} working demos and concept builds, covering meeting minutes, phone calls, sales research, documents, health and finance. None is for sale and none has customers. We build them to try a method before a client relies on it, and each shows its honest status. Any figures on the screens are demo data.`}
      />

      {/* The lead product, large: screen left, what it is right. */}
      <section className="pb-4">
        <Container>
          {/* At phone width a whole window is too small to read; each
              prototype's own page opens its screens full size (review
              round 3, defect 7). */}
          <p className="mb-5 text-base text-text-2 md:hidden">
            Open a prototype to see its screens full size.
          </p>
          <Link
            href={`/products/${lead.slug}`}
            className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-8">
              {leadShot ? (
                <DeviceFrame
                  src={leadShot}
                  orientation={lead.orientation}
                  alt={`${lead.name} prototype screen, showing demo data`}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  priority
                />
              ) : (
                <DevicePlaceholder name={lead.name} />
              )}
            </div>
            <div className="lg:col-span-4">
              <StatusChip status={lead.status} />
              <h2 className="mt-4 text-3xl text-text underline-offset-4 group-hover:underline">{lead.name}</h2>
              <p className="mt-2 text-sm text-muted">{lead.category}</p>
              <p className="mt-4 text-md text-text-2">{lead.tagline}</p>
              <span className="mt-6 inline-flex min-h-[46px] items-center rounded-sm border border-[color:var(--color-border-strong)] px-5 font-semibold text-text transition-colors duration-[var(--motion-fast)] group-hover:bg-text/[0.06]">
                {`How ${lead.name} works`}
              </span>
            </div>
          </Link>
        </Container>
      </section>

      <Section className="!pt-12 md:!pt-16">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {rest.map((p) => {
            const shot = shotOf(p);
            return (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="group block">
                  {shot ? (
                    <DeviceFrame
                      src={shot}
                      orientation={p.orientation}
                      alt={`${p.name} prototype screen, showing demo data`}
                      sizes="(min-width: 768px) 46vw, 100vw"
                    />
                  ) : (
                    <DevicePlaceholder name={p.name} />
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl text-text underline-offset-4 group-hover:underline">{p.name}</h2>
                    <StatusChip status={p.status} />
                  </div>
                  <p className="mt-1 text-sm text-muted">{p.category}</p>
                  <p className="mt-3 max-w-measure text-base text-text-2">{p.tagline}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBlock {...CLOSING.prototypesIndex} />
    </>
  );
}
