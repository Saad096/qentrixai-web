import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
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

/** The services an article's topic leads to: where a reader goes next. */
const TOPIC_SERVICES: Record<string, string[]> = {
  "AI decisions": ["inference-engineering", "agentic-ai"],
  "Connecting your systems": ["agentic-ai", "generative-ai"],
  "AI agents": ["agentic-ai", "managed-ai-services"],
  "AI strategy": ["ai-strategy-consulting", "ai-mvp-development"],
  "Document search": ["rag-enterprise-search", "nlp-document-ai"],
  "Phone answering": ["voice-ai", "managed-ai-services"],
  "Running AI": ["cloud-devops-mlops", "managed-ai-services"],
  "First projects": ["ai-mvp-development", "ai-strategy-consulting"],
  "On-site AI": ["edge-ai", "sovereign-ai"],
};

export default async function BlogDetail({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const blog = getBlog(slug);
  if (!blog) notFound();

  const related = services.filter((s) =>
    (TOPIC_SERVICES[blog.category] ?? ["ai-mvp-development"]).includes(s.slug)
  );
  /* Same topic first, then the articles published nearest to this one,
     so each article suggests different neighbors instead of every page
     listing the same three newest. */
  const at = blogs.findIndex((b) => b.slug === blog.slug);
  const others = blogs
    .map((b, i) => ({ b, d: Math.abs(i - at) }))
    .filter(({ b }) => b.slug !== blog.slug)
    .sort((x, y) => Number(y.b.category === blog.category) - Number(x.b.category === blog.category) || x.d - y.d)
    .map(({ b }) => b);
  const more = others.slice(0, 3);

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
              updated: blog.updated,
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
        photoSlug={blog.photo}
        trail={[
          { name: "Home", href: "/" },
          { name: "Insights", href: "/blogs" },
          { name: blog.category },
        ]}
      >
        <p className="mt-6 text-sm text-muted">
          By <span className="font-semibold text-text">QentrixAI Engineering</span>,{" "}
          <time dateTime={blog.date}>{formatDate(blog.date)}</time>, {blog.readingTime}
          {blog.updated && blog.updated !== blog.date && (
            <>
              <br />
              Updated <time dateTime={blog.updated}>{formatDate(blog.updated)}</time>
            </>
          )}
        </p>
      </PageHero>

      <article className="border-t border-[color:var(--color-border)] pb-20 pt-12 md:pt-16">
        <Container>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="max-w-[68ch] lg:col-span-8">
              {/* A paragraph starting "## " is a subheading, and a run of
                  paragraphs starting "1. " is a numbered list (blogs.ts;
                  review round 3, defect 14). */}
              {toBlocks(blog.content).map((block, i) =>
                Array.isArray(block) ? (
                  <ol key={i} className="mt-6 list-decimal space-y-3 pl-6 text-md leading-relaxed text-text-2 marker:font-semibold marker:text-text">
                    {block.map((item) => (
                      <li key={item} className="pl-1">
                        {item}
                      </li>
                    ))}
                  </ol>
                ) : block.startsWith("## ") ? (
                  <h2 key={i} className="mt-12 text-2xl text-text first:mt-0">
                    {block.slice(3)}
                  </h2>
                ) : (
                  <p key={i} className="mt-6 text-md leading-relaxed text-text-2 first:mt-0 first:text-text">
                    {block}
                  </p>
                )
              )}
              {blog.sources && blog.sources.length > 0 && (
                <div className="mt-14 border-t border-[color:var(--color-border)] pt-8">
                  <h2 className="text-lg text-text">Sources</h2>
                  <ul className="mt-4 space-y-3">
                    {blog.sources.map((src) => (
                      <li key={src.url} className="text-base text-text-2">
                        <a
                          href={src.url}
                          className="text-link underline underline-offset-4 hover:no-underline"
                          rel="noopener"
                        >
                          {src.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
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
        <ul className="mt-10 grid gap-4 md:grid-cols-3 md:gap-6">
          {more.map((b) => (
            <li key={b.slug}>
              <Link
                href={`/blogs/${b.slug}`}
                className="group flex h-full flex-col gap-2 rounded-lg bg-bg p-6 shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
              >
                <p className="text-sm font-semibold text-link">{b.category}</p>
                <h3 className="text-xl text-text underline-offset-4 group-hover:underline">{b.title}</h3>
                <p className="mt-auto pt-2 text-sm text-muted">{formatDate(b.date)}, {b.readingTime}</p>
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

/** Groups consecutive "1. " paragraphs into one list; everything else passes through. */
function toBlocks(content: string[]): (string | string[])[] {
  const out: (string | string[])[] = [];
  for (const para of content) {
    if (para.startsWith("1. ")) {
      const last = out[out.length - 1];
      if (Array.isArray(last)) last.push(para.slice(3));
      else out.push([para.slice(3)]);
    } else out.push(para);
  }
  return out;
}
