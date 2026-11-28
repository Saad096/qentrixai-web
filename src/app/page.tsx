import { Hero } from "@/components/sections/Hero";
import { ProofStrip } from "@/components/sections/ProofStrip";
import { PilotGap } from "@/components/sections/PilotGap";
import { CapabilityCards } from "@/components/sections/CapabilityCards";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { MvpOffer } from "@/components/sections/MvpOffer";
import { ProductsRow } from "@/components/sections/ProductsRow";
import { Handover } from "@/components/sections/Handover";
import { InferenceEconomics } from "@/components/sections/InferenceEconomics";
import { ModelRadar } from "@/components/sections/ModelRadar";
import { IndustriesGrid } from "@/components/sections/IndustriesGrid";
import { InsightsRow } from "@/components/sections/InsightsRow";
import { FaqCta } from "@/components/sections/FaqCta";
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
 * facts, why pilots stall, what we build, client work, the six-week offer,
 * our prototypes, what you keep, the running-cost argument, industries,
 * articles, then FAQ. The model radar sits with the cost section: choosing
 * a model and paying for it are one decision (owner, 2026-11-27).
 */
export default function HomePage() {
  return (
    <>
      <script id="ld-faq"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(faqs)) }}
      />
      <Hero />
      <ProofStrip />
      <PilotGap />
      <CapabilityCards />
      <SelectedWork />
      <MvpOffer />
      <ProductsRow />
      <Handover />
      <InferenceEconomics />
      <ModelRadar />
      <IndustriesGrid />
      <InsightsRow />
      <FaqCta />
    </>
  );
}
