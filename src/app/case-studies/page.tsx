import { Section } from "@/components/ui/Section";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { CaseCard } from "@/components/sections/detail/Cards";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import { caseStudies } from "@/data/caseStudies";
import { CASE_PHOTOS, INDEX_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Case Studies: What We Built and Why",
  path: "/case-studies",
  description:
    "Real AI systems we designed and built for clients: the problem, what we built, how it was checked and what changed. Client names kept private.",
});

/** How every study is written, said once instead of on each card. */
const RULES = [
  {
    title: "The client's name stays private",
    body: "Each project is covered by an NDA, so we describe the kind of business and leave the name out.",
  },
  {
    title: "Only figures the client has agreed to share",
    body: "Where a number isn't ours to publish, the study says what we measured and stops there.",
  },
  {
    title: "Ends with what the client keeps",
    body: "The software, the quality checks and the reports each client's staff use today.",
  },
];

export default function CaseStudiesPage() {
  const photos = photoPicker([INDEX_PHOTOS.caseStudies]);
  const cards = caseStudies.map((c) => ({ study: c, photo: photos.pick(CASE_PHOTOS[c.slug] ?? []) }));

  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("AI case studies", caseStudies.map((c) => ({ name: c.title, path: `/case-studies/${c.slug}` })))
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
              { name: "Case studies", path: "/case-studies" },
            ])
          ),
        }}
      />

      <DetailHero
        size="index"
        trail={[{ name: "Home", href: "/" }, { name: "Case studies" }]}
        title="AI case studies"
        sub={`${caseStudies.length} systems we built for clients: what was going wrong, what we built, and what the client's staff use today.`}
        photo={INDEX_PHOTOS.caseStudies}
        secondary={{ label: "What the six weeks include", href: "/services/ai-mvp-development" }}
      />

      <Section
        ground="base"
        heading="Paperwork, phone calls, meetings and cameras"
        lede="Back-office tasks, document search, phone screening, meeting minutes, call routing and face recognition. Each study covers the problem, what we built, the choices we made and what changed."
      >
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ study, photo }) => (
            <li key={study.slug}>
              <CaseCard study={study} photo={photo} />
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="band" heading="How we write these case studies">
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {RULES.map((r) => (
            <li key={r.title} className="rounded-lg bg-bg p-7 shadow-1">
              <h3 className="text-xl text-text">{r.title}</h3>
              <p className="mt-3 text-base text-text-2">{r.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBlock {...CLOSING.caseStudiesIndex} />
    </>
  );
}
