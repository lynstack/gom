import type { Line, Token } from "@/code/highlight.ts";
import type { ListedPart } from "@scripts/docs/components.ts";

/** A line of the code that writes a component, with the numbers of the parts it writes, from 1. */
interface LitLine {
  readonly line: Line;
  readonly lights: readonly number[];
}

/** A run of what a part is: its text, and whether it names code. */
interface Run {
  readonly code: boolean;
  readonly text: string;
}

/** One part as the list of an anatomy draws it: what its page lists, with what it is cut where it names code. */
interface DrawnPart extends ListedPart {
  /** What it is, in runs: words, and what they name of the code. */
  readonly runs: readonly Run[];
}

/** Whether a line of code writes a part. */
type Writes = (line: string) => boolean;

/**
 * Whether a line of code writes `part`: it holds the tag of the
 * component that draws it, or the prop that gives it. Never for a part
 * that an app does not write.
 */
function writes(part: ListedPart): Writes {
  const tag = /^<(?<name>\w+)>$/u.exec(part.from)?.groups?.["name"];
  const prop = /^\w+$/u.test(part.from) ? part.from : undefined;
  const held =
    tag === undefined ? String.raw`\b${prop ?? ""}=` : String.raw`</?${tag}\b`;
  return (line: string) =>
    (tag ?? prop) !== undefined && new RegExp(held, "u").test(line);
}

/** Each of `lines` with the parts of `parts` that it writes. */
function litLines(
  lines: readonly Line[],
  parts: readonly ListedPart[],
): readonly LitLine[] {
  const written = parts.map((part: ListedPart) => writes(part));
  return lines.map((line: Line) => {
    const text = line.tokens.map((token: Token) => token.content).join("");
    return {
      lights: written.flatMap((holds: Writes, at: number) =>
        holds(text) ? [at + 1] : [],
      ),
      line,
    };
  });
}

/** Each of `parts` as the list draws it: a link is its words, since a part is a button, which holds no link. */
function drawnParts(parts: readonly ListedPart[]): readonly DrawnPart[] {
  return parts.map((part: ListedPart) => ({
    ...part,
    runs: part.says
      .replaceAll(/\[(?<words>[^\]]*)\]\([^)]*\)/gu, "$<words>")
      .split(/(?<code>`[^`]*`)/u)
      .filter((piece: string) => piece !== "")
      .map((piece: string) => ({
        code: piece.startsWith("`"),
        text: piece.replaceAll("`", ""),
      })),
  }));
}

export { drawnParts, litLines };
export type { DrawnPart, LitLine, Run };
