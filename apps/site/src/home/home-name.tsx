import { LOGO_BOX, LOGO_KNOB, LOGO_PIECES } from "@/chrome/logo.tsx";
import type { ReactElement, ReactNode } from "react";

/** The layers of the library, from the lid of the jar down, each beside the piece of the mark that stands for it. */
const LAYERS = ["Components", "Recipes", "Themes", "Tokens"] as const;

/** The two words in the name, as a dictionary would enter them. */
const WORDS = [
  {
    kind: "noun",
    means: "Ceramics: clay shaped by hand, glazed, and fired until it holds.",
    word: "gốm",
  },
  { kind: "verb", means: "To gather.", word: "gom" },
] as const;

/** The layers of the library, each at the height of its piece of the mark, with a line toward it. */
function layers(): ReactNode {
  return (
    <ol className="grid h-28 grid-rows-[0.9fr_1fr_1fr_1.1fr] font-mono text-xs text-muted-foreground sm:h-36">
      {LAYERS.map((layer: string) => (
        <li
          className="flex items-center gap-2 before:h-px before:w-6 before:bg-input"
          key={layer}
        >
          {layer}
        </li>
      ))}
    </ol>
  );
}

/** The mark of Gốm, large, with the layer that each of its four pieces stands for. */
function mark(): ReactNode {
  return (
    <div className="flex items-center justify-center gap-4 rounded-2xl border border-border bg-card bg-[radial-gradient(var(--color-border)_1px,transparent_1px)] bg-size-[16px_16px] px-4 py-10 sm:gap-6 sm:px-6">
      <svg
        aria-hidden="true"
        className="size-28 shrink-0 fill-primary sm:size-36"
        viewBox={LOGO_BOX}
      >
        <circle
          cx={LOGO_KNOB.across}
          cy={LOGO_KNOB.down}
          r={LOGO_KNOB.radius}
        />
        {LOGO_PIECES.map((piece: string) => (
          <path d={piece} key={piece} />
        ))}
      </svg>
      {layers()}
    </div>
  );
}

/** One word of the name: the word, what kind of word it is, and what it means. */
function entryOf(entry: (typeof WORDS)[number]): ReactElement {
  return (
    <div className="border-t border-border pt-5" key={entry.word}>
      <dt className="flex items-baseline gap-3">
        <span className="text-3xl/10 font-semibold tracking-tight" lang="vi">
          {entry.word}
        </span>
        <span className="text-sm text-muted-foreground">
          Vietnamese, {entry.kind}
        </span>
      </dt>
      <dd className="mt-2 leading-7">{entry.means}</dd>
    </div>
  );
}

/** What the two words have to do with the library, and with the name of its packages. */
function both(): ReactNode {
  return (
    <p className="mt-6 border-t border-border pt-5 leading-7 text-muted-foreground">
      The library is both. Each control is shaped once, with care, and all of
      them are gathered in one place, so every app is made of the same clay. A
      package name carries no accents, which is why you install{" "}
      <code className="font-mono text-[0.875em] text-foreground">gom</code>.
    </p>
  );
}

/**
 * What the name means: the two Vietnamese words in it, as a dictionary
 * enters them, beside the mark, whose four pieces stack as the layers
 * of the library do.
 */
function HomeName(): ReactNode {
  return (
    <div className="mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-10 lg:grid-cols-2">
      <div>
        <dl className="grid gap-6">
          {WORDS.map((entry: (typeof WORDS)[number]) => entryOf(entry))}
        </dl>
        {both()}
      </div>
      {mark()}
    </div>
  );
}

export { HomeName };
