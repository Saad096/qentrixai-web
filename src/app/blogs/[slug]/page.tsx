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

/** Title and meta per article, from docs/seo-plan.md (2026-11-27). The
    visible H1 stays the article's own (plan, note 3). */
const SEO: Record<string, { title: string; meta: string }> = {
  "jev-typed-decisions-not-text": {
    title: "Why Some AI Should Decide, Not Chat",
    meta: "For many business tasks, AI should return a clear decision, not a paragraph. Why that makes AI more reliable and easier to check.",
  },
  "mcp-how-agents-reach-your-systems": {
    title: "MCP: How AI Agents Connect to Your Systems",
    meta: "The Model Context Protocol is now how AI agents reach your CRM, files and ERP. What it is, what it means for security, and when to use it.",
  },
  "context-engineering-beat-prompting": {
    title: "Context Engineering Beat Prompt Engineering",
    meta: "Good AI answers come from giving the model the right information, not clever wording. What context engineering is and why it matters.",
  },
  "computer-use-agents-narrow-work": {
    title: "Computer-Use AI Agents: Ready for Narrow Work",
    meta: "AI that clicks through software like a person now works for narrow, repeated tasks. Where it helps, where it fails and how to supervise it.",
  },
  "production-ready-ai-not-demos": {
    title: "Why AI Pilots Stall Before Production",
    meta: "Most AI pilots never reach daily use. The usual reasons (data, integration, ownership) and what a pilot needs to survive.",
  },
  "agentic-ai-business-automation": {
    title: "How AI Agents Are Changing Business Automation",
    meta: "What AI agents can now do in day-to-day operations, how they differ from older automation and where people still need to approve.",
  },
  "rag-enterprise-knowledge-search": {
    title: "AI Search for Company Knowledge: What Works",
    meta: "How AI search over your own documents works, why answers go wrong and what makes them trustworthy: sources, permissions and testing.",
  },
  "voice-ai-call-centers": {
    title: "Voice AI for Call Centers and Customer Support",
    meta: "Where AI voice agents work on the phones today, what callers tolerate, how hand-off to staff works and what to measure.",
  },
  "mlops-observability-llm-systems": {
    title: "Monitoring AI Systems After Launch",
    meta: "What to watch once AI is live: answer quality, cost, failures and supplier model changes, and the tools that catch problems early.",
  },
  "build-ai-mvp-safely": {
    title: "How to Run a First AI Project Safely",
    meta: "A first AI project with a fixed scope, real data and a clear test of success. Steps, risks and what to own at the end.",
  },
  "ai-product-roadmap-startups": {
    title: "An AI Roadmap: From First Idea to Daily Use",
    meta: "How to sequence AI work: pick the first use case, prove it, then scale. A roadmap any business can adapt.",
  },
  "edge-ai-when-cloud-isnt-enough": {
    title: "Edge AI: When the Cloud Isn't Enough",
    meta: "When AI should run on devices or on-site servers instead of the cloud: speed, privacy, connectivity and cost compared.",
  },
};

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) return buildMetadata({ title: "Article not found", path: `/blogs/${slug}` });
  return buildMetadata({
    title: SEO[blog.slug]?.title ?? blog.title,
    description: SEO[blog.slug]?.meta ?? blog.excerpt,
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
                  <h2 className="text-lg text-text">Facing this in your business?</h2>
                  <p className="mt-2 text-base text-text-2">
                    Tell us about it on a 30-minute call. We&rsquo;ll say how we&rsquo;d approach
                    it, and roughly what it would cost and how long it would take.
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

      <Section heading="More articles" ground="band">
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
