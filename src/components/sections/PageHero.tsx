import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/utils";
import type { SceneKey } from "@/components/art/scenes";

/**
 * The shared page hero (Petrol, 2026-11-27).
 *
 * Two shapes, and nothing in between (DESIGN.md › Layout, "No dead halves"):
 *
 * - **Split:** the argument on the left, a real photograph (`photoSlug`),
 *   a supplied image (`photo`) or a live component (`visual`) on the right.
 * - **Full width:** the title on the left, the lede (and any actions) in
 *   the right-hand columns, bottom-aligned. Compact, so the page's own
 *   content starts inside the first viewport.
 *
 * `art` is accepted for compatibility and ignored: the owner's complaint was
 * a small drawing in a big empty box, and a scene in this slot is exactly
 * that. A caller with nothing real to show gets the full-width hero.
 *
 * The <h1> is never animated. The photo is the LCP candidate, so it loads
 * with `priority`.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  art: _art,
  photo,
  photoSlug,
  visual,
  trail,
  ground = "base",
  size = "lg",
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: React.ReactNode;
  /** @deprecated Ignored. Pass `photoSlug` for a split hero. */
  art?: SceneKey;
  photo?: { src: string; width: number; height: number; alt: string };
  /** A slug from src/data/photos.ts. Gives the split hero a real photograph. */
  photoSlug?: string;
  /** A live component in the media slot. Wins over `photoSlug` and `photo`. */
  visual?: React.ReactNode;
  trail?: { name: string; href?: string }[];
  /** `stone` sets the hero on the warm-stone surface, for index pages whose
      content starts straight after it on white. */
  ground?: "base" | "stone";
  /** `md` for long titles (articles, detail pages). */
  size?: "lg" | "md";
  /** Buttons, chips, anything that belongs under the lede. */
  children?: React.ReactNode;
}) {
  void _art;
  const media = visual ? (
    visual
  ) : photoSlug ? (
    <Photo
      slug={photoSlug}
      aspect="aspect-[3/2]"
      priority
      sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
      className="photo-settle rounded-lg"
    />
  ) : photo ? (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      priority
      sizes="(min-width: 1440px) 640px, (min-width: 1024px) 46vw, calc(100vw - 40px)"
      className="h-auto w-full rounded-lg"
    />
  ) : null;

  const heading = (
    <h1
      className={cn(
        "text-text",
        size === "lg"
          ? "max-w-[16ch] text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03]"
          : "max-w-[22ch] text-3xl",
        (trail || eyebrow) && "mt-4"
      )}
    >
      {title}
    </h1>
  );

  const top = (
    <>
      {trail && <Breadcrumb trail={trail} />}
      {eyebrow && (
        <p className={cn("text-sm font-semibold text-link", trail && "mt-4")}>{eyebrow}</p>
      )}
    </>
  );

  return (
    <section
      className={cn(
        ground === "stone" && "bg-surface",
        media ? "pb-12 pt-8 md:pb-16 md:pt-12" : "pb-10 pt-8 md:pb-14 md:pt-12"
      )}
    >
      <Container>
        {media ? (
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6">
              {top}
              {heading}
              {lede && <p className="mt-6 max-w-[56ch] text-md text-text-2">{lede}</p>}
              {children}
            </div>
            <div className="lg:col-span-6">{media}</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-14 gap-y-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              {top}
              {heading}
            </div>
            {(lede || children) && (
              <div className="lg:col-span-5">
                {lede && <p className="max-w-[56ch] text-md text-text-2">{lede}</p>}
                {children}
              </div>
            )}
          </div>
        )}
      </Container>
    </section>
  );
}
