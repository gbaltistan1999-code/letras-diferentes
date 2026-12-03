import { afterEach, describe, expect, it } from "vitest";
import {
  FAVORITES_STORAGE_KEY,
  getFavoritesServerSnapshot,
  getFavoritesSnapshot,
  readFavorites,
  subscribeFavorites,
  toggleFavorite,
  toggleStoredFavorite,
  writeFavorites,
} from "@/lib/favorites";

const store = new Map<string, string>();
Object.defineProperty(globalThis, "window", {
  value: {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    },
  },
  configurable: true,
});

afterEach(() => store.clear());

describe("favorites", () => {
  it("toggles ids", () => {
    expect(toggleFavorite([], "negrito")).toEqual(["negrito"]);
    expect(toggleFavorite(["negrito", "cursiva"], "negrito")).toEqual(["cursiva"]);
  });
  it("saves, reads back and clears", () => {
    writeFavorites(["cursiva", "gotica"]);
    expect(readFavorites()).toEqual(["cursiva", "gotica"]);
    writeFavorites([]);
    expect(store.has(FAVORITES_STORAGE_KEY)).toBe(false);
  });
  it("store: stable snapshot, toggles, saves and notifies", () => {
    const w = globalThis.window as unknown as Record<string, unknown>;
    w.addEventListener = () => {};
    w.removeEventListener = () => {};
    let calls = 0;
    const unsubscribe = subscribeFavorites(() => calls++);
    const first = getFavoritesSnapshot();
    expect(getFavoritesSnapshot()).toBe(first); // same reference until a change
    expect(getFavoritesServerSnapshot()).toEqual([]);
    toggleStoredFavorite("gotica");
    expect(getFavoritesSnapshot()).toEqual(["gotica"]);
    expect(readFavorites()).toEqual(["gotica"]);
    expect(calls).toBe(1);
    toggleStoredFavorite("gotica");
    expect(getFavoritesSnapshot()).toEqual([]);
    unsubscribe();
  });
  it("ignores broken or foreign data", () => {
    store.set(FAVORITES_STORAGE_KEY, "{not json");
    expect(readFavorites()).toEqual([]);
    store.set(FAVORITES_STORAGE_KEY, JSON.stringify(["ok", 3, null]));
    expect(readFavorites()).toEqual(["ok"]);
  });
});
