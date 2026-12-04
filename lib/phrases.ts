import { getStyle } from "@/lib/fonts";

/**
 * Helpers for the ready-made phrase pages (/frases-de-bom-dia and future ones):
 * put the visitor's name into a phrase and style only the greeting.
 */

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Cleans a typed name: trims, collapses spaces, capitalizes the first letter, max 20 chars. */
export function cleanName(raw: string): string {
  const name = raw.replace(/\s+/g, " ").trim().slice(0, 20).trim();
  return name ? name[0].toLocaleUpperCase("pt-BR") + name.slice(1) : "";
}

/**
 * Puts a name into a phrase:
 *  - "Bom dia! Que hoje seja leve." → "Bom dia, Ana! Que hoje seja leve."
 *  - "Um novo dia… Bom dia!"         → "Um novo dia… Bom dia, Ana!"
 *  - anything else                   → "Ana, bom dia, meu amor! …"
 */
export function personalize(phrase: string, rawName: string, greeting: string): string {
  const name = cleanName(rawName);
  if (!name) return phrase;
  const bare = new RegExp(`${escape(greeting)}([!.])`);
  if (bare.test(phrase)) return phrase.replace(bare, `${greeting}, ${name}$1`);
  return `${name}, ${phrase[0].toLocaleLowerCase("pt-BR")}${phrase.slice(1)}`;
}

/**
 * Applies a letter style to the greeting only ("Bom dia" plus a short ", Name"
 * after it), so the rest of the phrase stays easy to read. "normal" = no style.
 */
export function styleGreeting(phrase: string, styleId: string, greeting: string): string {
  if (styleId === "normal") return phrase;
  const match = new RegExp(`${escape(greeting)}(?:, [^!.?,]{1,25})?`, "i").exec(phrase);
  if (!match) return phrase;
  const styled = getStyle(styleId).transform(match[0], { accents: "plain" });
  return phrase.slice(0, match.index) + styled + phrase.slice(match.index + match[0].length);
}
