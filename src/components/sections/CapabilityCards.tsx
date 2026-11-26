import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { services } from "@/data/services";
import { caseStudies } from "@/data/caseStudies";
import { products } from "@/data/products";
import { SectionCta } from "@/components/ui/SectionCta";

/**
 * Six capability cards, on the pattern the owner supplied from the
 * reference: an icon chip, the capability, two sentences, then a rule and a
 * concrete example under it.
 *
 * The example line is the part that matters and the part that is easy to
 * fake. Each one points at a real case study or a product we operate, and
 * it is resolved from the data by slug -- so a card cannot cite work that
 * has been removed, and the link text is the thing's own name rather than a
 * sentence written about it.
 *
 * Six rather than four, because the previous row carried a bespoke diagram
 * per card and four diagrams was the honest limit of that. These cards lead
 * with type, so the row can be the width of the offer.
 */
const CARDS: { slug: string; example: { kind: "case" | "product"; slug: string } }[] = [
  { slug: "generative-ai", example: { kind: "product", slug: "minutely" } },
  { slug: "agentic-ai", example: { kind: "case", slug: "multi-agent-ai-platform" } },
  { slug: "rag-enterprise-search", example: { kind: "case", slug: "enterprise-document-intelligence" } },
  { slug: "voice-ai", example: { kind: "case", slug: "voice-recruitment-automation" } },
  { slug: "computer-vision", example: { kind: "case", slug: "computer-vision-systems" } },
  { slug: "sovereign-ai", example: { kind: "product", slug: "medaculous" } },
];

export function CapabilityCards() {
  const cards = CARDS.map(({ slug, example }) => {
    const service = services.find((s) => s.slug === slug);
    if (!service) throw new Error(`CapabilityCards: no service "${slug}"`);

    const ex =
      example.kind === "case"
        ? caseStudies.find((c) => c.slug === example.slug) &&
          {
            label: caseStudies.find((c) => c.slug === example.slug)!.title,
            href: `/case-studies/${example.slug}`,
          }
        : products.find((p) => p.slug === example.slug) &&
          {
            label: products.find((p) => p.slug === example.slug)!.name,
            href: `/products/${example.slug}`,
          };
    if (!ex) throw new Error(`CapabilityCards: no example "${example.slug}"`);
    return { service, ex };
  });

  return (
    <Section
      heading="What we build most often"
      lede={`Six of our ${services.length} services. Each one links to work where we used it.`}
      ground="base"
    >
      {/* An index, not a card grid: a title, one sentence, and the proof.
          Two columns of rows read faster than six boxes with icons. */}
      <ul className="mt-12 grid grid-cols-1 border-t border-[color:var(--color-border)] md:grid-cols-2 md:gap-x-12">
        {cards.map(({ service, ex }) => (
          <li
            key={service.slug}
            data-reveal
            className="border-b border-[color:var(--color-border)] py-7"
          >
            <h3 className="text-xl text-text">
              <Link
                href={`/services/${service.slug}`}
                className="underline-offset-4 hover:text-link hover:underline"
              >
                {service.title}
              </Link>
            </h3>
            <p className="mt-2 max-w-measure text-base text-text-2">
              {service.description.split(". ")[0]}.
            </p>
            <p className="mt-3 text-sm text-muted">
              Used in{" "}
              <Link href={ex.href} className="font-semibold text-link underline-offset-4 hover:underline">
                {ex.label}
              </Link>
            </p>
          </li>
        ))}
      </ul>

      <SectionCta href="/services">{`All ${services.length} services`}</SectionCta>
    </Section>
  );
}
