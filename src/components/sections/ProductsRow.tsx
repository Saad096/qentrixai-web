/**
 * "Built by us". Internal products made to prove and test our engineering;
 * none is for sale, and each carries its true status from products.ts.
 * One product large, two beside it, so the screens are big enough to read.
 */
import Link from "next/link";
import { DeviceFrame, DevicePlaceholder } from "@/components/ui/DeviceFrame";
import { Section } from "@/components/ui/Section";
import { products } from "@/data/products";
import { SectionCta } from "@/components/ui/SectionCta";

const FEATURED = ["minutely", "neuromesh", "voxroute"];

function StatusChip({ status }: { status: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[color:var(--color-border-strong)] px-2.5 py-0.5 text-xs text-text-2">
      {status}
    </span>
  );
}

export function ProductsRow() {
  const shown = FEATURED.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is (typeof products)[number] => Boolean(p)
  );
  const [lead, ...rest] = shown;
  const shotOf = (p: (typeof products)[number]) =>
    p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "";

  const Item = ({ p, large }: { p: (typeof products)[number]; large?: boolean }) => {
    const shot = shotOf(p);
    return (
      <Link href={`/products/${p.slug}`} className="group block">
        {shot ? (
          <DeviceFrame
            src={shot}
            orientation={p.orientation}
            alt={`${p.name} interface`}
            sizes={large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
          />
        ) : (
          <DevicePlaceholder name={p.name} />
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h3 className={`${large ? "text-2xl" : "text-xl"} text-text group-hover:text-link`}>{p.name}</h3>
          <StatusChip status={p.status} />
        </div>
        <p className="mt-2 max-w-measure text-base text-text-2">{p.tagline}</p>
      </Link>
    );
  };

  return (
    <Section
      eyebrow="Built by us"
      heading="Products we built to test our own engineering."
      lede={`${products.length} internal products across meetings, agents, voice, sales and documents. They aren't for sale; they're where we try an architecture before a client depends on it.`}
      ground="band"
    >
      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        {lead && (
          <div className="lg:col-span-7" data-reveal>
            <Item p={lead} large />
          </div>
        )}
        <div className="grid gap-10 lg:col-span-5" data-reveal>
          {rest.map((p) => (
            <Item key={p.slug} p={p} />
          ))}
        </div>
      </div>

      <SectionCta href="/products">{`All ${products.length} products`}</SectionCta>
    </Section>
  );
}
