/**
 * When the email-capture card may appear (decision 37).
 *
 * The rules, and why (sources in the report that introduced this file):
 *
 * - Engagement first. Benchmarks show the exact delay barely matters
 *   (Popupsmart 2026: 0-5 s vs 21-60 s, no measurable difference), but a
 *   prompt that waits for intent reaches readers, not bouncers. Our buyers
 *   are senior and wary of being sold to, so the bar is high: 40 seconds of
 *   time with the tab visible, counted across pages in this visit, AND half
 *   of the current page read. Desktop also fires on exit intent once the
 *   visitor has spent 20 seconds, because that is the last chance to ask.
 * - Once. At most one showing per visit. 30 days of silence after a
 *   dismissal, 365 after a sign-up (frequency data: conversion falls from
 *   the third view, and repeat prompts read as nagging).
 * - Never where it gets in the way: on the pages where people are already
 *   writing to us or reading legal text, while a dialog or the phone menu is
 *   open, or before the visitor has had a chance to read anything.
 */

export const EXCLUDED_PREFIXES = ["/contact", "/book", "/privacy", "/terms", "/ai-governance"];

export const ACTIVE_SECONDS = 40;
export const EXIT_INTENT_MIN_SECONDS = 20;
export const SCROLL_DEPTH = 0.5;

export const DISMISS_DAYS = 30;
export const SIGNUP_DAYS = 365;

const DAY = 24 * 60 * 60 * 1000;
const STORE_KEY = "qx-capture";
const SESSION_TIME_KEY = "qx-capture-t";
const SESSION_SHOWN_KEY = "qx-capture-shown";

type Stored = { state: "dismissed" | "subscribed"; at: number };

export function isExcluded(pathname: string): boolean {
  const p = pathname.replace(/\/$/, "") || "/";
  return EXCLUDED_PREFIXES.some((x) => p === x || p.startsWith(`${x}/`));
}

/** True while the visitor is still inside a dismissal or sign-up quiet period. */
export function isSuppressed(now = Date.now()): boolean {
  try {
    if (sessionStorage.getItem(SESSION_SHOWN_KEY)) return true;
  } catch {
    /* storage blocked: fall through */
  }
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return false;
    const v = JSON.parse(raw) as Partial<Stored>;
    if (typeof v.at !== "number") return false;
    const days = v.state === "subscribed" ? SIGNUP_DAYS : DISMISS_DAYS;
    return now - v.at < days * DAY;
  } catch {
    return false;
  }
}

export function remember(state: Stored["state"]) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify({ state, at: Date.now() } satisfies Stored));
  } catch {
    /* private mode: the session flag below still stops a repeat this visit */
  }
}

export function markShown() {
  try {
    sessionStorage.setItem(SESSION_SHOWN_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function readActiveSeconds(): number {
  try {
    const n = Number(sessionStorage.getItem(SESSION_TIME_KEY));
    return Number.isFinite(n) ? n : 0;
  } catch {
    return 0;
  }
}

export function writeActiveSeconds(n: number) {
  try {
    sessionStorage.setItem(SESSION_TIME_KEY, String(n));
  } catch {
    /* ignore */
  }
}

/** Something else already has the visitor's attention. */
export function somethingElseOpen(): boolean {
  return Boolean(document.querySelector("dialog[open], #mobile-menu"));
}
