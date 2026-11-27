/**
 * The hero for services, case studies and industries, on petrol (the one
 * petrol band on each of these pages). Left: where you are, the search term
 * as the H1, the outcome in one sentence, and the two actions. Right: a real
 * photograph, so neither half is empty. The H1 is never animated.
 */
import { Container } from "@/components/ui/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { PRIMARY_CTA } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function DetailHero({
  trail,
  title,
  sub,
  photo,
  secondary,
  primaryLabel = PRIMARY_CTA.label,
  facts,
  size = "page",
}: {
  trail: { name: string; href?: string }[];
  title: string;
  sub: React.ReactNode;
  photo?: string;
  secondary?: { label: string; href: string };
  primaryLabel?: string;
  /** Short label/value pairs under the actions (client, stack, evidence). */
  facts?: { label: string; value: React.ReactNode }[];
  /** `index` uses the display size; detail pages carry longer H1s. */
  size?: "index" | "page";
}) {
  return (
    <section className="on-petrol">
      <Container className="pb-16 pt-8 md:pb-24 md:pt-12">
        <Breadcrumb trail={trail} />
        <div className="mt-8 grid grid-cols-1 items-center gap-10 md:mt-10 lg:grid-cols-12 lg:gap-14">
          <div className={photo ? "lg:col-span-6" : "lg:col-span-9"}>
            <h1
              className={cn(
                "text-text",
                size === "index" ? "max-w-[14ch] text-hero" : "max-w-[18ch] text-3xl md:text-[clamp(40px,4.4vw,60px)] md:leading-[1.06]"
              )}
            >
              {title}
            </h1>
            <p className="hero-in hero-in-1 mt-6 max-w-[52ch] text-md text-text-2">{sub}</p>
            <div className="hero-in hero-in-2 mt-8 flex flex-col gap-3 sm:flex-row">
              <Button href={PRIMARY_CTA.href} size="lg">
                {primaryLabel}
              </Button>
              {secondary && (
                <Button href={secondary.href} size="lg" variant="secondary">
                  {secondary.label}
                </Button>
              )}
            </div>
            {facts && facts.length > 0 && (
              <dl className="hero-in hero-in-3 mt-10 grid max-w-[60ch] grid-cols-1 gap-x-8 gap-y-4 border-t border-[color:var(--color-border)] pt-6 sm:grid-cols-[auto_1fr]">
                {facts.map((f) => (
                  <div key={f.label} className="contents">
                    <dt className="text-sm text-muted">{f.label}</dt>
                    <dd className="-mt-3 text-base text-text sm:mt-0">{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
          {photo && (
            <div className="lg:col-span-6">
              <Photo
                slug={photo}
                aspect="aspect-[4/3]"
                priority
                sizes="(min-width: 1024px) 46vw, 100vw"
                className="photo-settle rounded-lg"
              />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
