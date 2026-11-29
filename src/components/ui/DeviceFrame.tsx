import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * A product screenshot on a plate.
 *
 * Two layers, and each does a job:
 *
 * The plate is a flat band-colored ground with padding, so the shot sits inset rather
 * than running to the card edge. Flush to the edge a screenshot reads as "an
 * image we had lying around"; floating on a colored ground with air around
 * it reads as a product shot. The inset is also what lets the shot have its
 * own corner radius -- a rounded image needs something behind it to be
 * rounded against.
 *
 * Inside it is the window chrome: three dots and a bar. Enough to signal a
 * running application, deliberately not enough to imitate any particular
 * operating system.
 *
 * The plate and the chrome are decorative and aria-hidden; the screenshot
 * carries the alt text.
 */
export function DeviceFrame({
  src,
  alt,
  sizes,
  priority = false,
  orientation = "desktop",
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  /** Mobile products get a phone body at 9:16 instead of window chrome. */
  orientation?: "desktop" | "mobile";
  className?: string;
}) {
  if (orientation === "mobile") {
    return (
      // Same outer aspect as the desktop plate. Left to its own height a
      // 9:16 phone is twice as tall as its neighbours and the grid row goes
      // ragged, so the handset is scaled to fit this box instead.
      <div
        className={cn(
          "product-plate grid aspect-[16/10] place-items-center overflow-hidden rounded-lg p-4",
          className
        )}
      >
        <div className="relative h-full max-h-full w-auto rounded-[1.6rem] bg-surface p-1.5 shadow-2 ring-1 ring-[color:var(--color-border)] [aspect-ratio:9/16]">
          {/* Speaker slot. Enough to read as a handset, not an imitation of
              any particular one. */}
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-3 z-10 h-1 w-10 -translate-x-1/2 rounded-full bg-text/25"
          />
          <div className="relative size-full overflow-hidden rounded-[1.2rem]">
            <Image src={src} alt={alt} fill sizes={sizes} priority={priority}
            fetchPriority={priority ? "high" : undefined} className="object-cover object-top" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("product-plate rounded-lg p-3 md:p-4", className)}>
      <div className="overflow-hidden rounded-md bg-surface shadow-2">
        <div
          className="flex items-center gap-1.5 border-b border-[color:var(--color-border)] px-3.5 py-2.5"
          aria-hidden="true"
        >
          <span className="size-2 rounded-full bg-text/20" />
          <span className="size-2 rounded-full bg-text/20" />
          <span className="size-2 rounded-full bg-text/20" />
        </div>
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * The same plate for a product with no screenshot yet (`coverMode: "dark"`).
 *
 * It has to be the same object as DeviceFrame or the grid goes ragged: a
 * bare panel beside two plated shots reads as one that failed to load.
 */
export function DevicePlaceholder({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <div className={cn("product-plate rounded-lg p-3 md:p-4", className)}>
      <div className="grid aspect-[16/10] w-full place-items-center rounded-md bg-surface shadow-2">
        <span className="text-xl text-muted">{name}</span>
      </div>
    </div>
  );
}

/**
 * The three honest prototype states (docs/decisions.md #12). Older values
 * from products.ts are shown under their new label until the data is
 * relabeled, so no page can say "Live" or "Client Delivery" in the
 * meantime.
 */
const STATUS_LABEL: Record<string, "Working demo" | "Prototype" | "Concept"> = {
  "Working demo": "Working demo",
  Prototype: "Prototype",
  Concept: "Concept",
  Live: "Working demo",
  Beta: "Working demo",
  "Client Delivery": "Working demo",
  MVP: "Prototype",
  "Internal Framework": "Prototype",
  "Coming Soon": "Concept",
};

export function statusLabel(status: string) {
  return STATUS_LABEL[status] ?? status;
}

/**
 * A prototype's status, as a chip with a colored dot. The dot carries the
 * state (semantic tokens only); the word carries the meaning, so color is
 * never the only signal.
 */
export function StatusChip({ status, className }: { status: string; className?: string }) {
  const label = statusLabel(status);
  const dot =
    label === "Working demo"
      ? "bg-success"
      : label === "Prototype"
        ? "bg-warn"
        : "bg-muted";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-[color:var(--color-border-strong)] bg-bg px-2.5 py-0.5 text-xs font-semibold text-text-2",
        className
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}
