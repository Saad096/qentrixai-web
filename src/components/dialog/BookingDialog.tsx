"use client";

/**
 * Calendly, in a dialog on the page the visitor was already reading.
 *
 * A plain iframe rather than Calendly's widget.js. The script is a
 * third-party bundle that writes its own overlay, and every embed feature we
 * want is reachable through query parameters instead:
 *
 *   embed_type=Inline + embed_domain   Calendly only treats the page as an
 *                                      embed when BOTH are present, and
 *                                      without that hide_gdpr_banner is
 *                                      ignored. Verified against their docs.
 *   hide_gdpr_banner=1                 their cookie banner inside our dialog
 *                                      would be a second consent surface.
 *   hide_event_type_details=1          otherwise it leads with the avatar,
 *                                      name, duration and description, and
 *                                      the calendar starts below the fold.
 *                                      Our dialog header already says all of
 *                                      that.
 *   background_color / text_color /    so it is our palette, not Calendly's
 *   primary_color                      white. Hex without the #.
 *
 * The colours are read from the live tokens rather than hard-coded, so the
 * embed follows the theme. Changing theme remounts the iframe by key, which
 * is the only way -- Calendly reads these once at load.
 */
import * as React from "react";
import { Modal } from "./Modal";
import { publicEnv } from "@/lib/env";
import { PRIMARY_CTA } from "@/data/navigation";

function hexFromToken(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback;
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const parts = raw.split(/[\s,]+/).map(Number);
  if (parts.length < 3 || parts.some(Number.isNaN)) return fallback;
  return parts
    .slice(0, 3)
    .map((n) => Math.max(0, Math.min(255, n)).toString(16).padStart(2, "0"))
    .join("");
}

export function BookingDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [src, setSrc] = React.useState<string | null>(null);
  /* Calendly takes a few seconds on a cold connection. Until onLoad fires
     the iframe paints nothing, so the dialog opened to a blank panel and
     read as broken -- reported as "feels like an empty page, the user can
     switch away". The placeholder sits behind the frame and is covered the
     moment it paints. */
  const [ready, setReady] = React.useState(false);

  React.useEffect(() => {
    if (!open) return;
    const url = new URL(publicEnv.calendlyUrl);
    url.searchParams.set("embed_domain", window.location.hostname);
    url.searchParams.set("embed_type", "Inline");
    url.searchParams.set("hide_gdpr_banner", "1");
    /* Opens straight on "Select a Date & Time". Without this the widget
       leads with the avatar, the event name, the duration and the full
       description, so the calendar starts below the fold of the dialog and
       the first thing a visitor has to do is scroll -- which is what the
       owner reported. Our own dialog header already says what the call is
       and how long it takes, so the widget repeating it costs a screen. */
    url.searchParams.set("hide_event_type_details", "1");
    url.searchParams.set("background_color", hexFromToken("--color-surface", "ffffff"));
    url.searchParams.set("text_color", hexFromToken("--color-text", "1a1a1c"));
    url.searchParams.set("primary_color", hexFromToken("--color-brand", "0fa88c"));
    setSrc(url.toString());
  }, [open]);

  /* Reset between openings, or a second open would show the stale frame as
     already-ready for the instant before it reloads. */
  React.useEffect(() => {
    if (!open) setReady(false);
  }, [open]);

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={PRIMARY_CTA.label}
      description="Thirty minutes with a consultant on one problem in your business. Pick a time below; the calendar shows times in your own time zone, and the meeting link arrives by email."
    >
      <div className="relative">
        {/* Behind the frame, not instead of it: the iframe is in the DOM and
            fetching from the first paint, and this is simply what is visible
            until it covers this up. Swapping on a timer would delay the
            thing we are waiting for. */}
        {!ready && (
          <div className="qx-calendly absolute inset-0 grid place-items-center gap-4 p-6">
            <div className="flex flex-col items-center gap-4 text-center">
              <span className="qx-spinner" aria-hidden="true" />
              <p className="text-base font-semibold text-text">Loading available times</p>
              <p className="max-w-[34ch] text-base text-muted">
                The calendar comes from Calendly, our booking service, and can take a few seconds to
                load.
              </p>
              {/* Skeleton of the month grid underneath, so the wait reads as
                  a calendar arriving rather than as a blank box. */}
              <span aria-hidden="true" className="qx-cal-skeleton">
                {Array.from({ length: 21 }).map((_, i) => (
                  <span key={i} style={{ animationDelay: `${(i % 7) * 70}ms` }} />
                ))}
              </span>
            </div>
          </div>
        )}

        {src && (
          <iframe
            key={src}
            src={src}
            title="Select a date and time"
            className="qx-calendly"
            onLoad={() => setReady(true)}
            style={{ opacity: ready ? 1 : 0, transition: "opacity var(--motion-base) var(--ease-out)" }}
          />
        )}
      </div>
    </Modal>
  );
}
