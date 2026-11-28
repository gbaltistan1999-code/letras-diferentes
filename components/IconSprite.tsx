/**
 * Icons that repeat on every result card (Copy ×150+, Heart ×70+ on the big
 * generator pages). Inlining the full lucide SVG each time added ~85 KB of HTML,
 * so they are defined once here and referenced with <use>. Paths are copied
 * from lucide-react (copy, heart); keep them in sync if the icons change.
 *
 * Render <IconSprite /> once per page (in the layout).
 */
export function IconSprite() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}>
      <symbol id="i-copy" viewBox="0 0 24 24">
        <rect width="14" height="14" x="8" y="8" rx="2" ry="2" />
        <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
      </symbol>
      <symbol id="i-heart" viewBox="0 0 24 24">
        <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
      </symbol>
    </svg>
  );
}

/** A sprite icon drawn like a lucide icon (stroke 2, round caps). `fill` is inherited by the symbol. */
export function SpriteIcon({ id, size, fill = "none" }: { id: "copy" | "heart"; size: number; fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      fill={fill}
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <use href={`#i-${id}`} />
    </svg>
  );
}
