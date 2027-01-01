import assert from "node:assert/strict";
import { test } from "node:test";

import { leadIn, listUnder, plainOf } from "./excerpts.ts";

test("plain words have no mark, no link and no tag but one that is code", () => {
  assert.equal(
    plainOf("A [sheet](sheet.md) of\n**one** `<html>` <kbd>Tab</kbd>_s_."),
    "A sheet of one <html> Tabs.",
  );
});

test("what a page says first is its first paragraph, past what is none", () => {
  assert.equal(
    leadIn("# Kbd\n\n<Import>\n\n- a list\n\nA *key*.\n\nMore.\n"),
    "A key.",
  );
});

test("the list under a heading is the first of its section, whole, and no list of the next section", () => {
  const page =
    "# Agents\n\n## Rules\n\nRead them.\n\n- one\n  line\n- two\n\nMore.\n\n- three\n\n## Empty\n\nNone.\n\n## Last\n\n- four\n";
  assert.equal(listUnder(page, "## Rules"), "- one\n  line\n- two");
  assert.equal(listUnder(page, "## Empty"), undefined);
  assert.equal(listUnder(page, "## Gone"), undefined);
});
