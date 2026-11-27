import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { DeviceFrame, DevicePlaceholder, StatusChip } from "@/components/ui/DeviceFrame";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { products, type Product } from "@/data/products";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Built by us: internal AI products",
  path: "/products",
  description:
    "Minutely, NeuroMesh, SalesPire, VoxRoute, DocumentAI and more: internal AI products we built to test our architectures before a client depends on them.",
});

const shotOf = (p: Product) => (p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "");

/**
 * "Built by us". The screens are the content, so they start in the first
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
            itemListJsonLd("Products we build and run", products.map((p) => ({ name: p.name, path: `/products/${p.slug}` })))
          ),
        }}
      />
      <script id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
            ])
          ),
        }}
      />

      <PageHero
        title="Built by us"
        lede={`${products.length} products across meetings, agents, voice, sales, documents, health and finance. They are internal showcases and not for sale: we build them to prove an architecture before a client depends on it, and each one shows its real status.`}
      />

      {/* The lead product, large: screen left, what it is right. */}
      <section className="pb-4">
        <Container>
          <Link
            href={`/products/${lead.slug}`}
            className="group grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
          >
            <div className="lg:col-span-8">
              {leadShot ? (
                <DeviceFrame
                  src={leadShot}
                  orientation={lead.orientation}
                  alt={`${lead.name} interface`}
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
                      alt={`${p.name} interface`}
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

      <CtaBlock />
    </>
  );
}
