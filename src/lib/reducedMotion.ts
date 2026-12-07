"use client";

import { useSyncExternalStore } from "react";

// prefers-reduced-motion without breaking hydration: the server doesn't know the preference,
// so hydration uses "no preference" (same as the server HTML)
// and React re-renders right away with the browser's real value.
// (Motion's useReducedMotion already returns the real value during hydration, and React doesn't patch
// mismatched attributes: with reduced motion, headings and buttons stayed hidden.)
const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

export function useReduceMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
