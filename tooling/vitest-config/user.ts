import type { UserEvent } from "@testing-library/user-event";
import { userEvent } from "@testing-library/user-event";
import { vi } from "vitest";

/**
 * The person who uses the page in one test: call it once, before
 * rendering. When the test fakes the timers, the waits between a person's
 * actions advance the faked clock, so the test never sleeps and never
 * hangs.
 */
function setupUser(): UserEvent {
  return userEvent.setup({
    advanceTimers: (ms: number) => {
      if (vi.isFakeTimers()) {
        vi.advanceTimersByTime(ms);
      }
    },
  });
}

export { setupUser };
