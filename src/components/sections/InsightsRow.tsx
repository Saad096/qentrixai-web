import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionCta } from "@/components/ui/SectionCta";
import { formatDate } from "@/lib/utils";
import { allInsights, BLOG_HOST } from "@/lib/insights";

/**
 * The three newest articles, from this site and from blog.qentrix-ai.com.
 * Each card draws the scene for its topic; the subdomain's covers are not
 * reused here.
 */
/** A photograph per topic: the service an article supports, or its own slug. */
const TOPIC_PHOTO: Record<string, string> = {
  "responsible-ai": "architecture-session",
  "rag-enterprise-search": "documents",
  "nlp-document-ai": "documents",
  "sovereign-ai": "datacentre",
  "agentic-ai": "ops-monitoring",
  "inference-engineering": "network",
  "voice-ai": "voice-calls",
  "computer-vision": "vision-camera",
  "edge-ai": "edge-device",
};
const FALLBACK = ["code-desk", "network", "architecture-session"];
export function photoFor(topic: string, i: number) {
  return TOPIC_PHOTO[topic] ?? FALLBACK[i % FALLBACK.length];
}

/** One photo per card: when two articles share a topic, the second takes
 *  the next unused photo, so a row never shows the same image twice. */
function distinctPhotos(topics: string[]) {
  const used = new Set<string>();
  const pool = [...FALLBACK, "product-sprint", "ops-monitoring", "datacentre"];
  return topics.map((t, i) => {
    let slug = photoFor(t, i);
    if (used.has(slug)) slug = pool.find((x) => !used.has(x)) ?? slug;
    used.add(slug);
    return slug;
  });
}

export function InsightsRow() {
  const latest = allInsights().slice(0, 3);
  const photos = distinctPhotos(latest.map((p) => p.scene));

  return (
    <Section
      heading="Recent articles"
      lede="What we've learned from building AI for businesses: what pays, what fails, and what it costs to keep running."
      ground="wash"
    >
      <ul className="mt-11 grid gap-6 md:grid-cols-3">
        {latest.map((post, i) => {
          const body = (
            <>
              <Photo slug={photos[i]} small aspect="aspect-[16/10]" sizes="(min-width: 768px) 30vw, 100vw" decorative />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <span className="text-sm text-muted">
                  {formatDate(post.date)}
                  {post.external ? `, on ${BLOG_HOST}` : post.readingTime ? `, ${post.readingTime}` : ""}
                </span>
                <h3 className="text-xl text-text group-hover:underline group-hover:underline-offset-4">
                  {post.title}
                </h3>
                <p className="text-base text-text-2">{post.summary}</p>
              </div>
            </>
          );
          const cls =
            "group flex h-full flex-col overflow-hidden rounded-lg bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3";
          return (
            <li key={post.key} data-reveal>
              {post.external ? (
                <a href={post.href} className={cls}>
                  {body}
                </a>
              ) : (
                <Link href={post.href} className={cls}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>

      <SectionCta href="/blogs">Read all articles</SectionCta>
    </Section>
  );
}
