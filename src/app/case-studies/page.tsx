import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { CaseCard } from "@/components/sections/detail/Cards";
import { photoPicker } from "@/components/sections/detail/photoPicker";
import { caseStudies } from "@/data/caseStudies";
import { CASE_PHOTOS, INDEX_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI case studies: agents, RAG, voice and vision",
  path: "/case-studies",
  description:
    "Six AI systems we built: multi-agent operations, document search, voice screening, meeting notes, IVR and computer vision. Problem, system and handover.",
});

/** How every study is written, said once instead of on each card. */
const RULES = [
  {
    title: "The client's name stays private",
    body: "Each engagement is under NDA, so we describe the kind of business and leave the logo out.",
  },
  {
    title: "Only figures the client has published",
    body: "Where a number isn't ours to share, the study says what we measured and stops there.",
  },
  {
    title: "Ends with what the team owns",
    body: "The code, the evals and the dashboards each client runs today, listed in every study.",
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
        sub={`${caseStudies.length} AI systems in production: what was broken, what we built, and what the client's team runs today.`}
        photo={INDEX_PHOTOS.caseStudies}
        secondary={{ label: "See what ships in six weeks", href: "/services/ai-mvp-development" }}
      />

      <Section
        ground="base"
        heading="Agents, retrieval, voice and vision, in production"
        lede="Each study follows the same order: the problem, what we built, the decisions we made, the result and the handover."
      >
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cards.map(({ study, photo }) => (
            <li key={study.slug}>
              <CaseCard study={study} photo={photo} />
            </li>
          ))}
        </ul>
      </Section>

      <Section ground="band" heading="How we write these up">
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {RULES.map((r) => (
            <li key={r.title} className="rounded-lg bg-bg p-7 shadow-1">
              <h3 className="text-xl text-text">{r.title}</h3>
              <p className="mt-3 text-base text-text-2">{r.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <CtaBlock />
    </>
  );
}
