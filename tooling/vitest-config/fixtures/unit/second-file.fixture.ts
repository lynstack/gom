import { expect, test } from "vitest";

import { filesSeen } from "../files-seen.ts";

// Evaluated once for each file that runs where no file ran before.
const seen = filesSeen();

test(`passes: the second file is file ${String(seen)} of its worker`, () => {
  expect(seen).toBeGreaterThan(0);
});
