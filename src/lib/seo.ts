import type { Metadata } from "next";
import { publicEnv } from "./env";

/**
 * Kiln (2026-09 revamp). Titles are outcome-shaped, never `<Noun> | QentrixAI`.
 * Structured data covers Organization, WebSite, Service, FAQPage, Article,
 * Product and BreadcrumbList — the previous site emitted Organization alone.
 */

/* Written to length (155 characters) so clamp() never has to touch it. */
const defaultDescription =
  "QentrixAI is an AI product studio. We build agentic AI, RAG and voice AI systems for production, then hand over the code, the eval harness and the runbook.";

/* The home title carries the category, not a slogan: "AI product studio"
   plus the three capabilities people search for. 56 characters. */
const defaultTitle = "QentrixAI \u2014 AI product studio: agentic AI, RAG, voice AI";

/**
 * Entity facts, owner-confirmed 2026-11-27. Stated once here and read by
 * the Organization node, the /about AboutPage node and (by hand) llms.txt.
 * qentrixai.com -- no hyphen -- is a different company selling an AI
 * search-visibility SaaS; the disambiguating line exists because of it.
 */
export const entity = {
  legalName: "Qentrix, Inc.",
  alternateName: ["QentrixAI", "Qentrix Inc"],
  foundingDate: "2026",
  disambiguatingDescription:
    "QentrixAI (qentrix-ai.com, with a hyphen) is an AI product studio and the trading name of Qentrix, Inc., incorporated in 2026, with a registered office in Wilmington, Delaware and an engineering hub in Lahore, Pakistan. It is not affiliated with qentrixai.com.",
};

export const defaultKeywords = [
  "AI product studio",
  "agentic AI development",
  "RAG development company",
  "voice AI development",
  "LLM application development",
  "AI MVP development",
  "MLOps and LLM observability",
  "computer vision development",
  "edge AI development",
  "responsible AI consulting",
  "AI consulting Pakistan",
  "QentrixAI",
];

const base = () => publicEnv.siteUrl.replace(/\/$/, "");
const abs = (path = "/") => `${base()}${path.startsWith("/") ? path : `/${path}`}`;

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
};

/**
 * Google renders roughly 60 characters of a title and 160 of a description,
 * and cuts the rest mid-word. Most of our descriptions come from data
 * fields written to be read on the page -- an industry `intro` is three
 * sentences, an article `excerpt` is two -- so they arrive here well over
 * the limit. Measured before this: 330 characters on one industry page.
 *
 * Clamping centrally means every one of the seventy-odd routes is covered
 * and a new data field cannot quietly reintroduce the problem. It trims at
 * a word boundary, never mid-word, and only when it has to.
 *
 * Audit M-04: 32 of 78 descriptions ended in "\u2026". Ending on a full
 * sentence reads as written rather than cut, so that is tried first: the
 * last sentence end inside the budget wins, provided it keeps at least
 * 40% of it, because a short complete sentence beats a long cut one.
 * Only when no sentence fits does it fall back to a word boundary and an
 * ellipsis. The real fix is writing descriptions to
 * length; this stays as the safety net.
 */
function clamp(text: string, max: number): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const window = t.slice(0, max + 1);
  const ends = [...window.matchAll(/[.!?](?=\s|$)/g)].map((m) => m.index ?? -1);
  const lastEnd = ends.length ? ends[ends.length - 1] : -1;
  if (lastEnd + 1 >= max * 0.4 && lastEnd + 1 <= max) return t.slice(0, lastEnd + 1);
  const cut = t.slice(0, max - 1);
  const at = cut.lastIndexOf(" ");
  return (at > max * 0.6 ? cut.slice(0, at) : cut).replace(/[ ,;:.\u2014-]+$/, "") + "\u2026";
}

/**
 * Detail routes render their own share card (an opengraph-image.tsx in the
 * route folder, drawn by lib/og.tsx), so a shared case study shows its own
 * title rather than the home card. Pages cannot pass that URL themselves
 * without knowing the file convention, so it is derived from the path here.
 *
 * The route card also wins over an explicit `image` on these paths. The
 * only caller that passes one is /blogs/[slug], with the article cover,
 * and those covers still have a person's name baked in (07-report.md,
 * Remaining issues); the site names no people. Drop the precedence once
 * the covers are regenerated without bylines, if the cover is preferred.
 */
const ROUTE_CARD = /^\/(services|case-studies|products|industries|blogs)\/[^/]+\/?$/;

