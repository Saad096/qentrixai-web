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

export const metadata = buildMetadata({ path: "/" });

/**
 * Nine sections in the buyer's order (03-strategy.md §2.7): what we build and
 * the proof, what we build in detail, where it worked, the offer, the
 * products that prove we run things, the cost argument, writing, then FAQ.
 * The model radar sits with the cost section: choosing a model and paying for
 * it are one decision (owner, 2026-11-27). Industries, sovereign stats and
 * "why us" live on their own pages.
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
