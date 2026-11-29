import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { caseStudies } from "@/data/caseStudies";

/* Per-route share card. Statically generated for every slug the page
   pre-renders; seo.ts points this route's og:image here. */
export const alt = "QentrixAI case study";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/* The same slugs the page pre-renders, so every card is built once. */
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return renderOg({ title: c?.title ?? "Client case studies", label: "Client case study" });
}
