"use client";

import { Check } from "lucide-react";
import { SpriteIcon } from "@/components/IconSprite";
import { useEffect, useRef, useState } from "react";
import { copyText } from "@/lib/clipboard";

/** Announces copy results to screen readers through one shared live region. */
function announce(message: string) {
  const region = document.getElementById("copy-status");
  if (!region) return;
  region.textContent = "";
  // Re-setting after a tick makes repeated identical messages announce again.
  window.setTimeout(() => {
    region.textContent = message;
  }, 50);
}

export function CopyButton({
  text,
  label,
  idleText = "Copiar",
  large = false,
}: {
  text: string;
  label: string;
  /** Visible text before copying (default "Copiar"). */
  idleText?: string;
  /** Full-width, taller primary button. */
  large?: boolean;
}) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function handleClick() {
    const ok = await copyText(text);
    setState(ok ? "copied" : "error");
    announce(ok ? "Copiado!" : "Não foi possível copiar. Selecione o texto e copie manualmente.");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1500);
  }

  const copied = state === "copied";

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 font-semibold transition-colors ${
        large ? "h-12 w-full rounded-xl px-4 text-base" : "h-10 min-w-[6.5rem] rounded-lg px-3 text-sm"
      } ${
        copied
          ? "bg-accent text-on-accent"
          : state === "error"
            ? "bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200"
            : large
              ? "bg-accent text-on-accent hover:opacity-90"
              : "bg-accent-soft text-accent-strong hover:bg-accent hover:text-on-accent"
      }`}
    >
      {copied ? <Check size={large ? 18 : 16} aria-hidden /> : <SpriteIcon id="copy" size={large ? 18 : 16} />}
      <span aria-hidden>{copied ? "Copiado!" : state === "error" ? "Erro" : idleText}</span>
    </button>
  );
}

/** Polite live region used by every CopyButton. Render once per page (in the layout). */
export function CopyStatus() {
  return <p id="copy-status" role="status" aria-live="polite" className="sr-only" />;
}
