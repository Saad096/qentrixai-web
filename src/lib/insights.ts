/**
 * One list of everything we've written: articles on this site (/blogs) and
 * articles on blog.qentrix-ai.com. Newest first. External items link out to
 * their canonical URL on the subdomain.
 */
import { blogs } from "@/data/blogs";
import { externalPosts, BLOG_HOST } from "@/data/externalPosts";
import { services } from "@/data/services";

export type Insight = {
  key: string;
  title: string;
  date: string;
  summary: string;
  href: string;
  external: boolean;
  /** A topic label: the post's category, or the service it supports. */
  topic: string;
  readingTime?: string;
  /** Scene to draw for the card: the post's own, or its service's. */
  scene: string;
};

export function allInsights(): Insight[] {
  const local: Insight[] = blogs.map((b) => ({
    key: `local:${b.slug}`,
    title: b.title,
    date: b.date,
    summary: b.excerpt,
    href: `/blogs/${b.slug}`,
    external: false,
    topic: b.category,
    readingTime: b.readingTime,
    scene: b.slug,
  }));
  const remote: Insight[] = externalPosts.map((p) => ({
    key: `blog:${p.slug}`,
    title: p.title,
    date: p.date,
    summary: p.summary,
    href: p.url,
    external: true,
    topic: services.find((s) => s.slug === p.service)?.title ?? "Engineering",
    scene: p.service,
  }));
  return [...local, ...remote].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export { BLOG_HOST };
