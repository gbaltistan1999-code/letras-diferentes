"use client";

import { Shuffle } from "lucide-react";
import { useDeferredValue, useId, useMemo, useState } from "react";
import { CopyButton } from "@/components/CopyButton";
import { getStyle } from "@/lib/fonts";
import { personalize, styleGreeting } from "@/lib/phrases";

export interface PhraseSection {
  id: string;
  heading: string;
  phrases: string[];
  /** Short label for the jump links (defaults to the heading). */
  short?: string;
  /** Optional content under the list (e.g. a link to a related page). */
  after?: React.ReactNode;
  /** Phrases the visitor posts about themselves: the name is not inserted. */
  noName?: boolean;
}

const NO_GREETINGS: string[] = [];

const field =
  "block w-full rounded-xl border border-line bg-paper px-4 py-3 text-lg outline-none transition focus:border-accent focus:ring-4 focus:ring-accent-soft";
const chip = (active: boolean) =>
  `rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
    active ? "border-accent bg-accent text-on-accent" : "border-line bg-surface hover:border-ink-soft/40"
  }`;

/**
 * Ready-made phrases with a name field and a letter-style picker: every phrase
 * on the page updates at once. All phrases are server-rendered (search engines
 * read them); the controls only change how they look and what gets copied.
 */
export function PhraseBook({
  greeting,
  alsoGreetings = NO_GREETINGS,
  sections,
  styleIds,
  samplePlaceholder = "Ana",
}: {
  /** The greeting to personalize and style, e.g. "Bom dia". */
  greeting: string;
  /** Other greetings that get the name and the style too, e.g. ["Parabéns"]. */
  alsoGreetings?: string[];
  sections: PhraseSection[];
  /** Letter styles offered ("normal" = no style). */
  styleIds: string[];
  samplePlaceholder?: string;
}) {
  const nameId = useId();
  const [name, setName] = useState("");
  const [styleId, setStyleId] = useState("normal");
  const [randomPick, setRandomPick] = useState<{ text: string; withName: boolean } | null>(null);
  const deferredName = useDeferredValue(name);

  const greetings = useMemo(() => [greeting, ...alsoGreetings], [greeting, alsoGreetings]);
  const render = useMemo(
    () =>
      (phrase: string, withName = true) =>
        styleGreeting(withName ? personalize(phrase, deferredName, greetings) : phrase, styleId, greetings),
    [deferredName, styleId, greetings],
  );
  const all = useMemo(() => sections.flatMap((s) => s.phrases.map((text) => ({ text, withName: !s.noName }))), [sections]);

  function pickRandom() {
    let next = all[Math.floor(Math.random() * all.length)];
    if (all.length > 1) while (next === randomPick) next = all[Math.floor(Math.random() * all.length)];
    setRandomPick(next);
  }

  return (
    <>
      <section aria-label={`Personalizar as frases de ${greeting.toLowerCase()}`} className="rounded-2xl border border-line bg-surface p-4 shadow-sm sm:p-5">
        <label htmlFor={nameId} className="mb-2 block text-sm font-semibold">
          Nome de quem vai receber <span className="font-normal text-ink-soft">(opcional)</span>
        </label>
        <div className="flex gap-2">
          <input
            id={nameId}
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={20}
            placeholder={samplePlaceholder}
            autoComplete="off"
            spellCheck={false}
            className={field}
          />
          <button
            type="button"
            onClick={pickRandom}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-line bg-paper px-3.5 text-sm font-semibold hover:border-accent"
          >
            <Shuffle size={18} aria-hidden />
            <span>
              Frase <span className="hidden sm:inline">aleatória</span>
            </span>
          </button>
        </div>

        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-semibold">Estilo das letras no “{greeting}”</legend>
          <div className="flex flex-wrap gap-2">
            {styleIds.map((id) => (
              <button key={id} type="button" aria-pressed={styleId === id} onClick={() => setStyleId(id)} className={chip(styleId === id)}>
                {id === "normal" ? "Normal" : getStyle(id).transform(greeting, { accents: "plain" })}
              </button>
            ))}
          </div>
        </fieldset>

        {randomPick && (
          <div className="mt-4 flex items-center gap-3 rounded-xl border border-accent bg-accent-soft/40 px-4 py-3" aria-live="polite">
            <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-lg leading-snug [overflow-wrap:anywhere]">
              {render(randomPick.text, randomPick.withName)}
            </p>
            <CopyButton text={render(randomPick.text, randomPick.withName)} label="Copiar frase aleatória" />
          </div>
        )}
        <p className="mt-3 text-xs text-ink-soft">O nome e o estilo mudam todas as frases da página. Nada do que você digita sai do seu navegador.</p>
      </section>

      <nav aria-label="Tipos de frase" className="mt-6 flex flex-wrap gap-2">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-ink-soft transition-colors hover:border-accent hover:text-ink"
          >
            {s.short ?? s.heading}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-12">
        {sections.map((s) => (
          <section key={s.id} aria-labelledby={s.id}>
            <h2 id={s.id} className="scroll-mt-24 text-2xl font-semibold tracking-tight">
              {s.heading}
            </h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {s.phrases.map((p, i) => {
                const text = render(p, !s.noName);
                return (
                  <li key={p} className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                    <p className="min-w-0 flex-1 font-[family-name:var(--font-symbols)] text-lg leading-snug [overflow-wrap:anywhere]">{text}</p>
                    <CopyButton text={text} label={`Copiar frase ${i + 1}: ${s.short ?? s.heading}`} />
                  </li>
                );
              })}
            </ul>
            {s.after && <div className="prose-content mt-4">{s.after}</div>}
          </section>
        ))}
      </div>
    </>
  );
}
