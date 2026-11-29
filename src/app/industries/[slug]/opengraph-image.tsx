import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { industries } from "@/data/industries";

/* Per-route share card. Statically generated for every slug the page
   pre-renders; seo.ts points this route's og:image here. */
export const alt = "QentrixAI industry";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

/* The same slugs the page pre-renders, so every card is built once. */
export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

/* Same wording rule as the page title (industries/[slug]/page.tsx):
   ordinary capitalised words lowercased, acronyms kept, and the two
   industries whose names already say "AI" written out. */
const TITLE_OVERRIDES: Record<string, string> = {
  "consumer-ai": "AI for consumer products",
  "ai-automation": "AI automation across industries",
};

function industryTitle(slug: string, name: string): string {
  if (TITLE_OVERRIDES[slug]) return TITLE_OVERRIDES[slug];
  const words = name.split(" ").map((w) => (/^[A-Z][a-z]+$/.test(w) ? w.toLowerCase() : w));
  return `AI for ${words.join(" ")}`;
}

export default async function Image({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  const i = industries.find((x) => x.slug === slug);
  return renderOg({ title: i ? industryTitle(i.slug, i.name) : "Industries", label: "Industry" });
}
