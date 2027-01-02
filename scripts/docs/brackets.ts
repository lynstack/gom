/** Where a part of TypeScript, read as text, ends: outside the brackets that it opens. */

const OPENS = new Set(["(", "{", "[", "<"]);
const CLOSES = new Set([")", "}", "]"]);

/** Where the part of `text` that starts at `from` ends: at the first `end` outside brackets. */
function endOf(text: string, from: number, end: string): number {
  let depth = 0;
  for (let at = from; at < text.length; at += 1) {
    const char = text.charAt(at);
    // The `>` of an arrow closes no bracket.
    const closes = CLOSES.has(char) || (char === ">" && text[at - 1] !== "=");
    if (char === end && depth === 0) {
      return at;
    }
    depth += Number(OPENS.has(char)) - Number(closes);
  }
  return text.length;
}

/** The parts of `text` that each `separator` outside brackets ends, and the rest. */
function partsOf(text: string, separator: string): readonly string[] {
  const parts: string[] = [];
  let from = 0;
  while (from <= text.length) {
    const to = endOf(text, from, separator);
    parts.push(text.slice(from, to));
    from = to + 1;
  }
  return parts;
}

export { endOf, partsOf };
