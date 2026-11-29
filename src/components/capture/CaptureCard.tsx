"use client";

/**
 * The email-capture card. Loaded on demand by EmailCapture once the visitor
 * has shown real interest; see ./rules.ts for when.
 *
 * Shape, chosen against Google's interstitial guidance ("banners that take up
 * only a small fraction of the screen") and the accessibility guidance for
 * content the page opens by itself:
 *
 * - Desktop: a card in the bottom-right corner. No backdrop, no scroll lock,
 *   nothing behind it goes inert.
 * - Phones: a one-line bar along the bottom edge. Tapping "Show me" opens
 *   the form above it; the visitor asked for that, so focus moves into the
 *   email field then, and only then.
 * - Focus is never taken when the card appears on its own. A polite status
 *   message says it is there and that Escape closes it.
 * - Escape or the close button dismisses it for 30 days.
 */
import * as React from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { publicEnv } from "@/lib/env";
import { somethingElseOpen } from "./rules";
import { CONSENT_LEAD } from "./copy";

type Status = "idle" | "sending" | "done" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COPY = {
  title: "Plain notes on AI, for business owners",
  body: "Now and then we write up what we see in client work: where AI is saving time, what it costs to run, and what rules like the EU AI Act ask of you.",
  teaser: "Plain notes on AI for business owners, by email now and then.",
  label: "Work email",
  button: "Sign me up",
  doneTitle: "Thank you. You're on the list.",
  doneBody: "Every email has an unsubscribe link at the bottom.",
  announce: "A sign-up form for occasional emails has opened at the bottom of the page. Press Escape to close it.",
};

