import { cn } from "@/lib/utils";

/**
 * An unDraw illustration on its plate. The site has one light theme
 * (owner, 2026-11-27), so there is a single variant per file.
 */
export function Illustration({
  src,
  ratio = "aspect-[16/9]",
  scale,
  className,
}: {
  src: string;
  ratio?: string;
  /** Art size as a percentage of the plate. Wide panels need less. */
  scale?: string;
  /** `priority` and `sizes` are accepted for call-site compatibility and
   *  ignored: a CSS background has no preload or srcset to steer. */
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {

  return (
    <div
      aria-hidden="true"
      className={cn("illus-plate relative w-full overflow-hidden", ratio, className)}
      style={
        {
          "--illus-light": `url("${src}")`,
          ...(scale ? { "--illus-scale": scale } : {}),
        } as React.CSSProperties
      }
    />
  );
}
