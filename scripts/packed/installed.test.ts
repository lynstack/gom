import assert from "node:assert/strict";
import { test } from "node:test";

import { releaseAgeIn } from "./installed.ts";

test("the age of a release, with what the workspace exempts, as its settings state them", () => {
  const settings = `packages:
  - packages/*
saveExact: true

# Install only releases at least a day old.
minimumReleaseAge: 1440
minimumReleaseAgeExclude:
  - "@lynstack/*"

catalog:
  react: 19.3.1
`;
  assert.equal(
    releaseAgeIn(settings),
    `minimumReleaseAge: 1440
minimumReleaseAgeExclude:
  - "@lynstack/*"
`,
  );
});

test("the age alone, when the workspace exempts nothing", () => {
  assert.equal(
    releaseAgeIn("saveExact: true\nminimumReleaseAge: 1440\ncatalog:\n"),
    "minimumReleaseAge: 1440\n",
  );
});

test("settings that state no age fail: a host would install a release of today", () => {
  assert.throws(
    () => releaseAgeIn("saveExact: true\n"),
    /states no minimumReleaseAge/u,
  );
});
