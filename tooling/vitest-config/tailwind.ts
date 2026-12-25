/**
 * Tailwind as a test runs it: compiled once with a stylesheet, then asked
 * for the CSS of some classes. No file is scanned and none is written.
 */
import { compile } from "tailwindcss";
import { createRequire } from "node:module";
import path from "node:path";
import { readFile } from "node:fs/promises";

/** Writes the CSS of `classes`, as Tailwind does for the stylesheet it was compiled with. */
type BuildCss = (classes: readonly string[]) => string;

/**
 * Tailwind compiled as a host's does it: Tailwind first, then `css`, what
 * the host imports after it (a library's stylesheet, a theme), which may
 * import nothing itself. So a class resolves the tokens as it does in a
 * page.
 */
async function compileTailwind(css: string): Promise<BuildCss> {
  const tailwind = createRequire(import.meta.url).resolve(
    "tailwindcss/index.css",
  );
  const compiler = await compile(`@import "tailwindcss";\n${css}`, {
    base: path.dirname(tailwind),
    loadStylesheet: async (id: string, base: string) => {
      if (id !== "tailwindcss") {
        throw new Error(`The stylesheet imports ${id}: pass its text instead.`);
      }
      const content = await readFile(tailwind, "utf8");
      return { base, content, path: tailwind };
    },
  });
  return (classes: readonly string[]) => compiler.build([...classes]);
}

export { compileTailwind };
export type { BuildCss };
