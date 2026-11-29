"use client";

import * as React from "react";

/**
 * True while the scene is worth animating: at least partly on screen and the
 * tab is visible. Scenes pause their clock and their CSS motion otherwise, so
 * a scene you have scrolled past costs nothing.
 */
export function useOnScreen(ref: React.RefObject<Element | null>) {
  const [onScreen, setOnScreen] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let inView = false;
    const update = () => setOnScreen(inView && document.visibilityState === "visible");
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        update();
      },
      { threshold: 0.15 }
    );
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, [ref]);

  return onScreen;
}

/**
 * Calls `onTick` every `ms` while `running`. The callback is read through a
 * ref, so the interval is not torn down when the scene re-renders.
 */
export function useTicker(running: boolean, ms: number, onTick: () => void) {
  const cb = React.useRef(onTick);
  React.useEffect(() => {
    cb.current = onTick;
  });
  React.useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => cb.current(), ms);
    return () => window.clearInterval(id);
  }, [running, ms]);
}
