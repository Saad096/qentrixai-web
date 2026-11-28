"use client";

/**
 * "More screens, with demo data". Each screenshot opens full size in the
 * site's one modal, because at card width the UI text can't be read
 * (review round 2, defect 17). The card is a real button with a visible
 * "Enlarge" cue; the dialog traps focus, closes on Escape and returns focus
 * to the button that opened it.
 */
import * as React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { Modal } from "@/components/dialog/Modal";
import { cn } from "@/lib/utils";

export function ScreenGallery({
  name,
  shots,
  orientation = "desktop",
  className,
}: {
  name: string;
  /** Screens after the first, which the page shows in its hero. */
  shots: string[];
  orientation?: "desktop" | "mobile";
  className?: string;
}) {
  const [open, setOpen] = React.useState<number | null>(null);
  const opener = React.useRef<HTMLButtonElement | null>(null);
  const alt = (i: number) => `${name} prototype, screen ${i + 2}, showing demo data`;

  const close = () => {
    setOpen(null);
    // <dialog> restores focus in most engines; this covers the rest.
    window.requestAnimationFrame(() => opener.current?.focus());
  };

  return (
    <>
      <ul className={className}>
        {shots.map((src, i) => (
          <li key={src}>
            <button
              type="button"
              onClick={(e) => {
                opener.current = e.currentTarget;
                setOpen(i);
              }}
              aria-label={`Enlarge screen ${i + 2} of ${name}`}
              aria-haspopup="dialog"
              className="group block w-full rounded-lg text-left"
            >
              <DeviceFrame src={src} alt="" orientation={orientation} sizes="(min-width: 768px) 50vw, 100vw" />
              <span className="mt-3 inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-link underline-offset-4 group-hover:underline">
                <Maximize2 aria-hidden="true" className="size-4" />
                Enlarge
              </span>
            </button>
          </li>
        ))}
      </ul>

      <Modal
        open={open !== null}
        onClose={close}
        title={open !== null ? `${name}, screen ${open + 2}` : name}
        description="Demo data, not a client's."
        size="xl"
      >
        {open !== null &&
          (orientation === "mobile" ? (
            <div className="mx-auto max-w-[420px] p-4 md:p-6">
              <Image
                src={shots[open]}
                alt={alt(open)}
                width={900}
                height={1600}
                sizes="420px"
                className="h-auto w-full rounded-md shadow-1"
              />
            </div>
          ) : (
            <div className="p-4 md:p-6">
              {/* Below about 1000px the screen keeps a readable width and
                  scrolls sideways, rather than shrinking back to the size
                  it was on the page. */}
              <p className="mb-3 text-sm text-muted lg:hidden">Scroll sideways to see the whole screen.</p>
              <div
                className="overflow-x-auto rounded-md"
                tabIndex={0}
                role="region"
                aria-label={`${alt(open)}, scrollable`}
              >
                <Image
                  src={shots[open]}
                  alt={alt(open)}
                  width={1600}
                  height={1000}
                  sizes="(min-width: 1440px) 1360px, 1000px"
                  className={cn("h-auto w-full min-w-[1000px] max-w-none shadow-1")}
                />
              </div>
            </div>
          ))}
      </Modal>
    </>
  );
}
