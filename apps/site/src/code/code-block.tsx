import type { Line, Token } from "@/code/highlight.ts";
import type { ReactElement, ReactNode } from "react";
import { CodeScroll } from "@/code/code-scroll.tsx";
import { CopyButton } from "@/code/copy-button.tsx";
import { linesOf } from "@/code/highlight.ts";

/** One line of code: its runs, each in its color. */
function lineOf(line: Line): ReactElement {
  return (
    <span className="block min-h-6" key={line.offset}>
      {line.tokens.map((token: Token) => (
        <span key={token.offset} style={{ color: token.color }}>
          {token.content}
        </span>
      ))}
    </span>
  );
}

/**
 * A block of code, colored on the server, under a button that copies it.
 * A line longer than the block scrolls sideways.
 */
async function CodeBlock(props: {
  readonly code: string;
  readonly language: string;
}): Promise<ReactNode> {
  const code = props.code.trimEnd();
  const lines = await linesOf(code, props.language);
  return (
    <div className="group/code relative">
      <CodeScroll>{lines.map((line: Line) => lineOf(line))}</CodeScroll>
      <CopyButton code={code} />
    </div>
  );
}

export { CodeBlock };
