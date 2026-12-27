"use client";

import type { ReactElement, ReactNode } from "react";
import { checkIcon, copyIcon } from "@/chrome/icons.tsx";
import { IconButton } from "@lynstack/gom-react/icon-button";
import type { Run } from "@/playground/code-of.ts";
import { textOf } from "@/playground/code-of.ts";
import { useCopy } from "@/code/use-copy.ts";
import { useReach } from "@/chrome/use-reach.ts";

/** The color of each kind of run, as the docs color code: a token of the theme, by the variables of the site's stylesheet. */
const COLORS: Readonly<Record<Run["kind"], string>> = {
  equals: "text-(--code-token-keyword)",
  plain: "text-(--code-foreground)",
  string: "text-(--code-token-string-expression)",
  tag: "text-(--code-token-constant)",
};

/** Each run of `runs` in its color, known by how many characters of the code are before it. */
function coloredOf(runs: readonly Run[]): readonly ReactElement[] {
  return runs.map((run: Run, at: number) => {
    const before = textOf(runs.slice(0, at)).length;
    return (
      <span className={COLORS[run.kind]} key={before}>
        {run.text}
      </span>
    );
  });
}

/**
 * The code of a playground, colored as the docs color code, beside the
 * button that copies it. A line longer than the block scrolls sideways,
 * and the keys can scroll it.
 */
function PlaygroundCode(props: { readonly runs: readonly Run[] }): ReactNode {
  const block = useReach<HTMLPreElement>();
  const { copied, copy } = useCopy("Copied the code");
  return (
    <div className="flex items-start gap-2 border-t border-border py-2 ps-4 pe-2">
      <pre
        className="min-w-0 flex-1 overflow-x-auto py-1.5 font-mono text-[0.8125rem]/6 whitespace-pre focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        data-playground-code
        ref={block}
      >
        <code>{coloredOf(props.runs)}</code>
      </pre>
      <IconButton
        label={copied ? "Copied" : "Copy the code"}
        onClick={() => {
          copy(textOf(props.runs));
        }}
        size="sm"
        variant="ghost"
      >
        {copied ? checkIcon() : copyIcon()}
      </IconButton>
    </div>
  );
}

export { PlaygroundCode };
