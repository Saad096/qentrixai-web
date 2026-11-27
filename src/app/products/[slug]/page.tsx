import Link from "next/link";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/ui/Illustration";
import { PRODUCT_ART } from "@/data/illustrations";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { CtaBlock } from "@/components/sections/FaqCta";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, productJsonLd, breadcrumbJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return buildMetadata({ title: "Product not found", path: `/products/${slug}` });
  /* A tagline alone is often under the 70 characters Google will render,
     so the category and our relationship to it carry the rest. */
  return buildMetadata({
    title: p.name,
    description: `${p.tagline} ${p.category}, built in-house by QentrixAI to test the architecture before client work depends on it.`,
    path: `/products/${p.slug}`,
  });
}

/* Which services a product demonstrates, derived from the data: the
   category names the service, or at least two tools are shared. */
const GENERIC = new Set(["ai", "and", "&", "platform", "framework", "development"]);
/* Shared tools, each weighted by how rare it is across the service
   catalogue: WhisperX says "voice" far more than FastAPI does. */
const toolFreq = new Map<string, number>();
for (const s of services) for (const t of s.technologies) toolFreq.set(t, (toolFreq.get(t) ?? 0) + 1);
const overlap = (a: string[], b: string[]) =>
  a.filter((t) => b.includes(t)).reduce((sum, t) => sum + 1 / (toolFreq.get(t) ?? 1), 0);
function namedBy(category: string, title: string) {
  const words = category
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => !GENERIC.has(w));
  const t = title.toLowerCase();
  return words.length > 0 && words.every((w) => t.includes(w));
}

function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
      {status}
    </span>
  );
}

const rule = "border-[color:var(--color-border)]";

export default async function ProductDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  const shots =
    product.coverMode === "dark"
      ? []
      : Array.from(new Set([product.cover, ...product.gallery].filter(Boolean)));
  const art = shots.length === 0 ? PRODUCT_ART[product.slug] : undefined;

  const demonstrates = services
    .map((s) => ({
      s,
      named: namedBy(product.category, s.title),
      n: overlap(s.technologies, product.techStack),
    }))
    .filter((r) => r.named || r.n >= 1)
    .sort((a, b) => Number(b.named) - Number(a.named) || b.n - a.n)
    .slice(0, 3)
    .map((r) => r.s);
  const primary = demonstrates[0];
  const domains = industries.filter((i) => i.products?.includes(product.slug));

  return (
    <>
      <script
        id="ld-product"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            productJsonLd({
              name: product.name,
              tagline: product.tagline,
              slug: product.slug,
              image: shots[0],
            })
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
              { name: "Built by us", path: "/products" },
              { name: product.name, path: `/products/${product.slug}` },
            ])
          ),
        }}
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Built by us", href: "/products" },
                  { name: product.name },
                ]}
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <span className="text-sm text-text-2">{product.category}</span>
                <StatusChip status={product.status} />
              </div>
              <h1 className="mt-3 text-3xl text-text">{product.name}</h1>
              <p className="mt-5 max-w-measure text-md text-text">{product.tagline}</p>
              <p className="mt-4 max-w-measure text-base text-text-2">{product.solution}</p>
              <p className="mt-4 max-w-measure text-sm text-muted">
                Built by us to test an architecture before client work depends on it. It isn&rsquo;t
                for sale.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button href={PRIMARY_CTA.href} size="lg">
                  {PRIMARY_CTA.label}
                </Button>
                {primary && (
                  <Button href={`/services/${primary.slug}`} size="lg" variant="secondary">
                    Read how we build it
                  </Button>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              {shots[0] ? (
                <DeviceFrame
                  src={shots[0]}
                  alt={`${product.name} interface`}
                  orientation={product.orientation}
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  priority
                />
              ) : art ? (
                <Illustration
                  src={art}
                  ratio="aspect-[16/10]"
                  className="rounded-lg shadow-1"
                  sizes="(min-width: 1024px) 56vw, 100vw"
                  priority
                />
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      <Section heading={`What problem does ${product.name} solve?`} ground="band">
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="max-w-measure space-y-5 text-md text-text-2 lg:col-span-7">
            <p>{product.problem}</p>
            <p>{product.novelty}</p>
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-lg text-text">Who it&rsquo;s for</h3>
            <ul className={`mt-4 border-t ${rule}`}>
              {product.targetUsers.map((u) => (
                <li key={u} className={`border-b ${rule} py-3 text-base text-text-2`}>
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section heading="What's in it?" ground="base">
        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ul className={`border-t ${rule} lg:col-span-7`}>
            {product.features.map((f) => (
              <li key={f} className={`border-b ${rule} py-4 text-md text-text`}>
                {f}
              </li>
            ))}
          </ul>
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h3 className="text-lg text-text">What it runs on</h3>
              <p className="mt-3 max-w-measure text-base text-text-2">
                {product.techStack.join(", ")}
              </p>
            </div>
            {product.roadmap.length > 0 && (
              <div>
                <h3 className="text-lg text-text">What we&rsquo;re building next</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {product.roadmap.map((r) => (
                    <li key={r} className={`border-b ${rule} py-3 text-base text-text-2`}>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </Section>

      {shots.length > 1 && (
        <Section heading="Screens" ground="band">
          <ul className="mt-10 grid gap-8 md:grid-cols-2">
            {shots.slice(1).map((src, i) => (
              <li key={src}>
                <DeviceFrame
                  src={src}
                  alt={`${product.name} screen ${i + 2}`}
                  orientation={product.orientation}
                  sizes="(min-width: 768px) 50vw, 100vw"
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {(demonstrates.length > 0 || domains.length > 0) && (
        <Section
          heading="Which services does it demonstrate?"
          lede="Most of these products started as a client problem. If one is close to yours, the service page shows how we'd build it for you."
          ground={shots.length > 1 ? "base" : "band"}
        >
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            {demonstrates.length > 0 && (
              <ul className={`border-t ${rule} lg:col-span-7`}>
                {demonstrates.map((s) => (
                  <li key={s.slug} className={`border-b ${rule} py-6`}>
                    <h3 className="text-xl text-text">
                      <Link
                        href={`/services/${s.slug}`}
                        className="underline-offset-4 hover:text-link hover:underline"
                      >
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mt-2 max-w-measure text-base text-text-2">{s.short}</p>
                  </li>
                ))}
              </ul>
            )}
            {domains.length > 0 && (
              <div className="lg:col-span-5">
                <h3 className="text-lg text-text">Industries</h3>
                <ul className={`mt-4 border-t ${rule}`}>
                  {domains.map((d) => (
                    <li key={d.slug} className={`border-b ${rule}`}>
                      <Link
                        href={`/industries/${d.slug}`}
                        className="flex min-h-[48px] items-center py-2 text-base font-semibold text-link underline-offset-4 hover:underline"
                      >
                        {d.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
          <div className="mt-10">
            <Button href="/products" variant="secondary">
              {`All ${products.length} products`}
            </Button>
          </div>
        </Section>
      )}

      <CtaBlock />
    </>
  );
}
