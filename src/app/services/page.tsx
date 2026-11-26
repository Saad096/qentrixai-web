import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { DomainOrbit } from "@/components/art/DomainOrbit";
import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { services, SERVICE_GROUPS } from "@/data/services";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI development services: agents, RAG, voice AI",
  path: "/services",
  description:
    "Agentic AI, RAG, voice AI, private LLM deployment and 6-week AI MVPs. 21 services, each delivered with the code, an eval suite, tracing and a runbook.",
});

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
      <script id="ld-breadcrumb"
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

      <PageHero
        title="AI development services"
        /* The orbit rather than a still. The owner's reference for this slot
           was a stock four-quadrant AI diagram; the ring already exists on
           /industries, already carries our palette, and can carry our real
           capability groups instead of four generic labels. Same ring, a
           different argument: on /industries the hub is the constraint that
           shapes a system, here it is the thing all twenty-one capabilities
           are in service of. */
        visual={
          <DomainOrbit
            hub="One system"
            nodes={[
              { name: "Agents", key: "agents", tone: 1 },
              { name: "Retrieval", key: "retrieval", tone: 2 },
              { name: "Voice AI", key: "voice", tone: 3 },
              { name: "Computer vision", key: "vision", tone: 4 },
              { name: "Data engineering", key: "data", tone: 5 },
              { name: "Web and mobile", key: "product", tone: 6 },
              { name: "Cloud and MLOps", key: "cloud", tone: 3 },
              { name: "Blockchain", key: "chain", tone: 5 },
            ]}
            label="Eight of the capabilities QentrixAI builds with, arranged around the one system they are assembled into: agents, retrieval, voice AI, computer vision, data engineering, web and mobile, cloud and MLOps, and blockchain."
          />
        }
        lede={
          <>
            {services.length} services in {SERVICE_GROUPS.length} groups, from the first agent to running it
            in production. Every engagement ends with the same handover: code, evals, tracing and a runbook.
          </>
        }
      />


      {SERVICE_GROUPS.map((group) => (
        <Section key={group} className="rule">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            <h2 className="text-2xl text-text lg:col-span-4">{group}</h2>
            <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-8">
              {services
                .filter((s) => s.group === group)
                .map((s) => (
                  <li key={s.slug} className="border-t border-[color:var(--color-border)]">
                    <Link href={`/services/${s.slug}`} className="group block py-6">
                      <span className="block text-lg font-semibold text-text group-hover:text-link">
                        {s.title}
                      </span>
                      <span className="mt-2 block text-base text-muted">{s.short}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        </Section>
      ))}

      <CtaBlock />
    </>
  );
}
