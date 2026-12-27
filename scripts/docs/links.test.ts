import assert from "node:assert/strict";
import { test } from "node:test";

import type { Repository } from "./links.ts";
import { brokenLinks } from "./links.ts";

/** A repository that holds the Markdown `files`, and the folder `docs`. */
function repositoryOf(files: Readonly<Record<string, string>>): Repository {
  const markdown = new Map(Object.entries(files));
  return {
    exists: (file: string) => markdown.has(file) || file === "docs",
    markdown,
  };
}

test("a link to a file, a folder, and a heading that exist passes", () => {
  const repository = repositoryOf({
    "AGENTS.md":
      "[a](docs/page.md) [b](docs) [c](docs/page.md#the-layers) [d](#here)\n\n## Here\n",
    "docs/page.md": "# Page\n\n## The layers\n\n[up](../AGENTS.md#here)\n",
  });
  assert.deepEqual(brokenLinks(repository), []);
});

test("a link to a file that does not exist fails, with its line", () => {
  const repository = repositoryOf({
    "README.md": "# Gom\n\nSee [the docs](docs/missing.md).\n",
  });
  assert.deepEqual(brokenLinks(repository), [
    "README.md:3: docs/missing.md points at docs/missing.md, which does not exist.",
  ]);
});

test("a link out of the repository fails, even to a file that exists", () => {
  const repository: Repository = {
    exists: () => true,
    markdown: new Map([["README.md", "[out](../other/README.md)\n"]]),
  };
  assert.deepEqual(brokenLinks(repository), [
    "README.md:1: ../other/README.md points out of the repository.",
  ]);
});

test("a link to a heading that the file does not have fails", () => {
  const repository = repositoryOf({
    "AGENTS.md": "[a](docs/page.md#the-packages) [b](#nowhere)\n",
    "docs/page.md": "# Page\n\n## The layers\n",
  });
  assert.deepEqual(brokenLinks(repository), [
    "AGENTS.md:1: docs/page.md#the-packages points at a heading that docs/page.md does not have.",
    "AGENTS.md:1: #nowhere points at a heading that AGENTS.md does not have.",
  ]);
});

test("a heading's anchor is the one that GitHub writes", () => {
  const repository = repositoryOf({
    "docs/page.md": [
      "## Names, comments, docs",
      "## `light-dark()` and the floor",
      "## What to run for a change",
      "## Notes",
      "## Notes",
      "## Chữ tiếng Việt",
      "[1](#names-comments-docs) [2](#light-dark-and-the-floor)",
      "[3](#what-to-run-for-a-change) [4](#notes-1) [5](#chữ-tiếng-việt)",
    ].join("\n"),
  });
  assert.deepEqual(brokenLinks(repository), []);
});

test("a file that a guide imports with @ must exist", () => {
  const repository = repositoryOf({
    "CLAUDE.md": "@AGENTS.md\n@docs/conventions.md\n",
    "AGENTS.md": "# Guide\n",
  });
  assert.deepEqual(brokenLinks(repository), [
    "CLAUDE.md:2: docs/conventions.md points at docs/conventions.md, which does not exist.",
  ]);
});

test("a link to another site, and a link in code, are not followed", () => {
  const repository = repositoryOf({
    "README.md": [
      "[folder with a fragment](docs#anything)",
      "[site](https://example.com/missing.md) [mail](mailto:a@example.com)",
      "`[code](missing.md)`",
      "```md",
      "[fenced](missing.md)",
      "```",
    ].join("\n"),
  });
  assert.deepEqual(brokenLinks(repository), []);
});
