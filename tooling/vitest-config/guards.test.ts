/**
 * Proves what the presets enforce, by running the fixtures: tests written
 * to pass or to fail, each named for which it must do.
 */
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import assert from "node:assert/strict";
import { fileURLToPath } from "node:url";
import { once } from "node:events";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { test } from "node:test";

const root = fileURLToPath(new URL("../../", import.meta.url));
/** A seed that runs the second file of the unit fixtures first. */
const SEED = "3";

/** What a run of the fixtures printed, and how it ended. */
interface Run {
  readonly output: string;
  readonly status: unknown;
}

/** Runs the fixtures with `args`. A run that fails is an answer, not an error. */
async function runFixtures(
  args: readonly string[],
  orderFile = "",
): Promise<Run> {
  const child = spawn(
    process.execPath,
    [
      "node_modules/vitest/vitest.mjs",
      "run",
      "--config",
      "tooling/vitest-config/fixtures/vitest.config.ts",
      ...args,
    ],
    { cwd: root, env: { ...process.env, GOM_FIXTURE_ORDER: orderFile } },
  );
  let output = "";
  const keep = (chunk: unknown): void => {
    output += String(chunk);
  };
  child.stdout.on("data", keep);
  child.stderr.on("data", keep);
  const closed: readonly unknown[] = await once(child, "close");
  return { output, status: closed[0] };
}

/** How one fixture ended: its full name, whether it passed, and why not. */
interface Outcome {
  readonly name: string;
  readonly passed: boolean;
  readonly message: string;
}

function isRecord(value: unknown): value is Readonly<Record<string, unknown>> {
  return typeof value === "object" && value !== null;
}

function listOf(value: unknown): readonly unknown[] {
  return Array.isArray(value) ? value : [];
}

/** The outcome of each test in the report that vitest's JSON reporter wrote. */
function outcomesIn(report: unknown): readonly Outcome[] {
  const files = isRecord(report) ? listOf(report["testResults"]) : [];
  return files
    .flatMap((file: unknown) =>
      isRecord(file) ? listOf(file["assertionResults"]) : [],
    )
    .flatMap((result: unknown) => (isRecord(result) ? [result] : []))
    .map((result: Readonly<Record<string, unknown>>) => ({
      message: listOf(result["failureMessages"]).join("\n"),
      name: String(result["fullName"]),
      passed: result["status"] === "passed",
    }));
}

/**
 * Runs the fixtures of `project` in one worker, so that its files meet in
 * it where the project lets them, and returns the run with each outcome.
 */
async function runProject(
  project: string,
  folder: string,
): Promise<{ readonly outcomes: readonly Outcome[]; readonly run: Run }> {
  const report = path.join(folder, `${project}.json`);
  const run = await runFixtures(
    [
      `--project=${project}`,
      "--reporter=default",
      "--reporter=json",
      `--outputFile.json=${report}`,
      `--sequence.seed=${SEED}`,
      "--maxWorkers=1",
    ],
    path.join(folder, `${project}.order`),
  );
  const parsed: unknown = JSON.parse(readFileSync(report, "utf8"));
  return { outcomes: outcomesIn(parsed), run };
}

// The three runs go at once: what the wait costs is the slowest of them.
const folder = mkdtempSync(path.join(os.tmpdir(), "gom-fixtures-"));
const [unit, dom, empty] = await Promise.all([
  runProject("unit", folder),
  runProject("dom", folder),
  runFixtures(["no-such-fixture"]),
]);
const order = readFileSync(path.join(folder, "unit.order"), "utf8");
rmSync(folder, { force: true, recursive: true });
const outcomes = [...unit.outcomes, ...dom.outcomes];

/** Why each fixture that must fail does. */
const REASONS: Readonly<Record<string, RegExp>> = {
  "a test in Node.js fails: has no assertion":
    /expected any number of assertion, but got none/u,
  "a test in Node.js fails: logs an error":
    /console\.error was called: The save failed: disk full/u,
  "a test in Node.js fails: logs a warning":
    /console\.warn was called: Deprecated prop/u,
  "a test in Node.js fails: expects one of the two errors it logs":
    /console\.error was called: second/u,
  "a test in Node.js fails: expects a log that never came":
    /console\.warn was to log \/never\/\. Logged: nothing/u,
  "a test in Node.js fails: reaches for the network":
    /A test reached for the network: fetch\(https:\/\/example\.test\/clip\)/u,
  "a test in Node.js fails: reaches for the network and swallows the error":
    /The test reached for the network: fetch\(https:\/\/example\.test\/clip\)/u,
  "a test in Node.js fails: passes only on a second try": /expected 1 to be 2/u,
  "a test in a page fails: changes state outside act":
    /console\.error was called: An update to Counter inside a test was not wrapped in act/u,
  "a test in a page fails: reaches for the network":
    /A test reached for the network: XMLHttpRequest\(\)/u,
  "a test in a page fails: has no assertion":
    /expected any number of assertion, but got none/u,
};

test("the fixtures of each project ran, and each run failed", () => {
  for (const { outcomes: ran, run } of [unit, dom]) {
    assert.equal(run.status, 1, run.output);
    assert.ok(
      ran.some((outcome: Outcome) => outcome.passed),
      run.output,
    );
  }
});

test("each fixture ends as its name says", () => {
  const wrong = outcomes
    .filter(
      (outcome: Outcome) =>
        outcome.passed !== outcome.name.includes("passes: "),
    )
    .map((outcome: Outcome) => outcome.name);
  assert.deepEqual(wrong, []);
});

test("each fixture that fails does so for the reason its guard gives", () => {
  const failed = outcomes.filter((outcome: Outcome) => !outcome.passed);
  assert.deepEqual(
    failed.map((outcome: Outcome) => outcome.name).toSorted(),
    Object.keys(REASONS).toSorted(),
  );
  for (const outcome of failed) {
    assert.match(outcome.message, REASONS[outcome.name] ?? /^$/u);
  }
});

test("the files of a unit project share one scope, and those of a dom project have a page each", () => {
  const seen = outcomes
    .map((outcome: Outcome) => outcome.name)
    .filter((name: string) => name.includes("is file"))
    .toSorted();
  assert.deepEqual(seen, [
    "passes: is file 1 of its page",
    "passes: is file 2 of its worker",
    "passes: the second file is file 1 of its page",
    "passes: the second file is file 1 of its worker",
  ]);
});

test("the seed orders the files: the second one runs first", () => {
  const names = unit.outcomes.map((outcome: Outcome) => outcome.name);
  assert.ok(names.includes("passes: the second file is file 1 of its worker"));
});

test("the seed orders the tests of a file: not as they are written", () => {
  const written = "1 2 3 4 5 6";
  assert.notEqual(order, written);
  assert.equal(order.split(" ").toSorted().join(" "), written);
});

test("a run prints the seed of its order, which repeats it", () => {
  assert.match(unit.run.output, new RegExp(`seed "${SEED}"`, "u"));
});

test("a run that finds no test fails", () => {
  assert.equal(empty.status, 1, empty.output);
  assert.match(empty.output, /No test files found/u);
});
