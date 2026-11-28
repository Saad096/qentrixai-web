/**
 * "What we're asked to build most". Six featured services as a linked
 * list, then the link to all of them. Each row names the outcome in one
 * line from services.ts.
 *
 * Review round 2 (defects 3 and 24): these used to be six photo cards,
 * about 2,000px on a phone, and their stock photos were the same ones that
 * head the service pages. Each photo now appears once, as its own service
 * page's hero, and this section is a compact list at every width.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionCta } from "@/components/ui/SectionCta";
import { services } from "@/data/services";

const FEATURED = [
  "agentic-ai",
  "rag-enterprise-search",
  "voice-ai",
  "ai-mvp-development",
  "sovereign-ai",
  "computer-vision",
];

export function CapabilityCards() {
  const tiles = FEATURED.map((slug) => services.find((s) => s.slug === slug)).filter(
    (s): s is (typeof services)[number] => Boolean(s)
  );

  return (
    <Section
      ground="band"
      heading="What we're asked to build most"
      lede={`Six of our ${services.length} services, from answering phones to reading paperwork. The rest run from a first assessment of where AI would pay to looking after the system once it's live.`}
    >
      <ul className="mt-10 grid border-t border-[color:var(--color-border)] md:mt-12 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
        {tiles.map((s) => (
          <li key={s.slug} className="border-b border-[color:var(--color-border)]">
            <Link href={`/services/${s.slug}`} className="group flex h-full gap-4 py-5 md:py-7">
              <span className="flex-1">
                <span className="block text-lg font-semibold text-text group-hover:text-link group-hover:underline group-hover:underline-offset-4 md:text-xl">
                  {s.title}
                </span>
                <span className="mt-1.5 block text-base text-text-2">{s.short}</span>
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="mt-1 size-5 shrink-0 text-link transition-transform duration-[var(--motion-fast)] group-hover:translate-x-1 motion-reduce:transition-none"
              >
                <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </li>
        ))}
      </ul>
      <SectionCta href="/services">{`See all ${services.length} services`}</SectionCta>
    </Section>
  );
}
