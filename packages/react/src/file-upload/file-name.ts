/** The longest end that a name keeps, in characters, with its dot: `.sqlite3` is one, and what follows the dot of a sentence is not. */
const LONGEST_END = 8;

/**
 * The two parts of the name of a file: what may be cut when it is too
 * long for its line, and its extension, which is always shown. A name
 * with no extension, or that is one, `.env`, has no second part.
 */
function partsOfName(name: string): readonly [start: string, end: string] {
  const dot = name.lastIndexOf(".");
  const end = name.slice(dot);
  const kept = dot > 0 && end.length <= LONGEST_END && !end.includes(" ");
  return kept ? [name.slice(0, dot), end] : [name, ""];
}

export { partsOfName };
