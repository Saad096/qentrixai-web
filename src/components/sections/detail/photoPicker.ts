/**
 * One picker per page render. Each call returns the first candidate photo
 * the page hasn't used yet, so no photograph appears twice on a page.
 */
import { PHOTOS } from "@/data/photos";

export function photoPicker(initial: string[] = []) {
  const used = new Set<string>(initial);
  return {
    pick(candidates: string[]): string | undefined {
      const slug = candidates.find((c) => PHOTOS[c] && !used.has(c));
      if (slug) used.add(slug);
      return slug;
    },
    has(slug: string) {
      return used.has(slug);
    },
  };
}

export type PhotoPicker = ReturnType<typeof photoPicker>;
