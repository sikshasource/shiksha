import { useSyncExternalStore } from "react";

const key = "shiksha.learning-hub.v1";
const channel = "shiksha:learning-hub";
const empty = { saved: [], recent: [], progress: {} };
let lastRaw;
let lastSnapshot = empty;
let memoryOnly = false;

function read() {
  if (memoryOnly) return lastSnapshot;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === lastRaw) return lastSnapshot;
    lastRaw = raw;
    const state = JSON.parse(raw);
    lastSnapshot = {
      saved: Array.isArray(state?.saved) ? state.saved.filter((id) => typeof id === "string") : [],
      recent: Array.isArray(state?.recent) ? state.recent.filter((id) => typeof id === "string") : [],
      progress: state?.progress && typeof state.progress === "object" ? state.progress : {},
    };
  } catch {
    // Keep the in-memory state usable when persistence is unavailable.
  }
  return lastSnapshot;
}

function subscribe(listener) {
  const onStorage = (event) => {
    if (event.key === key || event.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(channel, listener);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(channel, listener);
  };
}

function write(update) {
  lastSnapshot = update(read());
  if (!memoryOnly) {
    try {
      lastRaw = JSON.stringify(lastSnapshot);
      window.localStorage.setItem(key, lastRaw);
    } catch {
      memoryOnly = true;
    }
  }
  window.dispatchEvent(new Event(channel));
}

export function useHubProgress() {
  return useSyncExternalStore(subscribe, read, () => empty);
}

export function toggleSaved(id) {
  write((state) => ({
    ...state,
    saved: state.saved.includes(id) ? state.saved.filter((entry) => entry !== id) : [...state.saved, id],
  }));
}

export function recordVisit(id) {
  write((state) => ({ ...state, recent: [id, ...state.recent.filter((entry) => entry !== id)].slice(0, 12) }));
}

export function setProgress(id, update) {
  write((state) => ({ ...state, progress: { ...state.progress, [id]: update(state.progress[id] ?? {}) } }));
}
