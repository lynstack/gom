import { afterAll, describe, expect, test, vi } from "vitest";
import { writeFileSync } from "node:fs";

import { expectLogged } from "../../log.ts";
import { filesSeen } from "../files-seen.ts";

// Evaluated once for each file that runs where no file ran before.
const seen = filesSeen();
let tries = 0;

test(`passes: is file ${String(seen)} of its worker`, () => {
  expect(seen).toBeGreaterThan(0);
});

describe("a test in Node.js", () => {
  test("passes: asserts", () => {
    expect(1 + 1).toBe(2);
  });

  test("passes: has no page", () => {
    expect(typeof document).toBe("undefined");
  });

  test("fails: has no assertion", () => {
    Math.max(1, 2);
  });

  test("fails: logs an error", () => {
    console.error("The save failed: %s", "disk full");
    expect(true).toBe(true);
  });

  test("fails: logs a warning", () => {
    console.warn("Deprecated prop");
    expect(true).toBe(true);
  });

  test("passes: expects the error it logs", () => {
    console.error("The save failed: %s", "disk full");
    expectLogged("error", "The save failed: disk full");
  });

  test("fails: expects one of the two errors it logs", () => {
    console.error("first");
    console.error("second");
    expectLogged("error", /first/u);
  });

  test("fails: expects a log that never came", () => {
    expectLogged("warn", /never/u);
  });

  test("fails: reaches for the network", async () => {
    await fetch("https://example.test/clip");
    expect(true).toBe(true);
  });

  test("fails: reaches for the network and swallows the error", async () => {
    try {
      await fetch("https://example.test/clip");
    } catch {
      // What code that retries would do.
    }
    expect(true).toBe(true);
  });

  test("passes: stubs the network itself", async () => {
    vi.stubGlobal("fetch", () => Promise.resolve(new Response("ok")));
    const response = await fetch("https://example.test/clip");
    expect(await response.text()).toBe("ok");
  });

  test("fails: passes only on a second try", () => {
    tries += 1;
    expect(tries).toBe(2);
  });
});

const ran: number[] = [];

// Written in the order of their numbers, and run in the order of the seed,
// which the run leaves in the file that it is given.
describe("the order of the tests", () => {
  test.each([1, 2, 3, 4, 5, 6])("passes: is test %d as written", (written) => {
    ran.push(written);
    expect(ran).toContain(written);
  });

  afterAll(() => {
    const file = process.env["GOM_FIXTURE_ORDER"];
    if (file !== undefined) {
      writeFileSync(file, ran.join(" "));
    }
  });
});

// In this order: each second test is the one after something was left.
describe("what a test leaves", { shuffle: false }, () => {
  test("passes: fakes the timers and leaves them", () => {
    vi.useFakeTimers();
    expect(vi.isFakeTimers()).toBe(true);
  });

  test("passes: starts on real timers", () => {
    expect(vi.isFakeTimers()).toBe(false);
  });

  test("passes: stubs a global", () => {
    vi.stubGlobal("gomStub", 1);
    expect("gomStub" in globalThis).toBe(true);
  });

  test("passes: starts without the global", () => {
    expect("gomStub" in globalThis).toBe(false);
  });

  test("passes: stubs an environment variable", () => {
    vi.stubEnv("GOM_STUB", "1");
    expect(process.env["GOM_STUB"]).toBe("1");
  });

  test("passes: starts without the variable", () => {
    expect(process.env["GOM_STUB"]).toBeUndefined();
  });

  test("passes: replaces a function", () => {
    vi.spyOn(Math, "random").mockReturnValue(2);
    expect(Math.random()).toBe(2);
  });

  test("passes: starts with the real function", () => {
    expect(vi.isMockFunction(Math.random)).toBe(false);
  });
});
