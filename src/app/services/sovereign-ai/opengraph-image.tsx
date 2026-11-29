import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { services } from "@/data/services";

/* Sovereign AI has a hand-built page outside /services/[slug], so it
   carries its own card; seo.ts routes /services/* og:images here too. */
export const alt = "QentrixAI service: private AI on your own servers";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const group = services.find((s) => s.slug === "sovereign-ai")?.group;
  return renderOg({
    title: "Private AI that keeps your data in your hands",
    label: group ? `Service / ${group}` : "Service",
  });
}
