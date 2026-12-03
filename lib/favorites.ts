/**
 * Favorite styles (the ♡ on each result card). Kept only in the visitor's own
 * browser (localStorage) — never sent anywhere. Listed in the cookie policy.
 */
export const FAVORITES_STORAGE_KEY = "ld-favoritos";

export function readFavorites(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function writeFavorites(ids: string[]): void {
  try {
    if (ids.length) window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(ids));
    else window.localStorage.removeItem(FAVORITES_STORAGE_KEY);
  } catch {
    // Private mode or blocked storage: favorites just last until the page closes.
  }
}

/*
 * A tiny external store so components can read favorites with React's
 * useSyncExternalStore (no setState-in-effect, no hydration mismatch).
 * The in-memory copy also keeps favorites working for the session when
 * localStorage is blocked.
 */
const NO_FAVORITES: string[] = [];
let current: string[] | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const l of listeners) l();
}

function onStorage(e: StorageEvent) {
  if (e.key !== FAVORITES_STORAGE_KEY) return;
  current = readFavorites();
  emit();
}

export function subscribeFavorites(listener: () => void): () => void {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** Client snapshot: the same array until favorites change. */
export function getFavoritesSnapshot(): string[] {
  return (current ??= readFavorites());
}

/** Server snapshot: no favorites, so the first client render matches the HTML. */
export function getFavoritesServerSnapshot(): string[] {
  return NO_FAVORITES;
}

/** Toggles a favorite, saves it and notifies every subscribed component. */
export function toggleStoredFavorite(id: string): void {
  current = toggleFavorite(getFavoritesSnapshot(), id);
  writeFavorites(current);
  emit();
}

/** Adds the id if missing, removes it if present. */
export function toggleFavorite(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
}
