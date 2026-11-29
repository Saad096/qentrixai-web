import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import type { MetadataRoute } from "next";
import { publicEnv } from "@/lib/env";
import { blogs } from "@/data/blogs";
import { services } from "@/data/services";
import { products } from "@/data/products";
import { caseStudies } from "@/data/caseStudies";
import { industries } from "@/data/industries";

/**
 * The old sitemap listed 11 static routes and the blog. It omitted every
 * detail page -- 29 pages of written content that were never rendered.
 *
 * Diffing the built route list against this one is the check worth
 * repeating whenever a route is added: a page missing from here is a page
 * that only gets found by following a link to it.
 *
 * /team is the one built route deliberately left out. It is a redirect to
 * the home page -- the member profiles are hidden on purpose -- so listing
 * it would offer a crawler a URL that never resolves to its own content,
 * and it would compete with / for the same title and description. It was
 * briefly added here on the strength of that route diff alone, which is
 * the mistake this note exists to prevent: check what a route does before
 * listing it, not just that it exists.
 */

/**
 * lastmod (audit M-07). It was `new Date()` on every URL, so every build
 * claimed every page had just changed and crawlers learn to ignore a
 * lastmod that always says "now".
 *
 * Each route now takes the newest git commit date among the source files
 * that render it (the page file plus the data files behind it). This runs
 * once, at build time; the sitemap is static.
 *
 * Fallbacks, so a build never fails on this:
 *  - git missing or erroring        -> RELEASE_DATE
 *  - file never committed           -> RELEASE_DATE
 *  - shallow clone (Vercel clones with limited depth): the oldest commit in
 *    the clone shows every older file as "added" on that commit's date,
 *    which would be a false lastmod. A date equal to the shallow boundary
 *    is treated as unknown -> RELEASE_DATE.
 *
 * Granularity is per file, not per item: all 21 services share
 * services.ts, so an edit to one service moves the date of all of them.
 * Per-item precision would need an `updated` field in the data.
 */
const RELEASE_DATE = new Date("2026-11-27T00:00:00Z");

function git(args: string[]): string {
  try {
    return execFileSync("git", args, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
      timeout: 5000,
    }).trim();
  } catch {
    return "";
  }
}

const shallowBoundary = (() => {
  if (git(["rev-parse", "--is-shallow-repository"]) !== "true") return "";
  const dates = git(["log", "--format=%cI"]).split("\n").filter(Boolean);
  return dates[dates.length - 1] ?? "";
})();

const fileDates = new Map<string, Date | null>();

function fileDate(file: string): Date | null {
  if (fileDates.has(file)) return fileDates.get(file)!;
  let d: Date | null = null;
  if (existsSync(file)) {
    const iso = git(["log", "-1", "--format=%cI", "--", file]);
    if (iso && iso !== shallowBoundary) {
      const parsed = new Date(iso);
      if (!Number.isNaN(parsed.getTime())) d = parsed;
    }
  }
  fileDates.set(file, d);
  return d;
}

/** Newest commit date across the files, or the release date. */
function lastMod(files: string[]): Date {
  const dates = files.map(fileDate).filter((d): d is Date => d !== null);
  if (!dates.length) return RELEASE_DATE;
  return new Date(Math.max(...dates.map((d) => d.getTime())));
}

const page = (route: string) => (route ? `src/app${route}/page.tsx` : "src/app/page.tsx");

/* Data files behind each static route, beyond its own page.tsx. */
const STATIC_SOURCES: Record<string, string[]> = {
  "": ["src/data/company.ts", "src/data/faqs.ts"],
  "/services": ["src/data/services.ts"],
  "/products": ["src/data/products.ts"],
  "/case-studies": ["src/data/caseStudies.ts"],
  "/industries": ["src/data/industries.ts"],
  "/about": ["src/data/company.ts"],
  "/blogs": ["src/data/blogs.ts"],
  "/careers": [],
  "/contact": [],
  "/book": ["src/components/booking/BookingCalendar.tsx"],
  "/privacy": [],
  "/terms": [],
  "/ai-governance": [],
};

export default function sitemap(): MetadataRoute.Sitemap {
  const base = publicEnv.siteUrl.replace(/\/$/, "");

  const statics: MetadataRoute.Sitemap = Object.entries(STATIC_SOURCES).map(
    ([path, sources]) => ({
      url: `${base}${path}`,
      lastModified: lastMod([page(path), ...sources]),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })
  );

  const detail = (
    prefix: string,
    slugs: string[],
    sources: string[],
    priority: number
  ): MetadataRoute.Sitemap =>
    slugs.map((slug) => {
      /* A slug with its own route folder (e.g. /services/sovereign-ai)
         is rendered by that page, not the [slug] template. */
      const own = `src/app${prefix}/${slug}/page.tsx`;
      const template = `src/app${prefix}/[slug]/page.tsx`;
      return {
        url: `${base}${prefix}/${slug}`,
        lastModified: lastMod([existsSync(own) ? own : template, ...sources]),
        changeFrequency: "monthly" as const,
        priority,
      };
    });

  return [
    ...statics,
    ...detail(
      "/services",
      services.map((s) => s.slug),
      ["src/data/services.ts", "src/data/serviceDetail.ts"],
      0.6
    ),
    ...detail(
      "/case-studies",
      caseStudies.map((c) => c.slug),
      ["src/data/caseStudies.ts", "src/data/caseStudyDetail.ts"],
      0.6
    ),
    ...detail("/products", products.map((p) => p.slug), ["src/data/products.ts"], 0.6),
    ...detail(
      "/industries",
      industries.map((i) => i.slug),
      ["src/data/industries.ts", "src/data/industryDetail.ts"],
      0.6
    ),
    ...blogs.map((b) => ({
      url: `${base}/blogs/${b.slug}`,
      lastModified: new Date((b as { updated?: string }).updated ?? b.date),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
