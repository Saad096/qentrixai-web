/**
 * Which licensed photo (src/data/photos.ts) stands for which service, case
 * study and page. Lists, not single slugs: a page takes the first photo it
 * hasn't already used, so the same picture never appears twice on one page
 * (see components/sections/detail/photoPicker.ts).
 *
 * Industries use their own `ind-<slug>` photo, so they aren't listed here.
 */

/** Hero photo for each service page, then fallbacks. */
export const SERVICE_PHOTOS: Record<string, string[]> = {
  "generative-ai": ["hero-engineering", "code-desk"],
  "agentic-ai": ["ops-monitoring", "ind-ai-automation"],
  "rag-enterprise-search": ["documents", "ind-legal-tech"],
  "nlp-document-ai": ["ind-legal-tech", "documents"],
  "voice-ai": ["voice-calls", "ind-customer-operations"],
  "computer-vision": ["vision-camera", "edge-device"],
  "ai-saas-and-mobile": ["mobile-app", "ind-saas-and-platform"],
  "ai-mvp-development": ["product-sprint", "code-desk"],
  "ai-strategy-consulting": ["architecture-session", "ind-professional-services"],
  "hire-ai-engineers": ["ind-saas-and-platform", "hero-engineering"],
  "sovereign-ai": ["datacentre", "network"],
  "inference-engineering": ["network", "datacentre"],
  "cloud-devops-mlops": ["code-desk", "network"],
  "managed-ai-services": ["ind-enterprise-it-and-workforce", "ops-monitoring"],
  "edge-ai": ["edge-device", "vision-camera"],
  "model-training": ["datacentre", "code-desk"],
  "data-science-ml": ["ind-sales-and-revenue", "ind-financial-services"],
  "responsible-ai": ["ind-regulated-industries", "architecture-session"],
  "aeo-and-geo": ["ind-consumer-ai", "mobile-app"],
  "no-code-automation": ["ind-ai-automation", "ops-monitoring"],
  "blockchain-web3": ["ind-financial-services", "network"],
};

/** A second, supporting photo for the "problems we solve" section. */
export const SUPPORT_PHOTOS = [
  "architecture-session",
  "code-desk",
  "product-sprint",
  "hero-engineering",
  "network",
  "ops-monitoring",
];

/** Photo for each case study: the setting it ran in, then fallbacks. */
export const CASE_PHOTOS: Record<string, string[]> = {
  "multi-agent-ai-platform": ["ind-enterprise-it-and-workforce", "ops-monitoring", "ind-ai-automation"],
  "enterprise-document-intelligence": ["ind-legal-tech", "documents", "ind-regulated-industries"],
  "voice-recruitment-automation": ["ind-customer-operations", "voice-calls", "mobile-app"],
  "meeting-intelligence-platform": ["ind-professional-services", "architecture-session", "product-sprint"],
  "ai-ivr-platform": ["voice-calls", "ind-customer-operations", "ops-monitoring"],
  "computer-vision-systems": ["edge-device", "vision-camera", "ind-enterprise-it-and-workforce"],
};

/** The four service groups on /services. */
export const GROUP_PHOTOS: Record<string, string> = {
  "Plan, pilot and staff": "product-sprint",
  "Automate the routine work": "ops-monitoring",
  "Put your documents and data to work": "documents",
  "Run it safely": "datacentre",
};

/** Index-page heroes. */
export const INDEX_PHOTOS = {
  services: "architecture-session",
  caseStudies: "hero-engineering",
  industries: "ops-monitoring",
} as const;
