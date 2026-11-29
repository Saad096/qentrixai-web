import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Photo } from "@/components/ui/Photo";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { industryPhoto, FOCUS_INDUSTRIES } from "@/components/sections/IndustriesGrid";
import { DetailHero } from "@/components/sections/detail/DetailHero";
import { industries, type Industry } from "@/data/industries";
import { INDEX_PHOTOS } from "@/data/servicePhotos";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

/**
 * The industries hub. Every industry keeps its own page.
 *
 * Order follows the home page: the eight sectors this site is aimed at come
 * first, in the same order as the home grid (FOCUS_INDUSTRIES), then the
 * rest in data order. Each card says honestly what sits behind it, client
 * case studies or our own prototypes, but says it after the description,
 * so a manufacturer reads what we'd build before reading that we haven't
 * worked in the sector yet. Our own prototypes never count as client work
 * (audit §4.3).
 */
export const metadata = buildMetadata({
  title: "AI Consulting by Industry",
  path: "/industries",
  description:
    "How AI is used in manufacturing, property, professional services, logistics, healthcare and more, and what we build for each sector.",
});

function evidence(ind: Industry) {
  const c = ind.cases.length;
  const p = ind.products?.length ?? 0;
  const parts = [
    c > 0
      ? `${c} client case ${c === 1 ? "study" : "studies"}`
      : ind.ndaMvps
        ? "MVPs built for companies in this sector, under NDA"
        : "No client work in this sector yet",
    p > 0 ? `${p} ${p === 1 ? "prototype" : "prototypes"} of our own` : "",
  ].filter(Boolean);
  return parts.join("; ");
}

function IndustryCard({ ind, featured = false }: { ind: Industry; featured?: boolean }) {
  return (
    <Link
      href={`/industries/${ind.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3"
    >
      <Photo
        slug={industryPhoto(ind.slug)}
        small
        /* A wide card's photo is a strip, so it ends level with its neighbor's. */
        aspect={featured ? "aspect-[16/10] lg:aspect-[16/5]" : "aspect-[16/10]"}
        sizes={featured ? "(min-width: 1024px) 64vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
        decorative
      />
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <h3 className="text-xl text-text">{ind.name}</h3>
        <p className="mt-3 text-base text-text-2">{ind.line}</p>
        <p className="mt-4 text-sm text-muted">{evidence(ind)}</p>
        <span className="mt-auto pt-5 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
          {ind.linkLabel}
        </span>
      </div>
    </Link>
  );
}

export default function IndustriesPage() {
  // The home page's eight sectors first, in the home page's order.
  const focus = FOCUS_INDUSTRIES.map((slug) => industries.find((i) => i.slug === slug)).filter(
    (i): i is Industry => Boolean(i)
  );
  const more = industries.filter((i) => !FOCUS_INDUSTRIES.includes(i.slug));

  /* Spans that keep every row full. Two columns: an odd count puts the
     first card across the row. Three columns: a remainder of one widens
     cards 1 and 4, a remainder of two widens card 1. */
  const span = (i: number, n: number) => {
    const md = n % 2 === 1 && i === 0 ? "md:col-span-2" : "";
    const r = n % 3;
    const lg = (r === 1 && n >= 4 && (i === 0 || i === 3)) || (r === 2 && i === 0) ? "lg:col-span-2" : "";
    return { cls: `${md} ${lg}`.trim(), wide: lg !== "" };
  };

  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("AI consulting by industry", industries.map((i) => ({ name: i.name, path: `/industries/${i.slug}` })))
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
              { name: "Industries", path: "/industries" },
            ])
          ),
        }}
      />

      <DetailHero
        size="index"
        trail={[{ name: "Home", href: "/" }, { name: "Industries" }]}
        title="AI for your industry"
        sub="Every sector has its own rules on where data may go, what a wrong answer costs and who must sign off. Each page starts from those rules, then shows what we'd build."
        photo={INDEX_PHOTOS.industries}
        secondary={{ label: "See client case studies", href: "/case-studies" }}
      />

      <Section
        ground="base"
        heading="The sectors we focus on"
        lede="Each card says what sits behind it: client case studies, client MVPs under NDA, prototypes of our own, or none yet. Where we have nothing published in a sector, its page points to the closest work we have done."
      >
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {focus.map((ind, i) => {
            const { cls, wide } = span(i, focus.length);
            return (
              <li key={ind.slug} className={cls || undefined}>
                <IndustryCard ind={ind} featured={wide} />
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        ground="band"
        heading="More sectors, and work that spans them"
        lede="Further sectors, each with its own page, plus three that cut across industries: customer operations, AI automation and consumer apps."
      >
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {more.map((ind, i) => {
            const { cls, wide } = span(i, more.length);
            return (
              <li key={ind.slug} className={cls || undefined}>
                <IndustryCard ind={ind} featured={wide} />
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBlock {...CLOSING.industriesIndex} />
    </>
  );
}
