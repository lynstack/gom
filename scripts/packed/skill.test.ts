import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import os from "node:os";
import path from "node:path";
import { test } from "node:test";

import { pagesNamed, skillProblems } from "./skill.ts";

const SKILL = `Read \`guides/forms.md\` first, then \`guides/forms.md\`.

- \`button\` (\`Button\`, \`buttonRecipe\`): A button triggers an action.
- \`announce\` (\`announce\`): No component and no page: its types say what it does.
`;

test("the pages that a skill names are those it writes whole and that of each component, each once", () => {
  assert.deepEqual(pagesNamed(SKILL), [
    "guides/forms.md",
    "components/button.md",
  ]);
});

test("a package fails with no skill, with a skill that names no page, and for each page it does not hold", () => {
  const folder = mkdtempSync(path.join(os.tmpdir(), "gom-skill-"));
  try {
    assert.deepEqual(skillProblems(folder), [
      "The package holds no skills/gom/SKILL.md.",
    ]);

    mkdirSync(path.join(folder, "skills/gom"), { recursive: true });
    writeFileSync(path.join(folder, "skills/gom/SKILL.md"), "# Gốm\n");
    assert.deepEqual(skillProblems(folder), [
      "skills/gom/SKILL.md names no page.",
    ]);

    writeFileSync(path.join(folder, "skills/gom/SKILL.md"), SKILL);
    mkdirSync(path.join(folder, "dist/docs/guides"), { recursive: true });
    writeFileSync(path.join(folder, "dist/docs/guides/forms.md"), "# Forms\n");
    assert.deepEqual(skillProblems(folder), [
      "skills/gom/SKILL.md names components/button.md, which is not in dist/docs of the package.",
    ]);
  } finally {
    rmSync(folder, { force: true, recursive: true });
  }
});
