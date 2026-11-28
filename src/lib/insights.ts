/**
 * Articles, in two lists that are never mixed:
 *
 * - allInsights(): the articles on this site (/blogs/...), newest first.
 *   Written for owners and senior managers. The home row, the related-article
 *   lists on service and industry pages, and the top of /blogs use only these.
 * - blogInsights(): the more technical pieces on blog.qentrix-ai.com, newest
 *   first. Only /blogs lists them, in their own section after the site's
 *   articles. They link out to their canonical URL on the subdomain.
 */
import { blogs } from "@/data/blogs";
import { externalPosts, BLOG_HOST } from "@/data/externalPosts";
import { services } from "@/data/services";
import { BLOG_SERVICE } from "@/components/sections/service/serviceCopy";

export type Insight = {
  key: string;
  title: string;
  /** Off-site posts only: the plain-English line shown before the published title. */
  plainTitle?: string;
  /** Off-site posts only: a caveat on the published title. */
  note?: string;
  date: string;
  summary: string;
  href: string;
  external: boolean;
  /** A topic label: the post's category, or the service it supports. */
  topic: string;
  readingTime?: string;
  /** On-site: the article's slug. Off-site: the slug of the service it supports. */
  scene: string;
};

const newestFirst = (a: Insight, b: Insight) => (a.date < b.date ? 1 : -1);

/** The articles on this site, newest first. Never includes off-site posts. */
export function allInsights(): Insight[] {
  return blogs
    .map((b) => ({
      key: `local:${b.slug}`,
      title: b.title,
      date: b.date,
      summary: b.excerpt,
      href: `/blogs/${b.slug}`,
      external: false,
      topic: b.category,
      readingTime: b.readingTime,
      scene: b.slug,
    }))
    .sort(newestFirst);
}

/** The posts on blog.qentrix-ai.com, newest first. For /blogs only. */
export function blogInsights(): Insight[] {
  return externalPosts
    .map((p) => ({
      key: `blog:${p.slug}`,
      title: p.title,
      plainTitle: p.plainTitle,
      note: p.note,
      date: p.date,
      summary: p.summary,
      href: p.url,
      external: true,
      topic: services.find((s) => s.slug === p.service)?.title ?? "Engineering",
      scene: p.service,
    }))
    .sort(newestFirst);
}

/**
 * On-site articles that support any of the given services, newest first.
 * For the "Articles" column of related lists on service and industry pages.
 */
export function relatedInsights(serviceSlugs: string[], limit = 3): Insight[] {
  return allInsights()
    .filter((p) => serviceSlugs.includes(BLOG_SERVICE[p.scene] ?? ""))
    .slice(0, limit);
}

export { BLOG_HOST };
