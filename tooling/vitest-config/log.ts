/**
 * What a test logged as an error or a warning. `setup/guards` watches the
 * console before each test and fails the test for each log that it did not
 * expect with `expectLogged`.
 */
import { expect, vi } from "vitest";
import { format } from "node:util";

/** The levels a test must not log at unasked. */
type Level = "error" | "warn";

interface Logged {
  readonly level: Level;
  readonly text: string;
}

const LEVELS: readonly Level[] = ["error", "warn"];
const NOT_FOUND = -1;

/** What the test that runs logged, in order. */
const logged: Logged[] = [];

/** What stands in for `console[level]`: it keeps the log instead of printing it. */
function keep(level: Level): (...parts: readonly unknown[]) => void {
  return (...parts: readonly unknown[]) => {
    logged.push({ level, text: format(...parts) });
  };
}

/**
 * Starts recording what the code logs at each level, in place of printing
 * it, and forgets what an earlier test logged.
 */
function watchConsole(): void {
  logged.length = 0;
  for (const level of LEVELS) {
    vi.spyOn(console, level).mockImplementation(keep(level));
  }
}

function describeLogs(): string {
  return logged.length === 0
    ? "nothing"
    : logged
        .map((log: Logged) => `console.${log.level}: ${log.text}`)
        .join("; ");
}

/**
 * Asserts that the code logged `message` at `level` since the test began,
 * and takes that log as expected. The one way for a test to log an error
 * or a warning and pass.
 *
 * @param message The whole text when a string, else a pattern it matches.
 */
function expectLogged(level: Level, message: Readonly<RegExp> | string): void {
  const at = logged.findIndex(
    (log: Logged) =>
      log.level === level &&
      (typeof message === "string"
        ? log.text === message
        : message.test(log.text)),
  );
  const wanted = typeof message === "string" ? message : `/${message.source}/`;
  expect(
    at,
    `console.${level} was to log ${wanted}. Logged: ${describeLogs()}`,
  ).not.toBe(NOT_FOUND);
  logged.splice(at, 1);
}

/** Each log since the test began that no `expectLogged` took. */
function unexpectedLogs(): readonly string[] {
  return logged.map(
    (log: Logged) =>
      `console.${log.level} was called: ${log.text}\nFix what logs it, or expect it with expectLogged("${log.level}", …).`,
  );
}

export { expectLogged, unexpectedLogs, watchConsole };
export type { Level };
