import { format, resolveConfig } from "prettier";
import path from "node:path";

import { root } from "./workspace.ts";

/**
 * `text` as Prettier lays it out for the file at `file`, a path from the
 * root: what a script writes is then what `pnpm format:check` accepts.
 */
async function formattedAs(file: string, text: string): Promise<string> {
  const config = await resolveConfig(path.join(root, file));
  const formatted = await format(text, { ...config, filepath: file });
  return formatted;
}

export { formattedAs };
