/** A link that a Markdown file holds. */
interface Link {
  /** The line of the file that holds it, counted from 1. */
  readonly line: number;
  /** Where it points, as written. */
  readonly target: string;
}

const fence = /^\s*(?:```|~~~)/u;
const inlineCode = /`[^`\n]*`/gu;
const inlineLink =
  /\[[^\]]*\]\(\s*<?(?<target>[^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/gu;
const atImport = /^@(?<target>\S+)$/u;
const heading = /^#{1,6}\s+(?<text>.*?)\s*#*\s*$/u;
const linkInHeading = /\[(?<text>[^\]]*)\]\([^)]*\)/gu;

/**
 * The lines of `markdown` that are prose, each with its number, counted
 * from 1: those outside fenced code blocks.
 */
function proseLines(markdown: string): readonly (readonly [number, string])[] {
  const lines: (readonly [number, string])[] = [];
  let fenced = false;
  for (const [index, line] of markdown.split("\n").entries()) {
    if (fence.test(line)) {
      fenced = !fenced;
    } else if (!fenced) {
      lines.push([index + 1, line]);
    }
  }
  return lines;
}

/**
 * The links of `markdown`: its inline links, and each line that is `@` and
 * a path, with which an agent guide imports a file. Code is left out.
 */
function linksIn(markdown: string): readonly Link[] {
  const links: Link[] = [];
  for (const [line, text] of proseLines(markdown)) {
    const imported = atImport.exec(text)?.groups?.["target"];
    if (imported === undefined) {
      for (const match of text
        .replaceAll(inlineCode, "")
        .matchAll(inlineLink)) {
        const target = match.groups?.["target"];
        if (target !== undefined) {
          links.push({ line, target });
        }
      }
    } else {
      links.push({ line, target: imported });
    }
  }
  return links;
}

/** The anchor that GitHub gives the heading `text`, before it numbers a repeat. */
function anchorOf(text: string): string {
  return text
    .replaceAll(linkInHeading, "$<text>")
    .toLowerCase()
    .replaceAll(/[^\p{L}\p{N}\s_-]/gu, "")
    .replaceAll(/\s/gu, "-");
}

/** A heading of a Markdown file. */
interface Heading {
  /** The anchor that GitHub gives it: a repeat gets `-1`, `-2`, and so on. */
  readonly anchor: string;
  /** How deep it is: 1 for `#`, 2 for `##`. */
  readonly depth: number;
  /** Its text, as written. */
  readonly text: string;
}

const headingMarks = /^#+/u;

/** The headings of `markdown`, in their order, each with its anchor. */
function headingsIn(markdown: string): readonly Heading[] {
  const headings: Heading[] = [];
  const seen = new Map<string, number>();
  for (const [, line] of proseLines(markdown)) {
    const text = heading.exec(line)?.groups?.["text"];
    if (text !== undefined) {
      const anchor = anchorOf(text);
      const repeats = seen.get(anchor) ?? 0;
      seen.set(anchor, repeats + 1);
      headings.push({
        anchor: repeats === 0 ? anchor : `${anchor}-${repeats}`,
        depth: headingMarks.exec(line.trimStart())?.[0].length ?? 1,
        text,
      });
    }
  }
  return headings;
}

/**
 * The anchors of the headings of `markdown`, as GitHub writes them: a
 * repeated heading gets `-1`, `-2`, and so on.
 */
function anchorsIn(markdown: string): ReadonlySet<string> {
  return new Set(headingsIn(markdown).map((one: Heading) => one.anchor));
}

export { anchorOf, anchorsIn, headingsIn, linksIn, proseLines };
export type { Heading, Link };
