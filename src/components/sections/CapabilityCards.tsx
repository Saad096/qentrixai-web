/**
 * "What we're asked to build most". Six featured services as
 * photo tiles that open their pages, then the link to all of them. Each
 * tile names the outcome in one line from services.ts.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { SectionCta } from "@/components/ui/SectionCta";
import { services } from "@/data/services";

const FEATURED: { slug: string; photo: string }[] = [
  { slug: "agentic-ai", photo: "ops-monitoring" },
  { slug: "rag-enterprise-search", photo: "documents" },
  { slug: "voice-ai", photo: "voice-calls" },
  { slug: "ai-mvp-development", photo: "product-sprint" },
  { slug: "sovereign-ai", photo: "datacentre" },
  { slug: "computer-vision", photo: "vision-camera" },
];

export function CapabilityCards() {
  const tiles = FEATURED.map((f) => ({ ...f, s: services.find((s) => s.slug === f.slug) })).filter(
    (t): t is typeof t & { s: (typeof services)[number] } => Boolean(t.s)
  );

  return (
    <Section
      ground="band"
      heading="What we're asked to build most"
      lede={`Six of our ${services.length} services, from answering phones to reading paperwork. The rest run from a first assessment of where AI would pay to looking after the system once it's live.`}
    >
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(({ s, photo }) => (
          <li key={s.slug}>
            <Link
              href={`/services/${s.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3"
            >
              <Photo slug={photo} small aspect="aspect-[16/10]" sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw" decorative />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl text-text">{s.title}</h3>
                <p className="mt-2 text-base text-text-2">{s.short}</p>
                <span className="mt-auto pt-5 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
                  What this involves
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <SectionCta href="/services">{`See all ${services.length} services`}</SectionCta>
    </Section>
  );
}
