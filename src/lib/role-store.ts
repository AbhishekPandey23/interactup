import type { RoleId } from "@/content/types";

// The visitor's chosen path, shared by the role picker and the 3D hero.
// Saved in localStorage as a per-browser convenience; kept in memory when storage is blocked.

const STORAGE_KEY = "interactup-role";
const EVENT = "interactup-role-change";
let memoryRole: string | null = null;

export function readRole(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? memoryRole;
  } catch {
    // Storage can be blocked (private mode, strict settings); fall back to this visit's choice.
    return memoryRole;
  }
}

export function setRole(id: RoleId) {
  memoryRole = id;
  try {
    window.localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Storage blocked: the in-memory choice still applies for this visit.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function subscribeRole(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(EVENT, onChange);
  };
}
