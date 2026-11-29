"use client";

/**
 * Decides when the email-capture card appears. Rules and reasons are in
 * ./rules.ts. This part is a few timers and two listeners; the card itself
 * (form, copy, styles) is split into its own chunk and only downloaded when
 * the rules say yes, so it costs nothing on first paint and nothing for the
 * visitors who never see it. It renders nothing until then, and the card is
 * position: fixed, so there is no layout shift either way.
 *
 * Test hook: `?qxcapture=fast` cuts the time thresholds to 3 s (exit intent
 * to 1 s). It changes nothing else: the scroll rule, the excluded pages and
 * the 30/365-day quiet periods all still apply, so it is harmless if someone
 * finds it in production.
 */
import * as React from "react";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import {
  ACTIVE_SECONDS,
  EXIT_INTENT_MIN_SECONDS,
  SCROLL_DEPTH,
  isExcluded,
  isSuppressed,
  markShown,
  readActiveSeconds,
  remember,
  somethingElseOpen,
  writeActiveSeconds,
} from "./rules";

const CaptureCard = dynamic(() => import("./CaptureCard").then((m) => m.CaptureCard), {
  ssr: false,
});

function scrolledFraction(): number {
  const doc = document.documentElement;
  const max = doc.scrollHeight - window.innerHeight;
  // A page that fits on one screen has been read to the end by arriving.
  if (max <= 0) return 1;
  return Math.min(1, window.scrollY / max);
}

export function EmailCapture() {
  const pathname = usePathname() ?? "/";
  const [show, setShow] = React.useState(false);
  // Hidden for the moment because a dialog or the menu opened over it. Not a
  // dismissal: it comes back when that closes.
  const [paused, setPaused] = React.useState(false);
  const excluded = isExcluded(pathname);

  React.useEffect(() => {
    if (show || excluded) return;
    if (isSuppressed()) return;

    const fast = new URLSearchParams(window.location.search).get("qxcapture") === "fast";
    const needSeconds = fast ? 3 : ACTIVE_SECONDS;
    const exitSeconds = fast ? 1 : EXIT_INTENT_MIN_SECONDS;

    let seconds = readActiveSeconds();
    let maxScroll = scrolledFraction();
    let done = false;

    const fire = () => {
      if (done || somethingElseOpen() || isSuppressed()) return;
      done = true;
      markShown();
      setShow(true);
    };

    const check = () => {
      if (seconds >= needSeconds && maxScroll >= SCROLL_DEPTH) fire();
    };

    const tick = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      seconds += 1;
      writeActiveSeconds(seconds);
      check();
    }, 1000);

    const onScroll = () => {
      const f = scrolledFraction();
      if (f > maxScroll) {
        maxScroll = f;
        check();
      }
    };

    // Exit intent: the pointer leaves through the top of the window, towards
    // the tabs or the address bar. Desktop pointers only; phones have no
    // equivalent signal worth trusting.
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const onLeave = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 0) return;
      if (seconds >= exitSeconds) fire();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) document.documentElement.addEventListener("mouseleave", onLeave);
    return () => {
      done = true;
      window.clearInterval(tick);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [pathname, show, excluded]);

  // Step aside while a dialog or the phone menu is open.
  React.useEffect(() => {
    if (!show) return;
    const update = () => setPaused(somethingElseOpen());
    update();
    const mo = new MutationObserver(update);
    mo.observe(document.body, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    return () => mo.disconnect();
  }, [show]);

  // Closing the card after signing up must not downgrade the 365-day quiet
  // period to the 30-day one.
  const joined = React.useRef(false);

  const dismiss = React.useCallback(() => {
    if (!joined.current) remember("dismissed");
    setShow(false);
  }, []);

  const subscribed = React.useCallback(() => {
    joined.current = true;
    remember("subscribed");
  }, []);

  if (!show || excluded) return null;
  return <CaptureCard hidden={paused} onDismiss={dismiss} onSubscribed={subscribed} />;
}
