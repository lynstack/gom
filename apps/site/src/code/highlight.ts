import type { BundledLanguage, Highlighter } from "shiki";
import { createCssVariablesTheme, createHighlighter } from "shiki";

/** One run of a line of code, in one color. */
interface Token {
  /** How many characters of the code are before the run. */
  readonly offset: number;
  /** The CSS color of the run: a variable that the site's stylesheet gives a token of the theme. */
  readonly color?: string | undefined;
  readonly content: string;
}

/** One line of code: where it starts in the code, and its runs. */
interface Line {
  /** How many characters of the code are before the line. */
  readonly offset: number;
  readonly tokens: readonly Token[];
}

/** The languages that the docs write code in. */
const LANGUAGES: readonly BundledLanguage[] = [
  "tsx",
  "ts",
  "css",
  "json",
  "sh",
  "html",
];

/**
 * A theme whose colors are CSS variables, which the site's stylesheet
 * maps to tokens of the library: code is drawn in the page's theme and
 * scheme, with no color of its own.
 */
const THEME = createCssVariablesTheme({
  fontStyle: false,
  name: "gom",
  variablePrefix: "--code-",
});

let loading: Promise<Highlighter> | undefined;

/** The highlighter, made once for the whole build. */
async function highlighter(): Promise<Highlighter> {
  loading ??= createHighlighter({ langs: [...LANGUAGES], themes: [THEME] });
  const loaded = await loading;
  return loaded;
}

/**
 * The lines of `code` in `language`, each as its runs of one color. A
 * language that the docs do not use is drawn plain.
 */
async function linesOf(
  code: string,
  language: string,
): Promise<readonly Line[]> {
  const shiki = await highlighter();
  const { tokens } = shiki.codeToTokens(code, {
    lang:
      LANGUAGES.find((known: BundledLanguage) => known === language) ?? "text",
    theme: "gom",
  });
  let offset = 0;
  return code.split("\n").map((written: string, at: number) => {
    const line = { offset, tokens: tokens[at] ?? [] };
    offset += written.length + 1;
    return line;
  });
}

export { linesOf };
export type { Line, Token };
