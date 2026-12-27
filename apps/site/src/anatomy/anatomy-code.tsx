import type { ReactElement, ReactNode } from "react";
import type { LitLine } from "@/anatomy/anatomy-lights.ts";
import type { Token } from "@/code/highlight.ts";

/** One line of the code, lit while it writes the part that is lit. */
function lineOf(lit: LitLine, part: number): ReactElement {
  return (
    <span
      className="block min-h-6.5 px-5 [transition:background-color_150ms,box-shadow_150ms] data-lit:bg-primary/10 data-lit:shadow-[inset_2px_0_0_var(--color-primary)]"
      data-lit={lit.lights.includes(part) ? "" : undefined}
      key={lit.line.offset}
    >
      {lit.line.tokens.map((token: Token) => (
        <span key={token.offset} style={{ color: token.color }}>
          {token.content}
        </span>
      ))}
    </span>
  );
}

/**
 * How an app writes the parts of a component: the lines that write the
 * part that is lit are lit too. A line too long for its place wraps, so
 * that nothing scrolls sideways.
 */
function AnatomyCode(props: {
  readonly lines: readonly LitLine[];
  /** The number of the part that is lit, from 1, or 0 for none. */
  readonly lit: number;
}): ReactNode {
  return (
    <div className="min-w-0 border-t border-border bg-card md:border-s md:border-t-0">
      <p className="px-5 pt-3.5 text-xs font-medium text-muted-foreground">
        How an app writes it
      </p>
      <pre className="pt-2 pb-4 font-mono text-[0.8125rem]/6.5 wrap-anywhere whitespace-pre-wrap">
        <code>
          {props.lines.map((line: LitLine) => lineOf(line, props.lit))}
        </code>
      </pre>
    </div>
  );
}

export { AnatomyCode };
