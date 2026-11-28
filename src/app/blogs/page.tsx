import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { CtaBlock, CLOSING } from "@/components/sections/FaqCta";
import { blogs } from "@/data/blogs";
import { formatDate } from "@/lib/utils";
import { allInsights, blogInsights, BLOG_HOST, type Insight } from "@/lib/insights";
import { buildMetadata, breadcrumbJsonLd, itemListJsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "AI Insights for Business Owners",
  path: "/blogs",
  description:
    "Plain-English articles on putting AI to work in an established business: what pays, what fails, what it costs and what the law requires.",
});

/** Each site article carries its own photo (blogs.ts), so none repeats here. */
const photoOf = (p: Insight) => blogs.find((b) => `local:${b.slug}` === p.key)?.photo;

export default function BlogsPage() {
  /* Articles on this site come first, newest first, led by the newest one
     large. The pieces on blog.qentrix-ai.com follow in their own compact
     section, so the two are never mixed or compared by date. */
  const local = allInsights();
  const external = blogInsights();
  const [featured, ...rest] = local;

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
        lede="What we've learned from building AI for businesses: what pays, what fails, what it costs to run, and what the law asks of you. Written in plain English by the people who build it."
      >
        <p className="mt-3 text-sm text-muted">
          {local.length} articles here, and {external.length} technical pieces for IT teams on our blog.
        </p>
      </PageHero>

      {/* The newest article, large. Photo left, the argument right. */}
      <section className="pb-6">
        <Container>
          <Link
            href={featured.href}
            className="group grid overflow-hidden rounded-lg bg-surface shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3 lg:grid-cols-12"
          >
            <Photo
              slug={photoOf(featured) ?? "network"}
              aspect="aspect-[16/10]"
              priority
              sizes="(min-width: 1024px) 56vw, 100vw"
              className="lg:col-span-7"
              decorative
            />
            <div className="flex flex-col justify-center gap-4 p-6 md:p-10 lg:col-span-5">
              <p className="text-sm font-semibold text-link">Newest article, {featured.topic}</p>
              <h2 className="text-2xl text-text underline-offset-4 group-hover:underline">{featured.title}</h2>
              <p className="max-w-measure text-md text-text-2">{featured.summary}</p>
              <p className="text-sm text-muted">
                {formatDate(featured.date)}, by QentrixAI Engineering
              </p>
              <span className="mt-2 inline-flex min-h-[46px] w-fit items-center rounded-sm bg-brand px-5 font-semibold text-on-brand transition-colors duration-[var(--motion-fast)] group-hover:bg-link">
                Read the article
              </span>
            </div>
          </Link>
        </Container>
      </section>

      <Section heading="More articles, newest first" className="!pt-14 md:!pt-20">
        <PostGrid posts={rest} />
      </Section>

      {external.length > 0 && (
        <Section
          ground="band"
          heading="On our blog (written for IT teams)"
          lede={`Longer, more technical pieces on ${BLOG_HOST}, for the IT teams our clients work with. Each line says what the piece covers; the title it was published under is beneath. Each opens on the blog.`}
        >
          <BlogList posts={external} />
        </Section>
      )}

      <CtaBlock {...CLOSING.articles} />
    </>
  );
}

/** On phones: a small photo beside the title. From md: a card with the summary. */
function PostGrid({ posts }: { posts: Insight[] }) {
  return (
    <ul className="mt-8 grid gap-3 md:mt-10 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
      {posts.map((post) => (
        <li key={post.key}>
          <Link
            href={post.href}
            className="group flex h-full gap-4 overflow-hidden rounded-lg bg-surface p-3 shadow-1 transition-shadow duration-[var(--motion-fast)] hover:shadow-3 md:flex-col md:gap-0 md:p-0"
          >
            <Photo
              slug={photoOf(post) ?? "code-desk"}
              small
              aspect="aspect-square md:aspect-[16/9]"
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 80px"
              className="w-20 shrink-0 self-start rounded-sm md:w-full md:rounded-none"
              decorative
            />
            <div className="flex min-w-0 flex-1 flex-col gap-1 md:gap-3 md:p-6">
              <p className="hidden text-sm font-semibold text-link md:block">{post.topic}</p>
              <h3 className="text-lg text-text underline-offset-4 group-hover:underline md:text-xl">{post.title}</h3>
              <p className="hidden text-base text-text-2 md:line-clamp-3">{post.summary}</p>
              <p className="text-sm text-muted md:mt-auto md:pt-2">
                {formatDate(post.date)}, {post.readingTime}
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Off-site posts: a compact list, text only. Plain line first, published title second. */
function BlogList({ posts }: { posts: Insight[] }) {
  return (
    <ul className="mt-8 grid border-t border-[color:var(--color-border)] md:mt-10 lg:grid-cols-2 lg:gap-x-10">
      {posts.map((post) => (
        <li key={post.key} className="border-b border-[color:var(--color-border)]">
          <a href={post.href} className="group block py-4">
            <span className="block text-lg font-semibold text-text underline-offset-4 group-hover:text-link group-hover:underline">
              {post.plainTitle ?? post.title}
            </span>
            {post.plainTitle && (
              <span className="mt-1 block text-sm text-text-2">Published as &ldquo;{post.title}&rdquo;</span>
            )}
            {post.note && <span className="mt-1 block text-sm text-text-2">{post.note}</span>}
            <span className="mt-1 flex items-center gap-1.5 text-sm text-muted">
              {formatDate(post.date)}, on our blog
              <ExternalLink aria-hidden="true" className="size-3.5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
