import Link from "next/link";
import { Check } from "lucide-react";
import { notFound } from "next/navigation";
import { Illustration } from "@/components/ui/Illustration";
import { PRODUCT_ART } from "@/data/illustrations";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { DeviceFrame, StatusChip } from "@/components/ui/DeviceFrame";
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

      <section className="pb-14 pt-8 md:pb-20 md:pt-12">
        <Container>
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <Breadcrumb
                trail={[
                  { name: "Home", href: "/" },
                  { name: "Built by us", href: "/products" },
                  { name: product.name },
                ]}
              />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <StatusChip status={product.status} />
                <span className="text-sm text-muted">{product.category}</span>
              </div>
              <h1 className="mt-4 text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] text-text">{product.name}</h1>
              <p className="mt-5 max-w-measure text-md text-text">{product.tagline}</p>
              <p className="mt-4 max-w-measure text-base text-text-2">
                An internal showcase, built by us to prove the architecture before client work
                depends on it. It isn&rsquo;t for sale.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
                <Button href={PRIMARY_CTA.href} size="lg" className="whitespace-nowrap">
                  {PRIMARY_CTA.label}
                </Button>
                {primary && (
                  <Button href={`/services/${primary.slug}`} size="lg" variant="secondary" className="whitespace-nowrap">
                    How we&rsquo;d build yours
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

      <Section heading="What it does" ground="band">
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="max-w-measure space-y-5 text-md text-text-2 lg:col-span-6">
            <p>{product.problem}</p>
            <p className="text-text">{product.solution}</p>
            <div className="pt-4">
              <h3 className="text-lg text-text">Who it&rsquo;s for</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {product.targetUsers.map((u) => (
                  <li key={u} className="rounded-sm bg-bg px-3 py-1.5 text-base text-text shadow-1">
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-6">
            {product.features.map((f) => (
              <li key={f} className={`flex gap-3 border-t ${rule} py-4 text-base text-text`}>
                <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-link" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section heading="How it's built" ground="base">
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="max-w-measure text-md text-text-2">{product.novelty}</p>
            <h3 className="mt-8 text-lg text-text">What it runs on</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.techStack.map((t) => (
                <li key={t} className="rounded-sm bg-surface-2 px-3 py-1.5 text-base text-text">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-lg bg-surface p-6 shadow-1 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-lg text-text">Status</h3>
                <StatusChip status={product.status} />
              </div>
              <p className="mt-3 text-base text-text-2">
                {product.roadmap.length > 0
                  ? "What we\u2019re building next:"
                  : "No further work is scheduled on this product."}
              </p>
              {product.roadmap.length > 0 && (
                <ul className={`mt-3 border-t ${rule}`}>
                  {product.roadmap.map((r) => (
                    <li key={r} className={`border-b ${rule} py-3 text-base text-text-2`}>
                      {r}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </Section>

      {shots.length > 1 && (
        <Section heading="Screens" ground="band">
          <ul className={`mt-10 grid gap-8 md:grid-cols-2 ${shots.length - 1 === 3 ? "xl:grid-cols-3" : ""}`}>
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
          heading="What it demonstrates"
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
