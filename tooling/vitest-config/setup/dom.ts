/**
 * The setup file of a project that runs in a page: Testing Library's
 * matchers, a clean page after each test, and what jsdom has no layout
 * for.
 */
import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

/** Defines `name` on `target` where jsdom leaves it out. */
function provide(target: object, name: string, value: unknown): void {
  if (!(name in target)) {
    Object.defineProperty(target, name, {
      configurable: true,
      value,
      writable: true,
    });
  }
}

function ignore(): void {
  // With no layout, nothing ever resizes, matches or scrolls.
}

// Testing Library asks Jest to advance a faked clock: in `waitFor` and
// `findBy…`, and after each thing a person does. Without a `jest` to ask,
// it waits on a timeout that the faked clock never runs, and the test
// hangs until it times out.
provide(globalThis, "jest", {
  advanceTimersByTime: (ms: number): void => {
    vi.advanceTimersByTime(ms);
  },
});

// React warns about an update that no `act` wraps only where this is set,
// and Testing Library sets it only when the test functions are globals,
// which they are not here. With it, such an update logs an error, which
// fails the test (`setup/guards`), instead of landing some time later.
provide(globalThis, "IS_REACT_ACT_ENVIRONMENT", true);

// Ark UI's positioning watches sizes, asks the media and scrolls.
provide(
  globalThis,
  "ResizeObserver",
  class {
    public readonly observe = ignore;
    public readonly unobserve = ignore;
    public readonly disconnect = ignore;
  },
);
provide(globalThis, "matchMedia", (query: string) =>
  Object.assign(new EventTarget(), { matches: false, media: query }),
);
provide(Element.prototype, "scrollIntoView", ignore);
provide(Element.prototype, "scrollTo", ignore);

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  document.documentElement.removeAttribute("class");
  delete document.documentElement.dataset["theme"];
  // The announcer's regions are children of body, which outlive what a
  // test rendered.
  for (const region of document.querySelectorAll("[data-gom-announcer]")) {
    region.remove();
  }
});
