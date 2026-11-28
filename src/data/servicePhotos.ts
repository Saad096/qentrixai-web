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

/**
 * The supporting photo for the "problems we solve" section. A rotation, not
 * a priority list: photoPicker starts each page at a different point, so
 * one photo doesn't sit on every service page. No industry photos here;
 * those belong to their own industry page.
 */
export const SUPPORT_PHOTOS = [
  "architecture-session",
  "code-desk",
  "product-sprint",
  "hero-engineering",
  "network",
  "ops-monitoring",
  "documents",
  "datacentre",
  "mobile-app",
];

/**
 * Photo for each case study, wherever its card appears: one photo of its
 * own, then a fallback for a page whose hero already uses it. No industry
 * photos (photoPicker would skip them outside a hero anyway), so a case
 * card never repeats an industry page's hero.
 */
export const CASE_PHOTOS: Record<string, string[]> = {
  "multi-agent-ai-platform": ["ops-monitoring", "code-desk"],
  "enterprise-document-intelligence": ["documents", "network"],
  "voice-recruitment-automation": ["mobile-app", "voice-calls"],
  "meeting-intelligence-platform": ["product-sprint", "architecture-session"],
  "ai-ivr-platform": ["voice-calls", "mobile-app"],
  "computer-vision-systems": ["edge-device", "vision-camera"],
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
