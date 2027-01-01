import assert from "node:assert/strict";
import { test } from "node:test";

import { guideMentions } from "./guides.ts";

test("a page of docs that names an agent guide fails, with its line", () => {
  const markdown = new Map([
    ["docs/development.md", "# Development\n\nSee AGENTS.md first.\n"],
  ]);
  assert.deepEqual(guideMentions(markdown), [
    "docs/development.md:3: names AGENTS.md. A fact that people need goes in docs, and the guide links to it.",
  ]);
});

test("a README that names a guide or a workflow skill fails", () => {
  const markdown = new Map([
    ["README.md", "Read CLAUDE.md.\n"],
    ["packages/core/README.md", "Use plan-change before a change.\n"],
  ]);
  assert.equal(guideMentions(markdown).length, 2);
});

test("the guides and CONTRIBUTING.md may name a guide", () => {
  const markdown = new Map([
    ["AGENTS.md", "CLAUDE.md loads this file. Follow plan-change.\n"],
    ["CLAUDE.md", "@AGENTS.md\n"],
    ["CONTRIBUTING.md", "An agent starts from [AGENTS.md](AGENTS.md).\n"],
  ]);
  assert.deepEqual(guideMentions(markdown), []);
});

test("the docs may name the skill that a package ships, and code", () => {
  const markdown = new Map([
    [
      "docs/architecture.md",
      "The package ships `skills/gom/SKILL.md`.\n\n```sh\ncat AGENTS.md\n```\n",
    ],
  ]);
  assert.deepEqual(guideMentions(markdown), []);
});

test("the page for the agents of an app may name their files, and no workflow skill", () => {
  const markdown = new Map([
    [
      "docs/start/coding-agents.md",
      "Add this to AGENTS.md or CLAUDE.md.\n\nFollow plan-change.\n",
    ],
  ]);
  assert.deepEqual(guideMentions(markdown), [
    "docs/start/coding-agents.md:3: names plan-change. A fact that people need goes in docs, and the guide links to it.",
  ]);
});
