/**
 * Licensed photography (src/data/photos.ts). One treatment everywhere so
 * photos from different photographers read as one set: the same subtle
 * tone filter, a fixed aspect, cover crop, and a slow zoom when the card
 * around it (a `group`) is hovered.
 */
import Image from "next/image";
import { PHOTOS } from "@/data/photos";
import { cn } from "@/lib/utils";

export function Photo({
  slug,
  aspect = "aspect-[3/2]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  small = false,
  className,
  imgClassName,
  decorative = false,
}: {
  slug: string;
  aspect?: string;
  sizes?: string;
  priority?: boolean;
  /** Use the 1200px file (tiles, cards). */
  small?: boolean;
  className?: string;
  imgClassName?: string;
  /** Empty alt when the photo repeats what the text beside it says. */
  decorative?: boolean;
}) {
  const p = PHOTOS[slug];
  if (!p) return null;
  return (
    <div className={cn("relative overflow-hidden bg-surface-2", aspect, className)}>
      <Image
        src={small ? p.srcSmall : p.src}
        alt={decorative ? "" : p.alt}
        fill
        sizes={sizes}
        priority={priority}
        /* `priority` preloads but doesn't mark the <img> itself, so
           Lighthouse found the LCP image "not discoverable" (review
           round 3, defect 13). */
        fetchPriority={priority ? "high" : undefined}
        className={cn("photo-tone photo-zoom object-cover", imgClassName)}
      />
    </div>
  );
}
