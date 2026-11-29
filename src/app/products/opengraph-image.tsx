import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

/* The hub’s own share card, so a shared hub doesn’t show the home card
   (review round 3, defect 17). */
export const alt = "QentrixAI: Prototypes";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderOg({
    title: "Prototypes we built to test our methods",
    label: "Prototypes, not for sale",
  });
}
