import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { CtaBlock } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { EngagementSection, LastUpdated } from "@/components/sections/service/ServiceSections";
import { serviceCopy } from "@/components/sections/service/serviceCopy";
import { services, SERVICE_GROUPS } from "@/data/services";
import { GROUP_PHOTOS, INDEX_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI development services: agents, RAG, voice AI",
  path: "/services",
  description:
    "Agentic AI, RAG, voice AI, private LLM deployment and 6-week AI MVPs. 21 services, each delivered with the code, an eval suite, tracing and a runbook.",
});

/** One line per group: what a buyer comes to it for. */
const GROUP_LINE: Record<string, string> = {
  "Build AI products": "The system itself: agents, retrieval, voice, documents, vision and the app around them.",
  "Launch fast": "A first release in six weeks, a plan before you spend, or senior engineers inside your team.",
  "Run in production": "Where it runs, what it costs to run, and who looks after it once it's live.",
  "Models, data and reach": "Custom models, forecasting, governance, automation, answer-engine visibility and smart contracts.",
};

/** "Which one do we need?" in the buyer's words, pointing at one page each. */
const CHOOSER: { need: string; slug: string }[] = [
  { need: "Answers from your own documents, with the source attached", slug: "rag-enterprise-search" },
  { need: "Multi-step work done across your systems, with a person approving what matters", slug: "agentic-ai" },
  { need: "Calls answered or made, with a clean handoff to a person", slug: "voice-ai" },
  { need: "Fields pulled out of PDFs, scans and forms into your systems", slug: "nlp-document-ai" },
  { need: "A first working version in front of users in six weeks", slug: "ai-mvp-development" },
  { need: "Models and data kept inside your own infrastructure", slug: "sovereign-ai" },
];

export default function ServicesPage() {
  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("AI development services", services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })))
          ),
        }}
      />
      <script
        id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
            ])
          ),
        }}
      />

      <DetailHero
        size="index"
        trail={[{ name: "Home", href: "/" }, { name: "Services" }]}
        title="AI development services"
        sub={`${services.length} services, from a first agent to running it in production. Every engagement ends with the code, an eval suite, tracing and a runbook in your hands.`}
        photo={INDEX_PHOTOS.services}
        secondary={{ label: "See case studies", href: "/case-studies" }}
      />

      <Section
        ground="base"
        heading="Which service do you need?"
        lede="Start from the outcome. Each line opens the page that delivers it. If yours isn't here, bring it to a call."
      >
        <ul className="mt-10 grid gap-x-10 border-t border-[color:var(--color-border)] md:grid-cols-2">
          {CHOOSER.map((c) => {
            const s = services.find((x) => x.slug === c.slug);
            if (!s) return null;
            return (
              <li key={c.slug} className="border-b border-[color:var(--color-border)]">
                <Link href={`/services/${s.slug}`} className="group flex min-h-[88px] flex-col justify-center gap-1 py-5">
                  <span className="text-md text-text">{c.need}</span>
                  <span className="text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                    {serviceCopy[s.slug]?.h1 ?? s.title}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {SERVICE_GROUPS.map((group, gi) => {
        const items = services.filter((s) => s.group === group);
        return (
          <Section key={group} ground={gi % 2 === 0 ? "band" : "base"}>
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <h2 className="text-3xl text-text">{group}</h2>
                  <p className="mt-4 max-w-measure text-md text-text-2">{GROUP_LINE[group]}</p>
                  <Photo
                    slug={GROUP_PHOTOS[group]}
                    small
                    aspect="aspect-[4/3]"
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="mt-8 rounded-lg"
                  />
                </div>
              </div>
              <ul className="grid content-start gap-4 sm:grid-cols-2 lg:col-span-8">
                {items.map((s, i) => (
                  <li
                    key={s.slug}
                    className={i === items.length - 1 && items.length % 2 === 1 ? "sm:col-span-2" : undefined}
                  >
                    <Link
                      href={`/services/${s.slug}`}
                      className="group flex h-full flex-col rounded-lg bg-bg p-6 shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3 md:p-7"
                    >
                      <h3 className="text-xl text-text">{s.title}</h3>
                      <p className="mt-2 text-base text-text-2">{s.short}</p>
                      <span className="mt-auto pt-5 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                        How we build it
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Section>
        );
      })}

      <EngagementSection ground="band" />

      <CtaBlock />
      <LastUpdated />
    </>
  );
}
