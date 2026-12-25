import { describe, expect, it } from "vitest";

import { announce, mountAnnouncer } from "./announce.ts";

// What the announcer does in a page is tested in one, with the dialog
// that hides the page (`packages/react/src/announce/announce.test.tsx`).
describe("the announcer where there is no page, as on a server", () => {
  it("announces nothing, and does not throw", () => {
    expect("document" in globalThis).toBe(false);
    expect(() => {
      announce("Đã lưu");
    }).not.toThrow();
  });

  it("mounts nothing, and does not throw", () => {
    expect("document" in globalThis).toBe(false);
    expect(() => {
      mountAnnouncer();
    }).not.toThrow();
  });
});
