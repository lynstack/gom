import assert from "node:assert/strict";
import test from "node:test";

import { releaseNotes, releasedVersion } from "./notes.ts";
import type { ReleasedPackage } from "./notes.ts";

/** A package at `version`, whose changelog says `changes` of it. */
function released(
  folder: string,
  version: string,
  changes: string,
): ReleasedPackage {
  return {
    changelog: `# @lynstack/gom-${folder}\n\n## ${version}\n\n${changes}\n\n## 0.0.1\n\nOlder.\n`,
    folder,
    name: `@lynstack/gom-${folder}`,
    version,
  };
}

test("a tag names the version that every package is at", () => {
  const packages = [
    released("core", "0.1.0", "x"),
    released("react", "0.1.0", "y"),
  ];
  assert.equal(releasedVersion("v0.1.0", packages), "0.1.0");
});

test("a tag of a prerelease names its version whole", () => {
  const packages = [released("core", "0.1.0-next.0", "x")];
  assert.equal(releasedVersion("v0.1.0-next.0", packages), "0.1.0-next.0");
});

test("a tag that names no version is refused", () => {
  for (const tag of ["0.1.0", "v0.1", "v0.1.0-beta.1", "release"]) {
    assert.throws(
      () => releasedVersion(tag, []),
      /is not the tag of a release/u,
    );
  }
});

test("a package at another version than the tag is named", () => {
  const packages = [
    released("core", "0.1.0", "x"),
    released("react", "0.0.0", "y"),
  ];
  assert.throws(
    () => releasedVersion("v0.1.0", packages),
    /holds @lynstack\/gom-react at 0\.0\.0/u,
  );
});

test("the notes hold what each package's changelog says of the version, and no older entry", () => {
  const notes = releaseNotes("0.1.0", [
    released("core", "0.1.0", "### Minor Changes\n\n- The tokens."),
    released("react", "0.1.0", "### Minor Changes\n\n- The components."),
  ]);
  assert.equal(
    notes,
    "## @lynstack/gom-core\n\n### Minor Changes\n\n- The tokens.\n\n## @lynstack/gom-react\n\n### Minor Changes\n\n- The components.\n",
  );
});

test("a package that the release does not change is left out of the notes", () => {
  const notes = releaseNotes("0.1.0", [
    released("core", "0.1.0", "No changes in this release."),
    released("react", "0.1.0", "- The components."),
  ]);
  assert.equal(notes, "## @lynstack/gom-react\n\n- The components.\n");
});

test("a changelog with no entry for the version is refused", () => {
  assert.throws(
    () => releaseNotes("0.2.0", [released("core", "0.1.0", "x")]),
    /The changelog of @lynstack\/gom-core has no 0\.2\.0/u,
  );
});

test("a release that changes no package is refused", () => {
  assert.throws(
    () =>
      releaseNotes("0.1.0", [
        released("core", "0.1.0", "No changes in this release."),
      ]),
    /No changelog says what 0\.1\.0 changes/u,
  );
});
