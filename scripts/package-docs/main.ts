/**
 * Writes the docs that an app reads into the built package of the
 * components, `packages/react/dist/docs`, as plain Markdown: so a coding
 * agent in an app reads the docs of the version that is installed. The
 * package's own build runs it, after the modules are built.
 */
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

import { brokenLinks } from "../docs/links.ts";
import { packagePages } from "../docs/plain-docs.ts";
import { packagesFolder } from "../shared/workspace.ts";

const into = path.join(packagesFolder, "react", "dist", "docs");
const pages = packagePages();
const broken = brokenLinks({
  exists: (file: string) => pages.has(file),
  markdown: pages,
});
if (broken.length > 0) {
  throw new Error(
    `${broken.length} link(s) of the docs in the package lead nowhere:\n${broken.join("\n")}`,
  );
}

rmSync(into, { force: true, recursive: true });
for (const [file, page] of pages) {
  const to = path.join(into, file);
  mkdirSync(path.dirname(to), { recursive: true });
  writeFileSync(to, page);
}
