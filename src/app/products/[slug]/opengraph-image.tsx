import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { products } from "@/data/products";
import { statusLabel } from "@/components/ui/DeviceFrame";

/* Per-route share card. Statically generated for every slug the page
   pre-renders; seo.ts points this route's og:image here. */
export const alt = "QentrixAI prototype, built by us and not for sale";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/* The same slugs the page pre-renders, so every card is built once. */
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  return renderOg({
    title: p ? `${p.name}: ${p.tagline}` : "Prototypes",
    label: p ? `Prototype, not for sale / ${statusLabel(p.status)}` : "Prototypes, not for sale",
  });
}
