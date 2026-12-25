import { expect, test } from "vitest";

import { filesSeen } from "../files-seen.ts";

const seen = filesSeen();

test(`passes: the second file is file ${String(seen)} of its page`, () => {
  expect(seen).toBeGreaterThan(0);
});