function routeCard(path: string): string | undefined {
  return ROUTE_CARD.test(path) ? abs(`${path.replace(/\/$/, "")}/opengraph-image`) : undefined;
}

export function buildMetadata({
  title,
  description = defaultDescription,
  path = "/",
  image,
  keywords,
  type = "website",
  publishedTime,
}: SeoInput = {}): Metadata {
  /* The brand suffix is dropped when the page title already fills the
     budget on its own. A title cut to "...Operational Workflows | Qentri"
     is worse than one with no suffix at all. */
  const bare = title ?? defaultTitle;
  const withBrand = title ? `${title} | ${publicEnv.siteName}` : bare;
  const fullTitle = clamp(withBrand.length <= 60 ? withBrand : bare, 60);
  const url = abs(path);
  /* Every route points at the generated card explicitly.
     Omitting `images` was supposed to let Next's opengraph-image.tsx file
     convention fill it in, and on the home page it does. It does not
     inherit into any route that exports its own `openGraph` object, which
     is all of them -- measured: 1 of 12 routes shipped an og:image. Naming
     it here is one line and cannot silently stop working. */
  const card = routeCard(path) ?? image ?? abs("/opengraph-image");
  const desc = clamp(description, 158);

  return {
    metadataBase: new URL(base()),
    title: fullTitle,
    description: desc,
    keywords: keywords ?? defaultKeywords,
    alternates: { canonical: url },
    authors: [{ name: publicEnv.siteName, url: base() }],
    creator: publicEnv.siteName,
    publisher: publicEnv.siteName,
    openGraph: {
      type,
      url,
      title: fullTitle,
      description: desc,
      siteName: publicEnv.siteName,
      images: [{ url: card, width: 1200, height: 630, alt: fullTitle }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      images: [card],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    // Favicons are referenced by URL, so they bypass next/image and ship at
    // whatever size the file is. All three pointed at the 512px 84KB master,
    // which every page then downloaded in full for a 32px slot. Sized files
    // instead: 1KB, 6KB and 25KB.
    icons: {
      icon: [
        { url: "/logo/icon-32.png?v=5", type: "image/png", sizes: "32x32" },
        { url: "/logo/icon-512.png?v=5", type: "image/png", sizes: "512x512" },
      ],
      shortcut: "/logo/icon-32.png?v=5",
      apple: "/logo/icon-180.png?v=5",
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${base()}/#organization`,
    name: publicEnv.siteName,
    url: base(),
    /* `logo` as an ImageObject rather than a bare URL: Google's logo
       guidance asks for one it can size, and the bare string leaves it to
       fetch and guess. 512x512, which clears the 112px minimum. */
    logo: {
      "@type": "ImageObject",
      url: `${base()}/logo/qentrix-mark.png`,
      width: 512,
      height: 512,
    },
    /* `image` is the field the Rich Results Test flagged as missing. It is
       optional and non-critical, but it is what Google shows beside the
       entity in a knowledge panel, and leaving it out means Google picks
       something itself. The OG card is the right answer: it is already the
       image we chose to represent the company everywhere else it is
       shared, and it is 1200x630 rather than a square mark. */
    image: {
      "@type": "ImageObject",
      url: `${base()}/opengraph-image`,
      width: 1200,
      height: 630,
    },
    legalName: entity.legalName,
    alternateName: entity.alternateName,
    description: defaultDescription,
    disambiguatingDescription: entity.disambiguatingDescription,
    foundingDate: entity.foundingDate,
    /* The page that states every fact above in visible text. */
    mainEntityOfPage: { "@id": `${abs("/about")}#webpage` },
    email: publicEnv.profile.email,
    telephone: publicEnv.profile.phone,
    /* The registered office is the legal address and belongs here; the
       engineering hub is a place of business and goes in `location`. Both
       are real -- see offices[] in data/company.ts. */
    address: {
      "@type": "PostalAddress",
      streetAddress: "2810 N Church St, STE 89718",
      addressLocality: "Wilmington",
      addressRegion: "DE",
      postalCode: "19802",
      addressCountry: "US",
    },
    location: {
      "@type": "Place",
      name: "QentrixAI engineering hub",
      address: {
        "@type": "PostalAddress",
        streetAddress: "COLABS, 22-N, Block N, Phase 2, Johar Town",
        addressLocality: "Lahore",
        addressCountry: "PK",
      },
    },
    /* Two numbers now, and they do different jobs: the Delaware line is the
       one on the letterhead, the Lahore line is the one that answers on
       WhatsApp. `telephone` above keeps the first, because a single value
       is what consumers that do not read contactPoint will take. */
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: publicEnv.profile.phone,
        email: publicEnv.profile.email,
        availableLanguage: ["en"],
      },
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: publicEnv.profile.phone2,
        email: publicEnv.profile.email,
        availableLanguage: ["en"],
      },
      publicEnv.profile.whatsapp && {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: publicEnv.profile.whatsapp,
        contactOption: "WhatsApp",
        url: publicEnv.socials.whatsapp,
        availableLanguage: ["en", "ur"],
      },
    ].filter(Boolean),
    /* Company accounts only. The GitHub URL in env.ts is a personal
       account, and sameAs asserts "this is the same entity" -- pointing it
       at a person would tell Google the company is that person. Add
       directory profiles (DesignRush, GoodFirms, F6S, Crunchbase) here once
       their facts match this node. */
    sameAs: [
      publicEnv.socials.linkedin,
      publicEnv.socials.instagram,
      publicEnv.socials.facebook,
    ].filter(Boolean),
  };
}

