import Link from "next/link";
import { Scene, SCENES, type SceneKey } from "@/components/art/scenes";
import { Section } from "@/components/ui/Section";
import { SectionCta } from "@/components/ui/SectionCta";
import { formatDate } from "@/lib/utils";
import { allInsights, BLOG_HOST } from "@/lib/insights";

/**
 * The three newest articles, from this site and from blog.qentrix-ai.com.
 * Each card draws the scene for its topic; the subdomain's covers are not
 * reused here.
 */
export function InsightsRow() {
  const latest = allInsights().slice(0, 3);

  return (
    <Section
      heading="Insights from the work"
      lede="Notes on agents, retrieval, voice and running AI in production, written by our engineers."
      ground="base"
    >
      <ul className="mt-11 grid gap-6 md:grid-cols-3">
        {latest.map((post) => {
          const body = (
            <>
              {post.scene in SCENES ? <Scene name={post.scene as SceneKey} /> : null}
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
            "group flex h-full flex-col rounded-md bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3";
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

      <SectionCta href="/blogs">All articles</SectionCta>
    </Section>
  );
}
