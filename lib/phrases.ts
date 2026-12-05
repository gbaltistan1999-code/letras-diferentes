import { getStyle } from "@/lib/fonts";

/**
 * Helpers for the ready-made phrase pages (/frases-de-bom-dia,
 * /frases-de-aniversario): put the visitor's name into a phrase and style only
 * the greeting. A greeting can be one string or several alternatives
 * (["Feliz aniversário", "Parabéns"]); the first one is the main greeting.
 */
export type Greeting = string | readonly string[];

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const list = (g: Greeting): readonly string[] => (typeof g === "string" ? [g] : g);
const alternation = (g: Greeting) => list(g).map(escape).join("|");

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
export function personalize(phrase: string, rawName: string, greeting: Greeting): string {
  const name = cleanName(rawName);
  if (!name) return phrase;
  const bare = new RegExp(`(${alternation(greeting)})([!.])`);
  if (bare.test(phrase)) return phrase.replace(bare, `$1, ${name}$2`);
  return `${name}, ${phrase[0].toLocaleLowerCase("pt-BR")}${phrase.slice(1)}`;
}

/**
 * Applies a letter style to the greeting only (the first greeting in the
 * phrase plus a short ", Name" after it), so the rest of the phrase stays easy
 * to read. "normal" = no style.
 */
export function styleGreeting(phrase: string, styleId: string, greeting: Greeting): string {
  if (styleId === "normal") return phrase;
  const match = new RegExp(`(?:${alternation(greeting)})(?:, [^!.?,]{1,25})?`, "i").exec(phrase);
  if (!match) return phrase;
  const styled = getStyle(styleId).transform(match[0], { accents: "plain" });
  return phrase.slice(0, match.index) + styled + phrase.slice(match.index + match[0].length);
}
