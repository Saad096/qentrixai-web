/**
 * "Prototypes" (docs/decisions.md #11). Concept builds and working demos
 * made to test our methods; none is for sale and none has customers. Each
 * carries its honest status. Three equal columns: the old one-large,
 * two-stacked layout left a tall empty block under the large one.
 */
import Link from "next/link";
import { DeviceFrame, DevicePlaceholder, StatusChip } from "@/components/ui/DeviceFrame";
import { Section } from "@/components/ui/Section";
import { products } from "@/data/products";
import { SectionCta } from "@/components/ui/SectionCta";

const FEATURED = ["minutely", "fintelia", "neuromesh"];

export function ProductsRow() {
  const shown = FEATURED.map((slug) => products.find((p) => p.slug === slug)).filter(
    (p): p is (typeof products)[number] => Boolean(p)
  );
  const shotOf = (p: (typeof products)[number]) =>
    p.coverMode === "dark" ? "" : p.cover || p.gallery[0] || "";

  const Item = ({ p }: { p: (typeof products)[number] }) => {
    const shot = shotOf(p);
    return (
      <Link href={`/products/${p.slug}`} className="group block">
        {shot ? (
          <DeviceFrame
            src={shot}
            orientation={p.orientation}
            alt={`${p.name} prototype screen, showing demo data`}
            sizes="(min-width: 768px) 32vw, 100vw"
          />
        ) : (
          <DevicePlaceholder name={p.name} />
        )}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h3 className="text-xl text-text group-hover:text-link">{p.name}</h3>
          <StatusChip status={p.status} />
        </div>
        <p className="mt-2 max-w-measure text-base text-text-2">{p.tagline}</p>
      </Link>
    );
  };

  return (
    <Section
      eyebrow="Built by us, not for sale"
      heading="Prototypes we built to test our methods"
      lede={`${products.length} working demos and concept builds, covering meeting minutes, phone calls, sales research and document search. None is for sale and none has customers. We build them to try an approach before a client relies on it.`}
      ground="band"
    >
      <ul className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-6">
        {shown.map((p) => (
          <li key={p.slug} data-reveal>
            <Item p={p} />
          </li>
        ))}
      </ul>

      <SectionCta href="/products">{`See all ${products.length} prototypes`}</SectionCta>
    </Section>
  );
}
