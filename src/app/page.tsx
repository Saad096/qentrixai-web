import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { PilotGap } from "@/components/sections/PilotGap";
import { CapabilityCards } from "@/components/sections/CapabilityCards";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { MvpOffer } from "@/components/sections/MvpOffer";
import { Handover } from "@/components/sections/Handover";
import { ProductsRow } from "@/components/sections/ProductsRow";
import { ModelRadar } from "@/components/sections/ModelRadar";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { Standards } from "@/components/sections/Standards";
import { FaqCta, HOME_FAQ_COUNT } from "@/components/sections/FaqCta";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { faqs } from "@/data/faqs";

/* Set here rather than inherited: seo.ts's defaults still say "AI product
   studio" (decision 6 drops it). Title and meta from docs/seo-plan.md. */
export const metadata = buildMetadata({
  path: "/",
  title: "AI Consultancy That Also Builds",
  description:
    "AI consultants for established businesses in the US, UK and Germany. We find where AI pays, build it into your systems and hand it over. Book a call.",
});

/**
 * Sections in the owner's order: what we do and for whom, four checkable
 * facts, why pilots stall, what we build, industries, how we keep AI
 * reliable, measurable and confidential (owner, 2026-11-29), client work, the
 * six-week offer, what you keep, the model radar, then FAQ. The model radar
 * stays on home (owner, 2026-11-27; decision 24).
 *
 * Review round 1 (defect 5) cut the page from about 29,500px to under
 * 20,000px at 360 wide without removing any page: the prototypes row and
 * the articles row now live only on /products and /blogs (both in the nav
 * or footer), the FAQ shows the first questions with a link to the rest on
 * /contact, and the contact form is on /contact only, since the closing
 * band already offers "Write to us instead".
 */
export default function HomePage() {
  return (
    <>
      <script id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs.slice(0, HOME_FAQ_COUNT))) }}
      />
      <Hero />
      <ProofStrip />
      <PilotGap />
      <CapabilityCards />
      <IndustriesGrid />
      <Standards />
      <SelectedWork />
      <MvpOffer />
      <ProductsRow />
      <Handover />
      <ModelRadar />
      <FaqCta form={false} limit={HOME_FAQ_COUNT} />
    </>
  );
}
