import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { CtaBlock } from "@/components/sections/FaqCta";
import { blogs } from "@/data/blogs";
import { formatDate } from "@/lib/utils";
import { allInsights, BLOG_HOST } from "@/lib/insights";
import { Scene } from "@/components/art/scenes";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI engineering insights: agents, RAG, cost",
  path: "/blogs",
  description:
    "Articles on agentic AI, RAG and hybrid retrieval, voice AI, LLM cost, on-premise models and compliance, written by the QentrixAI engineering team.",
});

export default function BlogsPage() {
  const insights = allInsights();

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
        visual={<Scene name="index-blogs" />}
        lede={
          <>
            Articles on agents, retrieval, voice, cost and running AI in production, from this site
            and from the QentrixAI blog at {BLOG_HOST}.
          </>
        }
      />


      <Section className="rule">
        <ul>
          {insights.map((post) => {
            const inner = (
              <>
                <div className="md:col-span-3">
                  <span className="text-sm text-muted">{formatDate(post.date)}</span>
                  <span className="mt-1 block text-sm text-link">{post.topic}</span>
                </div>
                <div className="md:col-span-9">
                  <h2 className="text-xl text-text group-hover:text-link">{post.title}</h2>
                  <p className="mt-2 max-w-measure text-base text-text-2">{post.summary}</p>
                  <span className="mt-3 block text-sm text-muted">
                    {post.external ? `Read on ${BLOG_HOST}` : post.readingTime}
                  </span>
                </div>
              </>
            );
            const cls = "group grid gap-4 py-8 md:grid-cols-12";
            return (
              <li key={post.key} className="border-t border-[color:var(--color-border)]">
                {post.external ? (
                  <a href={post.href} className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link href={post.href} className={cls}>
                    {inner}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <CtaBlock />
    </>
  );
}
