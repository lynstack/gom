import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { markdownFiles } from "./workspace.ts";

test("the Markdown files are those git tracks or would track, and not one that is gone from the disk", () => {
  const folder = mkdtempSync(path.join(os.tmpdir(), "gom-workspace-"));
  try {
    execFileSync("git", ["init", "--quiet"], { cwd: folder });
    for (const file of ["kept.md", "gone.md", "new.md", "code.ts"]) {
      writeFileSync(path.join(folder, file), "# A page\n");
    }
    execFileSync("git", ["add", "kept.md", "gone.md"], { cwd: folder });
    rmSync(path.join(folder, "gone.md"));

    assert.deepEqual(markdownFiles(folder).toSorted(), ["kept.md", "new.md"]);
  } finally {
    rmSync(folder, { force: true, recursive: true });
  }
});
