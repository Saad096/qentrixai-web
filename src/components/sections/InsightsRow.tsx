import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { SectionCta } from "@/components/ui/SectionCta";
import { formatDate } from "@/lib/utils";
import { allInsights } from "@/lib/insights";

/**
 * The three newest articles on this site, as text cards. Only on-site
 * articles: the more technical pieces on blog.qentrix-ai.com stay on /blogs.
 * No photos, so the stock set isn't repeated outside the article pages.
 */
export function InsightsRow() {
  const latest = allInsights().slice(0, 3);

  return (
    <Section
      heading="Recent articles"
      lede="What we've learned from building AI for businesses: what pays, what fails, and what it costs to keep running."
      ground="wash"
    >
      <ul className="mt-11 grid gap-4 md:grid-cols-3 md:gap-6">
        {latest.map((post) => (
          <li key={post.key} data-reveal>
            <Link
              href={post.href}
              className="group flex h-full flex-col gap-3 rounded-lg bg-surface p-6 shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3"
            >
              <span className="text-sm text-muted">
                {formatDate(post.date)}
                {post.readingTime ? `, ${post.readingTime}` : ""}
              </span>
              <h3 className="text-xl text-text group-hover:underline group-hover:underline-offset-4">
                {post.title}
              </h3>
              <p className="text-base text-text-2">{post.summary}</p>
            </Link>
          </li>
        ))}
      </ul>

      <SectionCta href="/blogs">Read all articles</SectionCta>
    </Section>
  );
}
