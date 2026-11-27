import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";
import { services } from "@/data/services";

/* Sovereign AI has a hand-built page outside /services/[slug], so it
   carries its own card; seo.ts routes /services/* og:images here too. */
export const alt = "QentrixAI capability: sovereign AI";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  const group = services.find((s) => s.slug === "sovereign-ai")?.group;
  return renderOg({
    title: "Sovereign AI: private models on infrastructure you own",
    label: group ? `Capability / ${group}` : "Capability",
  });
}
