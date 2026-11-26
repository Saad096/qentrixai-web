import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { ProductsFlow } from "@/components/art/ProductsFlow";
import { DeviceFrame, DevicePlaceholder } from "@/components/ui/DeviceFrame";
import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { products } from "@/data/products";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Built by us: internal AI products",
  path: "/products",
  description:
    "Minutely, NeuroMesh, SalesPire, VoxRoute, DocumentAI and more: internal AI products we built to test our architectures before a client depends on them.",
});

export default function ProductsPage() {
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
        visual={<ProductsFlow />}
        lede={
          <>
            {products.length} internal products across meetings, agents, voice, sales and documents.
            They aren&apos;t for sale. We build them to test an architecture before a client depends on
            it, and each one shows its real status.
          </>
        }
      />


      <Section className="rule">
        <ul className="grid gap-10 md:grid-cols-2 xl:grid-cols-3">
          {products.map((p) => {
            const shot = p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "";
            return (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="group block">
                  {/* Same treatment as the homepage row. The listing used to
                      show a bare flush-cropped screenshot, so the two places
                      a product appears did not look like the same product. */}
                  {shot ? (
                    <DeviceFrame
                      src={shot}
                      orientation={p.orientation}
                      alt={`${p.name} interface`}
                      sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                     
                    />
                  ) : (
                    <DevicePlaceholder name={p.name} />
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <h2 className="text-xl text-text group-hover:text-link">{p.name}</h2>
                    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{p.category}</p>
                  <p className="mt-2 text-base text-text-2">{p.tagline}</p>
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
