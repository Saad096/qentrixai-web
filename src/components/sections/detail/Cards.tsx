/**
 * Cards for things you open (DESIGN.md › Layout): a case study with its
 * photograph, and a product with its real screenshot and an honest status.
 */
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { DeviceFrame, DevicePlaceholder, StatusChip } from "@/components/ui/DeviceFrame";
import type { CaseStudy } from "@/data/caseStudies";
import { caseStudyDetail } from "@/data/caseStudyDetail";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

/** One chip for every prototype status, so the labels can't drift apart. */
export { StatusChip };

const card =
  "group flex h-full flex-col overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3";

/**
 * What changed, in one line: the first "now" line of the study's own result
 * section (caseStudyDetail.ts), so a card shows the outcome next to the
 * problem (review round 2, defect 10). Qualitative, like the study itself.
 */
export function caseNow(study: CaseStudy) {
  return caseStudyDetail[study.slug]?.change.now[0];
}

/**
 * The anonymized client profile (decision 35), said as a plain fact:
 * who the client is, by kind, and that the name is withheld under NDA.
 */
export function ClientLine({ study, className }: { study: CaseStudy; className?: string }) {
  return (
    <p className={cn("text-sm text-muted", className)}>
      <span className="font-semibold text-text-2">Client: </span>
      {study.profile}. Name withheld under NDA.
    </p>
  );
}

export function CaseCard({
  study,
  photo,
  headingLevel = "h3",
  wide = false,
  className,
}: {
  study: CaseStudy;
  photo?: string;
  headingLevel?: "h2" | "h3";
  /** A lone card: photo beside the text instead of above it. */
  wide?: boolean;
  className?: string;
}) {
  const H = headingLevel;
  const now = caseNow(study);
  if (wide) {
    return (
      <Link
        href={`/case-studies/${study.slug}`}
        className={cn(
          "group grid overflow-hidden rounded-lg bg-bg shadow-1 transition-shadow duration-[var(--motion-base)] hover:shadow-3 md:grid-cols-12",
          className
        )}
      >
        {photo && (
          <Photo
            slug={photo}
            small
            aspect="aspect-[16/10] md:aspect-auto md:h-full md:min-h-[320px]"
            sizes="(min-width: 768px) 42vw, 100vw"
            className="md:col-span-5"
            decorative
          />
        )}
        <div className={cn("flex flex-col gap-4 p-7 md:p-10", photo ? "md:col-span-7" : "md:col-span-12")}>
          <span className="text-sm font-semibold text-link">{study.category}</span>
          <H className="text-2xl text-text">{study.title}</H>
          <ClientLine study={study} />
          <dl className={cn("grid gap-5 sm:grid-cols-2", now && "lg:grid-cols-3")}>
            <div>
              <dt className="text-sm text-muted">The problem</dt>
              <dd className="mt-1 text-base text-text-2">{study.problem}</dd>
            </div>
            {/* On a phone the problem and what changed are enough to choose
                by; the build is the first thing the study itself covers. */}
            <div className="hidden sm:block">
              <dt className="text-sm text-muted">What we built</dt>
              <dd className="mt-1 text-base text-text-2">{study.solution}</dd>
            </div>
            {now && (
              <div className="sm:col-span-2 lg:col-span-1">
                <dt className="text-sm text-muted">What changed</dt>
                <dd className="mt-1 text-base text-text">{now}</dd>
              </div>
            )}
          </dl>
          <span className="mt-auto pt-2 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
            Read the case study
          </span>
        </div>
      </Link>
    );
  }
  return (
    <Link href={`/case-studies/${study.slug}`} className={cn(card, className)}>
      {photo && (
        <Photo
          slug={photo}
          small
          aspect="aspect-[16/10]"
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          decorative
        />
      )}
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <span className="text-sm font-semibold text-link">{study.category}</span>
        <H className="mt-2 text-xl text-text">{study.title}</H>
        <ClientLine study={study} className="mt-3" />
        <p className="mt-3 text-base text-text-2">{study.problem}</p>
        {now && (
          <p className="mt-4 border-t border-[color:var(--color-border)] pt-4 text-base text-text">
            <span className="font-semibold">Now: </span>
            {now}
          </p>
        )}
        <span className="mt-auto pt-6 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
          Read the case study
        </span>
      </div>
    </Link>
  );
}

export function ProductCard({
  product,
  wide = false,
  className,
}: {
  product: Product;
  /** A lone product: screenshot beside the text. */
  wide?: boolean;
  className?: string;
}) {
  const shot = product.coverMode === "dark" ? "" : product.cover || product.gallery[0] || "";
  return (
    <Link
      href={`/products/${product.slug}`}
      className={cn(card, "bg-surface", wide && "md:grid md:grid-cols-12 md:items-center", className)}
    >
      <div className={wide ? "md:col-span-7" : undefined}>
        {shot ? (
          <DeviceFrame
            src={shot}
            alt={`${product.name} interface`}
            orientation={product.orientation}
            sizes={wide ? "(min-width: 768px) 55vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"}
            className="rounded-none"
          />
        ) : (
          <DevicePlaceholder name={product.name} className="rounded-none" />
        )}
      </div>
      <div className={cn("flex flex-1 flex-col p-6 md:p-7", wide && "md:col-span-5 md:p-10")}>
        <span className="flex flex-wrap items-center gap-3">
          <h3 className="text-xl text-text">{product.name}</h3>
          <StatusChip status={product.status} />
        </span>
        <p className="mt-3 text-base text-text-2">{product.tagline}</p>
        <span className="mt-auto pt-6 text-sm font-semibold text-link group-hover:underline group-hover:underline-offset-4">
          See the prototype
        </span>
      </div>
    </Link>
  );
}

/**
 * A grid of cards that never leaves a hole: one card spans the row, two sit
 * side by side, three or more run in threes, and a lone card on the last
 * row of three spans it.
 */
export function cardGrid(n: number) {
  if (n <= 1) return "grid gap-6";
  if (n === 2 || n === 4) return "grid gap-6 md:grid-cols-2";
  return "grid gap-6 md:grid-cols-2 lg:grid-cols-3";
}

/** Span classes so the last row of a two-column grid is never half empty. */
export function lastRowSpan(i: number, n: number) {
  if (n === 3 && i === 2) return "md:col-span-2 lg:col-span-1";
  if (n > 3 && n % 2 === 1 && i === n - 1) return "md:col-span-2";
  return "";
}
