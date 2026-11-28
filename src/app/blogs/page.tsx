import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { photoFor } from "@/components/sections/InsightsRow";
import { blogs } from "@/data/blogs";
import { formatDate } from "@/lib/utils";
import { allInsights, BLOG_HOST, type Insight } from "@/lib/insights";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Insights for Business Owners",
  path: "/blogs",
  description:
    "Plain-English articles on putting AI to work in an established business: what pays, what fails, what it costs and what the law requires.",
});

/**
 * A photograph per card. Site articles carry their own (blogs.ts `photo`);
 * subdomain articles are keyed here by slug. Anything unlisted falls back
 * to the topic photo the homepage row uses.
 */
const EXTERNAL_PHOTO: Record<string, string> = {
  "human-in-the-loop": "ind-professional-services",
  "hybrid-retrieval": "documents",
  "elastic-vs-opensearch": "ops-monitoring",
  "zero-data-retention": "ind-regulated-industries",
  "crm-ai-integration": "ind-sales-and-revenue",
  "llm-cost-optimization": "network",
  "bank-statement-parsing": "ind-financial-services",
  "on-premise-llm": "datacentre",
  "call-recording-compliance": "ind-customer-operations",
  "hipaa-compliant-ai": "ind-healthcare",
  "contract-review-automation": "ind-legal-tech",
};
const slugOf = (p: Insight) => p.key.replace(/^(local|blog):/, "");
const photoOf = (p: Insight, i: number) =>
  (p.external ? EXTERNAL_PHOTO[slugOf(p)] : blogs.find((b) => b.slug === slugOf(p))?.photo) ?? photoFor(p.scene, i);

/** Opens an on-site article with Link, a subdomain article with <a>. */
function PostLink({ post, className, children }: { post: Insight; className: string; children: React.ReactNode }) {
  return post.external ? (
    <a href={post.href} className={className}>
      {children}
    </a>
  ) : (
    <Link href={post.href} className={className}>
      {children}
    </Link>
  );
}

function Where({ post }: { post: Insight }) {
  return post.external ? (
    <span className="inline-flex items-center gap-1.5 rounded-sm bg-surface-2 px-2 py-0.5 text-sm text-text-2">
      <ExternalLink aria-hidden="true" className="size-3.5" />
      On our blog
    </span>
  ) : (
    <span className="text-sm text-muted">{post.readingTime}</span>
  );
}

export default function BlogsPage() {
  const insights = allInsights();
  /* Articles on this site come first, newest first, led by the newest one
     large. The pieces on blog.qentrix-ai.com follow in their own section,
     with their published titles, so a reader can tell the two apart. */
  const local = insights.filter((p) => !p.external);
  const external = insights.filter((p) => p.external);
  const featured = local[0] ?? insights[0];
  const rest = local.filter((p) => p.key !== featured.key);

  return (
    <>
      <script
        id="ld-itemlist"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            itemListJsonLd("Insights", blogs.map((b) => ({ name: b.title, path: `/blogs/${b.slug}` })))
          ),
        }}
      />
      <script id="ld-breadcrumb"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/blogs" },
            ])
          ),
        }}
      />

      <PageHero
        title="Insights"
        lede="What we've learned from building AI for businesses: what pays, what fails, what it costs to run, and what the law asks of you. Written in plain English by the people who build it."
      >
        <p className="mt-3 text-sm text-muted">
          {local.length} articles here, and {external.length} more detailed pieces on our blog.
        </p>
      </PageHero>

      {/* The newest article, large. Photo left, the argument right. */}
      <section className="pb-6">
        <Container>
          <PostLink
            post={featured}
            className="group grid overflow-hidden rounded-lg bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3 lg:grid-cols-12"
          >
            <Photo
              slug={photoOf(featured, 0)}
              aspect="aspect-[16/10]"
              priority
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="lg:col-span-7"
              decorative
            />
            <div className="flex flex-col justify-center gap-4 p-6 md:p-10 lg:col-span-5">
              <p className="text-sm font-semibold text-link">Latest, {featured.topic}</p>
              <h2 className="text-2xl text-text underline-offset-4 group-hover:underline">{featured.title}</h2>
              <p className="max-w-measure text-md text-text-2">{featured.summary}</p>
              <p className="text-sm text-muted">
                {formatDate(featured.date)}, by QentrixAI Engineering
              </p>
              <span className="mt-2 inline-flex min-h-[46px] w-fit items-center rounded-sm bg-brand px-5 font-semibold text-on-brand transition-colors duration-[var(--motion-fast)] group-hover:bg-link">
                Read the article
              </span>
            </div>
          </PostLink>
        </Container>
      </section>

      <Section heading="More articles, newest first" className="!pt-14 md:!pt-20">
        <PostGrid posts={rest} offset={1} />
      </Section>

      {external.length > 0 && (
        <Section
          ground="band"
          heading="On our blog"
          lede={`Longer, more technical pieces published on ${BLOG_HOST}, several of them written for the IT teams our clients work with. Each opens on the blog.`}
        >
          <PostGrid posts={external} offset={rest.length + 1} />
        </Section>
      )}

      <CtaBlock {...CLOSING.articles} />
    </>
  );
}

function PostGrid({ posts, offset }: { posts: Insight[]; offset: number }) {
  return (
    <ul className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {posts.map((post, i) => (
        <li key={post.key}>
          <PostLink
            post={post}
            className="group flex h-full flex-col overflow-hidden rounded-lg bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
          >
            <Photo
              slug={photoOf(post, i + offset)}
              small
              aspect="aspect-[16/9]"
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
              decorative
            />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="text-sm font-semibold text-link">{post.topic}</p>
              <h3 className="text-xl text-text underline-offset-4 group-hover:underline">{post.title}</h3>
              <p className="line-clamp-3 text-base text-text-2">{post.summary}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-2">
                <span className="text-sm text-muted">{formatDate(post.date)}</span>
                <Where post={post} />
              </div>
            </div>
          </PostLink>
        </li>
      ))}
    </ul>
  );
}
