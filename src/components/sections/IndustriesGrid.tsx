/**
 * "Industries we build for": eight photo tiles that open their pages, and a
 * link to all of them. Every industry keeps its own page.
 */
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { SectionCta } from "@/components/ui/SectionCta";
import { industries } from "@/data/industries";

const SHOWN = [
  "healthcare",
  "financial-services",
  "insurance-tech",
  "logistics",
  "sales-and-revenue",
  "education-and-learning",
  "public-sector",
  "agriculture-and-agritech",
];

export function IndustriesGrid() {
  const tiles = SHOWN.map((slug) => industries.find((i) => i.slug === slug)).filter(
    (i): i is (typeof industries)[number] => Boolean(i)
  );
  return (
    <Section ground="band" heading="Industries we build for" lede="Where the data may be processed, what a wrong answer costs and who reviews it change by sector. Each page covers that sector's rules.">
      <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
        {tiles.map((ind) => (
          <li key={ind.slug}>
            <Link href={`/industries/${ind.slug}`} className="group relative block overflow-hidden rounded-lg">
              <Photo slug={`ind-${ind.slug}`} small aspect="aspect-[4/5]" sizes="(min-width: 768px) 24vw, 50vw" decorative />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[rgb(14_46_51/0.88)] via-[rgb(14_46_51/0.2)] to-transparent" />
              <span className="absolute inset-x-0 bottom-0 p-4 text-lg font-semibold text-[#F3F1EC]">{ind.name}</span>
            </Link>
          </li>
        ))}
      </ul>
      <SectionCta href="/industries">{`All ${industries.length} industries`}</SectionCta>
    </Section>
  );
}
