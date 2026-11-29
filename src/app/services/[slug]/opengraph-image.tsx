import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { services } from "@/data/services";

/* Per-route share card. Statically generated for every slug the page
   pre-renders; seo.ts points this route's og:image here. */
export const alt = "QentrixAI capability";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/* The same slugs the page pre-renders, so every card is built once. */
export function generateStaticParams() {
  /* sovereign-ai has its own page and card; prerendering it here too
     overwrote that route's output in the production build. */
  return services.filter((s) => s.slug !== "sovereign-ai").map((s) => ({ slug: s.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  return renderOg({ title: s?.title ?? "Services", label: s ? `Service / ${s.group}` : "Service" });
}
