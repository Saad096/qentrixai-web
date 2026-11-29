import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

/**
 * The card for every route that does not have its own: the home page and
 * the static pages. Detail routes (services, case studies, products,
 * industries, articles) render their own through the same lib/og.tsx.
 *
 * The old site pointed every page's og:image at /og.png, which 404'd in
 * production -- so every share of every page was blank (audit A-06).
 *
 * Node runtime (the default) so it is generated once at build time.
 */
export const alt = "QentrixAI. AI consultants who also build what they recommend.";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderOg({
    title: "AI consultants who also build what they recommend",
    label: "AI consultancy that also builds / US, UK and Germany",
  });
}
