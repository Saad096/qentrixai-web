import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { blogs, getBlog } from "@/data/blogs";

/* Per-route share card. Statically generated for every slug the page
   pre-renders; seo.ts points this route's og:image here. */
export const alt = "QentrixAI insight";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/* The same slugs the page pre-renders, so every card is built once. */
export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const b = getBlog(slug);
  return renderOg({ title: b?.title ?? "Insights", label: b ? `Insights / ${b.category}` : "Insights" });
}
