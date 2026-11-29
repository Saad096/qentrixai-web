import { renderOg, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

/* The hub’s own share card, so a shared hub doesn’t show the home card
   (review round 3, defect 17). */
export const alt = "QentrixAI: About";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function Image() {
  return renderOg({
    title: "An AI consultancy that builds what it recommends, then hands it over",
    label: "About",
  });
}
