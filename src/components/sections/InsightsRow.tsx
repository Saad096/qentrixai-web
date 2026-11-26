import Image from "next/image";
import { Scene, SCENES, type SceneKey } from "@/components/art/scenes";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { blogs } from "@/data/blogs";
import { BLOG_ART } from "@/data/illustrations";
import { Illustration } from "@/components/ui/Illustration";
import { formatDate } from "@/lib/utils";
import { SectionCta } from "@/components/ui/SectionCta";

/**
 * Cover art for a post.
 *
 * Order of preference: a real `cover` on the post, then the unDraw
 * illustration mapped to its slug, then the generated gradient panel.
 *
 * The gradient panels stay as the last resort. They are what a post with no
 * art mapped to it gets, and they are still the right answer there -- but
 * three of them side by side said nothing about the writing, which is what
 * the illustrations fix.
 */
type Art = { a: string; b: string };

/**
 * Two radial stops per category, as raw token references so the alpha can go
 * high enough to actually read. The first attempt used Tailwind gradient
 * utilities at 20-35% alpha, which on the light theme washed out to pale
 * rectangles that looked like images that had failed to load.
 */
const CATEGORY_ART: Record<string, Art> = {
  MCP: { a: "var(--color-brand)", b: "var(--color-accent)" },
  "Agentic AI": { a: "var(--color-accent)", b: "var(--color-brand)" },
  RAG: { a: "var(--color-brand)", b: "var(--color-info)" },
  "Voice AI": { a: "var(--color-danger)", b: "var(--color-brand)" },
  MLOps: { a: "var(--color-info)", b: "var(--color-accent)" },
  "AI Strategy": { a: "var(--color-accent)", b: "var(--color-brand)" },
  Product: { a: "var(--color-info)", b: "var(--color-brand)" },
};
const DEFAULT_ART: Art = { a: "var(--color-brand)", b: "var(--color-accent)" };

/** A mesh of two offset radials over a deep base, plus the grain overlay. */
function artStyle({ a, b }: Art) {
  return {
    backgroundColor: "rgb(var(--color-surface-2))",
    backgroundImage: [
      `radial-gradient(75% 85% at 18% 12%, rgb(${a} / 0.85), transparent 68%)`,
      `radial-gradient(70% 80% at 88% 78%, rgb(${b} / 0.75), transparent 66%)`,
      `linear-gradient(140deg, rgb(${a} / 0.30), rgb(${b} / 0.18))`,
    ].join(", "),
  };
}

export function InsightsRow() {
  const latest = [...blogs].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 3);

  return (
    <Section heading="Insights from the work" lede="Notes on agents, retrieval, voice and running AI in production, written by our engineers." ground="base">
      <ul className="mt-11 grid gap-5 md:grid-cols-3">
        {latest.map((post, i) => (
          <Card as="li" key={post.slug} interactive className="overflow-hidden">
            <div data-reveal data-reveal-delay={i * 70} className="h-full">
              <Link href={`/blogs/${post.slug}`} className="flex h-full flex-col">
                {post.slug in SCENES ? (
                  <Scene name={post.slug as SceneKey} />
                ) : post.cover ? (
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-2">
                    <Image
                      src={post.cover}
                      alt=""
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : BLOG_ART[post.slug] ? (
                  <div className="relative">
                    <Illustration src={BLOG_ART[post.slug]} sizes="(min-width: 768px) 33vw, 100vw" />
                    {/* Solid, not a 45% black scrim. Over a photograph a translucent
                        chip has whatever contrast the photograph happens to
                        give it -- measured at 1.13:1 against a light frame. */}
                    <span className="absolute bottom-3 left-3 rounded-full bg-surface px-3 py-1 font-data text-xs text-text shadow-1">
                      {post.category}
                    </span>
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="grain relative flex aspect-[16/9] w-full items-end p-5"
                    style={artStyle(CATEGORY_ART[post.category] ?? DEFAULT_ART)}
                  >
                    <span className="rounded-full bg-black/35 px-2.5 py-1 font-data text-xs text-white backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>
                )}

                <div className="flex flex-1 flex-col gap-3 p-7">
                  <span className="font-data text-xs text-muted">
                    {formatDate(post.date)}, {post.readingTime}
                  </span>
                  <h3 className="text-lg font-semibold text-text">{post.title}</h3>
                  <p className="text-base text-text-2">{post.excerpt}</p>
                </div>
              </Link>
            </div>
          </Card>
        ))}
      </ul>

      <SectionCta href="/blogs">All articles</SectionCta>
    </Section>
  );
}