export function CaptureCard({
  hidden,
  onDismiss,
  onSubscribed,
}: {
  hidden: boolean;
  onDismiss: () => void;
  onSubscribed: () => void;
}) {
  const titleId = React.useId();
  const bodyId = React.useId();
  const fieldId = React.useId();
  const errorId = React.useId();
  const consentId = React.useId();
  const panelId = React.useId();

  const [entered, setEntered] = React.useState(false);
  const [expanded, setExpanded] = React.useState(
    () => !window.matchMedia("(max-width: 639px)").matches
  );
  const [status, setStatus] = React.useState<Status>("idle");
  const [error, setError] = React.useState("");
  const [announce, setAnnounce] = React.useState("");

  const inputRef = React.useRef<HTMLInputElement>(null);
  const doneRef = React.useRef<HTMLParagraphElement>(null);

  // Slide in on the frame after mount, and announce once. The live region is
  // in the DOM before the text arrives, which is what makes it speak.
  React.useEffect(() => {
    const raf = requestAnimationFrame(() => setEntered(true));
    const t = window.setTimeout(() => setAnnounce(COPY.announce), 400);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t);
    };
  }, []);

  React.useEffect(() => {
    if (hidden) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented) return;
      // Escape belongs to whatever else is open first.
      if (somethingElseOpen()) return;
      onDismiss();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [hidden, onDismiss]);

  React.useEffect(() => {
    if (status === "done") doneRef.current?.focus();
  }, [status]);

  const open = () => {
    setExpanded(true);
    // The visitor asked for the form, so take them to it.
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const honeypot = String(form.get("website") ?? "");

    if (!EMAIL_RE.test(email)) {
      setStatus("error");
      setError(
        email ? "That email address looks incomplete. Please check it." : "Please enter your email address."
      );
      inputRef.current?.focus();
      return;
    }

    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, honeypot, page: window.location.pathname }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) {
        setStatus("done");
        onSubscribed();
        return;
      }
      setStatus("error");
      setError(
        data.message ??
          `We couldn't save your sign-up just now. Please email ${publicEnv.profile.email} and we'll add you.`
      );
    } catch {
      setStatus("error");
      setError(`We couldn't reach our server. Please try again, or email ${publicEnv.profile.email}.`);
    }
  }

  const closeButton = (
    <button
      type="button"
      onClick={onDismiss}
      aria-label="Close and don't show this again"
      className="-mr-2 -mt-2 grid size-11 shrink-0 place-items-center rounded-sm text-text-2 transition-[background-color,color,transform] duration-[var(--motion-fast)] hover:bg-text/[0.06] hover:text-text active:scale-[0.94] motion-reduce:active:scale-100"
    >
      <X aria-hidden className="size-5" />
    </button>
  );

  return (
    <>
      <p role="status" className="sr-only">
        {announce}
      </p>
      <section
        role="dialog"
        aria-labelledby={titleId}
        aria-describedby={expanded && status !== "done" ? bodyId : undefined}
        hidden={hidden}
        data-email-capture=""
        className={cn(
          "fixed z-40 bg-bg text-text shadow-2",
          // Phones: a bar along the bottom edge, never near the header.
          "inset-x-0 bottom-0 rounded-t-md border-t border-[color:var(--color-border)] px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4",
          // Wider: a corner card.
          "sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[400px] sm:max-w-[calc(100vw-40px)] sm:rounded-md sm:border-0 sm:p-6",
          "transition-[transform,opacity] duration-[var(--motion-base)] ease-[var(--ease-out)] motion-reduce:transition-none",
          entered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
        )}
      >
        {status === "done" ? (
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <p
                id={titleId}
                ref={doneRef}
                tabIndex={-1}
                className="font-display text-lg font-semibold text-text outline-none"
              >
                {COPY.doneTitle}
              </p>
              <p className="mt-1.5 text-sm text-text-2">{COPY.doneBody}</p>
            </div>
            {closeButton}
          </div>
        ) : !expanded ? (
          <div className="flex items-center gap-3">
            <p id={titleId} className="flex-1 text-sm leading-snug text-text">
              {COPY.teaser}
            </p>
            <Button
              size="sm"
              type="button"
              onClick={open}
              aria-expanded={false}
              aria-controls={panelId}
              className="shrink-0"
            >
              Show me
            </Button>
            {closeButton}
          </div>
        ) : (
          <div id={panelId}>
            <div className="flex items-start gap-3">
              <h2 id={titleId} className="flex-1 font-display text-lg font-semibold leading-snug text-text">
                {COPY.title}
              </h2>
              {closeButton}
            </div>
            <p id={bodyId} className="mt-2 text-sm text-text-2">
              {COPY.body}
            </p>

            <form onSubmit={onSubmit} noValidate className="mt-4">
              <label htmlFor={fieldId} className="block text-sm font-semibold text-text">
                {COPY.label}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  ref={inputRef}
                  id={fieldId}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="off"
                  spellCheck={false}
                  enterKeyHint="send"
                  required
                  maxLength={254}
                  aria-invalid={status === "error" && !!error ? true : undefined}
                  aria-describedby={cn(status === "error" && error ? errorId : "", consentId) || undefined}
                  className="min-h-[46px] min-w-0 flex-1 rounded-sm border border-[color:var(--color-border-strong)] bg-bg px-3 text-base text-text placeholder:text-muted aria-[invalid=true]:border-danger"
                  placeholder="name@company.com"
                />
                <Button type="submit" disabled={status === "sending"} className="shrink-0">
                  {status === "sending" ? "Sending" : COPY.button}
                </Button>
              </div>

              {/* Honeypot: off-screen, out of the tab order, ignored by
                  people and filled by bots. */}
              <div aria-hidden className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                </label>
              </div>

              <p id={errorId} role="alert" className="text-sm text-danger empty:hidden [&:not(:empty)]:mt-2">
                {status === "error" ? error : ""}
              </p>

              <p id={consentId} className="mt-3 text-xs text-muted">
                {CONSENT_LEAD}{" "}
                <Link href="/privacy" className="text-link underline underline-offset-2 hover:no-underline">
                  privacy policy
                </Link>
                .
              </p>
            </form>
          </div>
        )}
      </section>
    </>
  );
}
