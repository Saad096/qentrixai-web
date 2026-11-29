/**
 * Runbook button (DESIGN.md › Components).
 *
 * - primary: the bottle-green fill. The one colour on the site that means
 *   "act here". Hover moves to the link green, which is a step lighter in
 *   both themes, so the change reads without a glow or a lift.
 * - secondary: a hairline outline (border-strong, the 3:1 token) that fills
 *   with a faint ink wash on hover. The wash is ink at 6%, not a fixed
 *   colour, so it shows on paper, on a band and in the ink footer alike.
 * - ghost: a link-coloured label with no box, for tertiary actions.
 *
 * Every variant presses: scale(0.97) on :active over 160ms, removed under
 * prefers-reduced-motion. Focus is the global :focus-visible ring in
 * globals.css. Every size clears a 44px target. No arrows in labels: the
 * label says what happens.
 */
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-brand text-on-brand hover:bg-link",
  secondary:
    "border border-[color:var(--color-border-strong)] text-text hover:border-text/50 hover:bg-text/[0.06]",
  ghost: "text-link underline-offset-4 hover:underline hover:bg-text/[0.04]",
};

const sizes: Record<Size, string> = {
  sm: "min-h-[44px] px-4 text-sm",
  md: "min-h-[46px] px-5 text-base",
  lg: "min-h-[52px] px-7 text-md",
};

type Common = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

const shell = cn(
  // A label that wraps on a narrow phone stays centred and keeps its line
  // spacing (review round 3, defect 8).
  "inline-flex select-none items-center justify-center gap-2 rounded-sm py-2 text-center font-semibold leading-tight [text-wrap:balance]",
  "transition-[background-color,border-color,color,transform] duration-[var(--motion-fast)] ease-[var(--ease-out)]",
  "active:scale-[0.97] motion-reduce:transition-colors motion-reduce:active:scale-100",
  "disabled:cursor-default disabled:active:scale-100"
);

export function Button(
  props: (Common & { href: string }) | (Common & React.ButtonHTMLAttributes<HTMLButtonElement>)
) {
  const { variant = "primary", size = "md", className, children, ...rest } = props as Common & {
    href?: string;
  };
  const classes = cn(shell, variants[variant], sizes[size], className);

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
