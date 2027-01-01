import assert from "node:assert/strict";
import { test } from "node:test";

import { importedCases } from "./cases.ts";

const CASES = `
import type { Cases } from "#src/shared/cases.ts";
import { CheckboxSaving } from "./examples/saving.tsx";
import { Held } from "./checkbox-held.cases.tsx";
import {
  ofRows,
} from "./checkbox-of-rows.cases.tsx";
`;

test("the modules of cases that stand beside a cases file are those it imports, and no other module", () => {
  assert.deepEqual(importedCases(CASES), [
    "checkbox-held.cases.tsx",
    "checkbox-of-rows.cases.tsx",
  ]);
});
