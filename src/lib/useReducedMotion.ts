"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

let cachedMql: MediaQueryList | null = null;

function getMql(): MediaQueryList | null {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }
  if (!cachedMql) {
    cachedMql = window.matchMedia(QUERY);
  }
  return cachedMql;
}

function subscribe(callback: () => void) {
  const mql = getMql();
  if (!mql) return () => {};

  if (typeof mql.addEventListener === "function") {
    mql.addEventListener("change", callback);
    return () => mql.removeEventListener("change", callback);
  }

  // Legacy Safari < 14 fallback
  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function getSnapshot() {
  return getMql()?.matches ?? false;
}

function getServerSnapshot() {
  return false;
}

export function useReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
