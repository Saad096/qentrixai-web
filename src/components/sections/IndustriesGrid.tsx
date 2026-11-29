/**
 * "What AI can do in your industry": eight photo tiles that open their
 * pages, and a link to all of them. Every industry keeps its own page.
 * Led by the sectors the research names for US, UK and German established
 * businesses (docs/research-2026-11.md §C): manufacturing, property,
 * professional services and construction.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { SectionCta } from "@/components/ui/SectionCta";
import { industries } from "@/data/industries";
import { PHOTOS } from "@/data/photos";

/** The eight sectors shown first, here and on the /industries hub, in the
    same order on both. */
export const FOCUS_INDUSTRIES = [
  "manufacturing",
  "property-and-real-estate",
  "professional-services",
  "construction",
  "healthcare",
  "financial-services",
  "logistics",
  "legal-tech",
];

export function industryPhoto(slug: string) {
  const own = `ind-${slug}`;
  return PHOTOS[own] ? own : "code-desk";
}

export function IndustriesGrid() {
  const tiles = FOCUS_INDUSTRIES.map((slug) => industries.find((i) => i.slug === slug)).filter(
    (i): i is (typeof industries)[number] => Boolean(i)
  );
  return (
    <Section
      ground="base"
      heading="What AI can do in your industry"
      lede="A factory, a property management firm and an accounting firm share the same problems: paperwork typed in twice, phones that ring out, and know-how held by a few people. What changes by sector is the rules on data and who has to sign off. Each page covers both."
    >
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {tiles.map((ind) => (
          <li key={ind.slug}>
            <Link href={`/industries/${ind.slug}`} className="group relative block overflow-hidden rounded-lg">
              <Photo slug={industryPhoto(ind.slug)} small aspect="aspect-[4/5]" sizes="(min-width: 768px) 24vw, 50vw" decorative />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgb(14_46_51/0.88)] via-[rgb(14_46_51/0.2)] to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-semibold text-[#F3F1EC]">{ind.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <SectionCta href="/industries">{`See all ${industries.length} industries`}</SectionCta>
    </Section>
  );
}
