import { PageHero } from "@/components/sections/PageHero";
import type { SceneKey } from "@/components/art/scenes";

/**
 * Page-level heading: one h1 per page (audit A-02). A thin wrapper over
 * PageHero so every route opens the same way.
 *
 * `art` is accepted and ignored, as in PageHero: a drawing in a box beside
 * the heading was the empty half the owner flagged. Pass `photoSlug` for a
 * split hero with a real photograph.
 */
export function PageHeading({
  eyebrow,
  title,
  lede,
  art,
  photoSlug,
  ground,
  children,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  art?: SceneKey;
  photoSlug?: string;
  ground?: "base" | "stone";
  children?: React.ReactNode;
}) {
  return (
    <PageHero
      eyebrow={eyebrow}
      title={title}
      lede={lede}
      art={art}
      photoSlug={photoSlug}
      ground={ground}
    >
      {children}
    </PageHero>
  );
}
