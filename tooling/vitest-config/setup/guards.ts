/**
 * The setup file of every project. It makes each test start clean, and
 * fails a test for what would make it flaky or let a fault pass unseen: an
 * error or a warning that it logged, and a call to the network.
 */
import { afterEach, beforeEach, vi } from "vitest";

import { unexpectedLogs, watchConsole } from "../log.ts";

/** Past one frame of jsdom's, which it runs 1000 / 60 ms after one is asked for. */
const FRAME_MS = 17;

/** What reaches another machine. A test that needs one stubs it itself. */
const NETWORK = ["fetch", "XMLHttpRequest", "WebSocket", "EventSource"];

let networkCalls: string[] = [];

/**
 * What stands in for a network global: called or constructed, it records
 * the call and throws. The record fails the test even when the code under
 * test catches the error.
 */
function refuse(name: string): (target?: unknown) => never {
  return function refused(target?: unknown): never {
    const call = `${name}(${typeof target === "string" ? target : ""})`;
    networkCalls.push(call);
    throw new Error(
      `A test reached for the network: ${call}. Stub it with vi.stubGlobal("${name}", …).`,
    );
  };
}

beforeEach(() => {
  watchConsole();
  networkCalls = [];
  for (const name of NETWORK) {
    if (name in globalThis) {
      vi.stubGlobal(name, refuse(name));
    }
  }
});

afterEach(() => {
  // A page of jsdom runs its frames on one timeout, and asks for no other
  // while it waits: left on a faked clock, that frame never comes, nor any
  // frame of the tests after it, so it is run first.
  if (vi.isFakeTimers() && "document" in globalThis) {
    vi.advanceTimersByTime(FRAME_MS);
  }
  vi.useRealTimers();

  const problems = [
    ...unexpectedLogs(),
    ...networkCalls.map(
      (call: string) => `The test reached for the network: ${call}.`,
    ),
  ];
  if (problems.length > 0) {
    throw new Error(problems.join("\n\n"));
  }
});
