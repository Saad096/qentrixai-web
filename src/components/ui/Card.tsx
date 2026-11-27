import { cn } from "@/lib/utils";

/**
 * The one card surface.
 *
 * The previous build drew cards as `gap-px` grids over a border colour, which
 * produces cell dividers rather than objects — there was no elevation to read,
 * so the rows looked like tables.
 *
 * `interactive` adds the hover lift. Use it only where the whole card is a
 * link or a button: a lift on something you cannot click is a lie about
 * affordance.
 *
 * Runbook rule: a card is for something you open (a case study, a product,
 * an article). Hairline (`shadow-1`), panel radius, no sheen or gradient.
 */
export function Card({
  as: Tag = "div",
  elevation = 1,
  interactive = false,
  className,
  children,
  ...rest
}: {
  as?: "div" | "li" | "article";
  elevation?: 1 | 2;
  interactive?: boolean;
  className?: string;
  children: React.ReactNode;
  /* Anything else -- data-* hooks in particular -- lands on the element.
     Without this a `data-pin-step` passed by a caller is silently dropped
     and the selector that drives the animation matches nothing. */
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag
      {...rest}
      className={cn(
        "rounded-md bg-surface",
        elevation === 1 ? "shadow-1" : "shadow-2",
        interactive && "lift",
        className
      )}
    >
      {children}
    </Tag>
  );
}
