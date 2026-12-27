import { compile } from "tailwindcss";
import { createRequire } from "node:module";
import path from "node:path";
import { readFile } from "node:fs/promises";

/** A state of a control that only the pointer or the keyboard brings about, as a picture names it. */
type Forced = "focus" | "hover" | "pressed";

/**
 * A stylesheet as an app writes one, where each of the three variants
 * that a pointer or the keyboard brings about holds instead for what is
 * inside an element that names the state, `data-shown="hover"`: so the
 * classes that a recipe writes for a state apply there, with no pointer
 * on the control.
 */
const SHEET = `
@import "tailwindcss/theme.css" theme(reference);
@import "tailwindcss/utilities.css";
@reference "@lynstack/gom-react/styles.css";
@custom-variant hover (&:where([data-shown="hover"] *));
@custom-variant focus-visible (&:where([data-shown="focus"] *));
@custom-variant active (&:where([data-shown="pressed"] *));
`;

/** A class that one of the three variants holds for: `hover:bg-accent`, `motion-safe:active:scale-97`. */
const STATED = /(?:^|:)(?:hover|focus-visible|active):/u;

/** What Tailwind reads of the stylesheet that `id` names from the folder `base`. */
async function loadStylesheet(
  id: string,
  base: string,
): Promise<{ base: string; content: string; path: string }> {
  const file = createRequire(path.join(base, "sheet.css")).resolve(id);
  const content = await readFile(file, "utf8");
  return { base: path.dirname(file), content, path: file };
}

/**
 * The rules that draw `classes`, the classes of a recipe, in each state
 * that a pointer or the keyboard brings about, for what is inside an
 * element that names the state (`data-shown`). Tailwind writes them when
 * the site is built, from the recipe's own classes: a picture of the
 * states is then the recipe, and no copy of it. Only the classes of a
 * state are written, so that nothing at rest is drawn twice.
 */
async function forcedStates(classes: readonly string[]): Promise<string> {
  const compiler = await compile(SHEET, {
    base: process.cwd(),
    loadStylesheet,
  });
  return compiler.build(
    classes
      .flatMap((written: string) => written.split(/\s+/u))
      .filter((one: string) => STATED.test(one)),
  );
}

export { forcedStates };
export type { Forced };