/**
 * /about is the entity home (03-strategy.md §2.5). This node says so: the
 * page is an AboutPage whose subject is the Organization declared in the
 * root layout, referenced by @id rather than repeated.
 */
export function aboutPageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${abs("/about")}#webpage`,
    url: abs("/about"),
    name: `About ${publicEnv.siteName}`,
    description: entity.disambiguatingDescription,
    isPartOf: { "@id": `${base()}/#website` },
    mainEntity: { "@id": `${base()}/#organization` },
    about: { "@id": `${base()}/#organization` },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${base()}/#website`,
    url: base(),
    name: publicEnv.siteName,
    description: defaultDescription,
    publisher: { "@id": `${base()}/#organization` },
  };
}

export function serviceJsonLd(s: {
  title: string;
  description: string;
  slug: string;
  /** The capability group this belongs to, used as `serviceType`. */
  group?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.description,
    url: abs(`/services/${s.slug}`),
    provider: { "@id": `${base()}/#organization` },
    areaServed: "Worldwide",
    /* Google lists serviceType as recommended and it was absent. The group
       from services.ts is the honest value -- it is the category we already
       file the capability under on the site, not a keyword invented for a
       crawler. */
    ...(s.group ? { serviceType: s.group } : {}),
  };
}

export function productJsonLd(p: { name: string; tagline: string; slug: string; image?: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: p.name,
    description: p.tagline,
    url: abs(`/products/${p.slug}`),
    applicationCategory: "BusinessApplication",
    /* Every one of these runs in a browser. Factual, and it was the other
       recommended field the schema audit found missing. */
    operatingSystem: "Web browser",
    ...(p.image ? { image: abs(p.image) } : {}),
    publisher: { "@id": `${base()}/#organization` },
    /* `offers` is the third field Google recommends here, and it is
       deliberately absent. We publish no prices for these products, so any
       value would be invented -- and an invented price is the one kind of
       structured data that can reach a search result and mislead a buyer
       directly. A missing optional field costs a non-critical warning;
       a wrong one costs trust. Add it here when there is a real price. */
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function articleJsonLd(a: {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  /** Optional last-edit date. Falls back to `date`. */
  updated?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.excerpt,
    url: abs(`/blogs/${a.slug}`),
    datePublished: a.date,
    dateModified: a.updated ?? a.date,
    /* No people are named on the site (owner, 2026-11-27), so articles are
       authored by the studio itself. The byline is "QentrixAI Engineering";
       it gets its own @id with parentOrganization pointing at the company,
       because reusing #organization with a second name would merge two
       names onto one entity. */
    author: {
      "@type": "Organization",
      "@id": `${base()}/#engineering`,
      name: `${publicEnv.siteName} Engineering`,
      url: abs("/about"),
      parentOrganization: { "@id": `${base()}/#organization` },
    },
    publisher: { "@id": `${base()}/#organization` },
    ...(a.image ? { image: abs(a.image) } : {}),
    mainEntityOfPage: { "@type": "WebPage", "@id": abs(`/blogs/${a.slug}`) },
  };
}

/**
 * Marks an index page as the collection it is. Without this a crawler sees
 * /services as a page containing twenty-one links and has to infer the
 * relationship; with it, the set and its order are stated.
 *
 * `url` is absolute because ItemList entries are resolved independently of
 * the page they sit on.
 */
export function itemListJsonLd(
  name: string,
  items: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: abs(it.path),
    })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}
