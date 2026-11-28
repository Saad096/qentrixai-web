/**
 * One picker per page render. Each call returns the first candidate photo
 * the page hasn't used yet, so no photograph appears twice on a page.
 *
 * Two rules keep the same pictures from turning up on every page
 * (review round 1, defect 23):
 *
 * 1. Industry photographs (`ind-<slug>`) belong to their industry's page.
 *    A picker hands one out only as the page's hero, which is its first
 *    pick when it started with nothing used. Everywhere else (case-study
 *    cards, "related industries" rows) the slot gets another photo or none,
 *    and the rows render as text links.
 * 2. The shared supporting pool (SUPPORT_PHOTOS) is a rotation, not a
 *    priority list. Where a page starts in the pool depends on the photos
 *    it has already used, so each page gets a stable choice and
 *    neighboring pages get different ones.
 */
import { PHOTOS } from "@/data/photos";
import { SUPPORT_PHOTOS } from "@/data/servicePhotos";

const isIndustryPhoto = (slug: string) => slug.startsWith("ind-");

/** A small, stable string hash (djb2). Same page, same number. */
function hash(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h;
}

export function photoPicker(initial: string[] = []) {
  const used = new Set<string>(initial);
  let picks = 0;
  return {
    pick(candidates: string[]): string | undefined {
      const heroSlot = picks === 0 && initial.length === 0;
      picks += 1;
      let list = candidates;
      if (candidates === SUPPORT_PHOTOS && candidates.length > 0) {
        const start = hash([...used].join("|")) % candidates.length;
        list = [...candidates.slice(start), ...candidates.slice(0, start)];
      }
      const slug = list.find((c) => PHOTOS[c] && !used.has(c) && (heroSlot || !isIndustryPhoto(c)));
      if (slug) used.add(slug);
      return slug;
    },
    has(slug: string) {
      return used.has(slug);
    },
  };
}

export type PhotoPicker = ReturnType<typeof photoPicker>;
