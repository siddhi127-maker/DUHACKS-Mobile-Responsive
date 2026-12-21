"use client";

import { useSyncExternalStore } from "react";
import { RACE_TARGET_ISO } from "@/data/raceData";

export type CountdownTuple = [string, string, string, string];

const INITIAL_PARTS: CountdownTuple = ["00", "00", "00", "00"];
const TARGET_MS = new Date(RACE_TARGET_ISO).getTime();

let currentParts: CountdownTuple = INITIAL_PARTS;
let intervalId: number | null = null;
let visibilityBound = false;
const listeners = new Set<() => void>();

function computeParts(): CountdownTuple {
  const s = Math.max(0, Math.floor((TARGET_MS - Date.now()) / 1000));
  return [
    String(Math.floor(s / 86400)).padStart(2, "0"),
    String(Math.floor((s % 86400) / 3600)).padStart(2, "0"),
    String(Math.floor((s % 3600) / 60)).padStart(2, "0"),
    String(s % 60).padStart(2, "0"),
  ];
}

function partsEqual(a: CountdownTuple, b: CountdownTuple) {
  return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3];
}

function stopTicker() {
  if (intervalId !== null && typeof window !== "undefined") {
    window.clearInterval(intervalId);
    intervalId = null;
  }
}

function tick() {
  const next = computeParts();
  if (!partsEqual(currentParts, next)) {
    currentParts = next;
    listeners.forEach((fn) => fn());
  }
  if (Date.now() >= TARGET_MS) {
    stopTicker();
  }
}

function handleVisibilityChange() {
  if (typeof document === "undefined") return;
  if (document.hidden) {
    stopTicker();
  } else if (listeners.size > 0) {
    tick();
    ensureTicker();
  }
}

function ensureTicker() {
  if (typeof window === "undefined") return;
  if (Date.now() >= TARGET_MS) return;
  if (typeof document !== "undefined" && document.hidden) return;
  if (intervalId === null) {
    intervalId = window.setInterval(tick, 1000);
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);

  if (typeof window !== "undefined") {
    tick();
    ensureTicker();
    if (!visibilityBound && typeof document !== "undefined") {
      visibilityBound = true;
      document.addEventListener("visibilitychange", handleVisibilityChange);
    }
  }

  return () => {
    listeners.delete(callback);
    if (listeners.size === 0) {
      stopTicker();
      if (visibilityBound && typeof document !== "undefined") {
        visibilityBound = false;
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      }
    }
  };
}

function getSnapshot(): CountdownTuple {
  return currentParts;
}

function getServerSnapshot(): CountdownTuple {
  return INITIAL_PARTS;
}

export function useCountdown(): CountdownTuple {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
