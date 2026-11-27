import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { blogs, getBlog } from "@/data/blogs";
import { services } from "@/data/services";
import { formatDate } from "@/lib/utils";
import { PRIMARY_CTA } from "@/data/navigation";
import { buildMetadata, articleJsonLd, breadcrumbJsonLd } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams() {
  return blogs.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return buildMetadata({ title: "Article not found", path: `/blogs/${slug}` });
  return buildMetadata({
    title: blog.title,
    description: blog.excerpt,
    path: `/blogs/${blog.slug}`,
    type: "article",
    publishedTime: blog.date,
    image: blog.cover || undefined,
  });
}

/** Header photo per article. Same choices as the /blogs index, so the card
    and the article it opens show the same picture. */
const POST_PHOTO: Record<string, string> = {
  "jev-typed-decisions-not-text": "network",
  "mcp-how-agents-reach-your-systems": "architecture-session",
  "context-engineering-beat-prompting": "code-desk",
  "computer-use-agents-narrow-work": "ind-enterprise-it-and-workforce",
  "production-ready-ai-not-demos": "ops-monitoring",
  "agentic-ai-business-automation": "ind-ai-automation",
  "rag-enterprise-knowledge-search": "documents",
  "voice-ai-call-centers": "voice-calls",
  "mlops-observability-llm-systems": "datacentre",
  "build-ai-mvp-safely": "product-sprint",
  "ai-product-roadmap-startups": "ind-saas-and-platform",
  "edge-ai-when-cloud-isnt-enough": "edge-device",
};

/** The services an article's topic leads to: where a reader goes next. */
const TOPIC_SERVICES: Record<string, string[]> = {
  Inference: ["inference-engineering", "sovereign-ai"],
  MCP: ["agentic-ai", "generative-ai"],
  "Agentic AI": ["agentic-ai", "managed-ai-services"],
  "AI Strategy": ["ai-strategy-consulting", "ai-mvp-development"],
  RAG: ["rag-enterprise-search", "nlp-document-ai"],
  "Voice AI": ["voice-ai", "managed-ai-services"],
  MLOps: ["cloud-devops-mlops", "responsible-ai"],
  Product: ["ai-mvp-development", "ai-saas-and-mobile"],
  Strategy: ["ai-strategy-consulting", "ai-mvp-development"],
  "Edge AI": ["edge-ai", "computer-vision"],
};

export default async function BlogDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const related = services.filter((s) =>
    (TOPIC_SERVICES[blog.category] ?? ["ai-mvp-development"]).includes(s.slug)
  );
  const others = blogs.filter((b) => b.slug !== blog.slug);
  const more = [
    ...others.filter((b) => b.category === blog.category),
    ...others.filter((b) => b.category !== blog.category),
  ].slice(0, 3);

  return (
    <>
      <script id="ld-article"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            articleJsonLd({
              title: blog.title,
              excerpt: blog.excerpt,
              slug: blog.slug,
              date: blog.date,
              /* blogs.ts has no `updated` field yet; read it if one appears. */
              updated: (blog as { updated?: string }).updated,
              image: blog.cover || undefined,
            })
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
              { name: blog.title, path: `/blogs/${blog.slug}` },
            ])
          ),
        }}
      />

      {/* The supplied covers carry a person's name baked into the image and
          the site names no people, so the header uses a licensed photo. The
          cover stays the og:image. */}
      <PageHero
        size="md"
        title={blog.title}
        lede={blog.excerpt}
        photoSlug={POST_PHOTO[blog.slug] ?? "code-desk"}
        trail={[
          { name: "Home", href: "/" },
          { name: "Insights", href: "/blogs" },
          { name: blog.category },
        ]}
      >
        <p className="mt-6 text-sm text-muted">
          By <span className="font-semibold text-text">QentrixAI Engineering</span>,{" "}
          <time dateTime={blog.date}>{formatDate(blog.date)}</time>, {blog.readingTime}
        </p>
      </PageHero>

      <article className="border-t border-[color:var(--color-border)] pb-20 pt-12 md:pt-16">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="max-w-[68ch] space-y-6 lg:col-span-8">
              {blog.content.map((para, i) => (
                <p key={i} className="text-md leading-relaxed text-text-2 first:text-text">
                  {para}
                </p>
              ))}
            </div>

            {/* Where to go next, beside the text on desktop and after it on
                a phone. Sticky, so it is there when the reader finishes. */}
            <aside className="lg:col-span-4">
              <div className="space-y-6 lg:sticky lg:top-28">
                {related.length > 0 && (
                  <div className="rounded-lg bg-surface p-6 shadow-1">
                    <h2 className="text-lg text-text">Related services</h2>
                    <ul className="mt-3">
                      {related.map((s) => (
                        <li key={s.slug} className="border-t border-[color:var(--color-border)] first:border-t-0">
                          <Link
                            href={`/services/${s.slug}`}
                            className="group flex min-h-[44px] flex-col justify-center py-3"
                          >
                            <span className="font-semibold text-link underline-offset-4 group-hover:underline">
                              {s.title}
                            </span>
                            <span className="mt-1 text-sm text-text-2">{s.short}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="on-petrol rounded-lg p-6">
                  <h2 className="text-lg text-text">Working on something like this?</h2>
                  <p className="mt-2 text-base text-text-2">
                    Bring the problem to a 30-minute call. We&rsquo;ll tell you how we&rsquo;d
                    approach it and what it would take.
                  </p>
                  <Button href={PRIMARY_CTA.href} className="mt-5 w-full">
                    {PRIMARY_CTA.label}
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>

      <Section heading="More from Insights" ground="band">
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {more.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/blogs/${b.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
              >
                <Photo
                  slug={POST_PHOTO[b.slug] ?? "code-desk"}
                  small
                  aspect="aspect-[16/9]"
                  sizes="(min-width: 768px) 30vw, 100vw"
                  decorative
                />
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <p className="text-sm font-semibold text-link">{b.category}</p>
                  <h3 className="text-xl text-text underline-offset-4 group-hover:underline">{b.title}</h3>
                  <p className="mt-auto pt-2 text-sm text-muted">{formatDate(b.date)}, {b.readingTime}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex">
          <Button href="/blogs" variant="secondary">
            All articles
          </Button>
        </div>
      </Section>

    </>
  );
}
