import { describe, expect, it } from "vitest";

import type { Setter } from "./composing.ts";
import { composes } from "./composing.ts";

/** A class that declares `declared`, as the setter of its property `name`. */
function setter(
  name: string,
  declared: Readonly<Record<string, string>>,
): Setter {
  return { className: name, declared: new Map(Object.entries(declared)), name };
}

const STOPS = "var(--tw-ring-shadow), var(--tw-shadow)";

describe(composes, () => {
  it("is true of two classes that declare one value which reads Tailwind's own properties", () => {
    const shadow = setter("box-shadow", {
      "--tw-shadow": "0 1px 2px black",
      "box-shadow": STOPS,
    });
    const ring = setter("box-shadow", {
      "--tw-ring-shadow": "0 0 0 2px currentcolor",
      "box-shadow": STOPS,
    });

    expect(composes(shadow, ring)).toBe(true);
    expect(composes(ring, shadow)).toBe(true);
  });

  it("is false of two classes that declare one value which reads none: either is a second place", () => {
    const size = setter("height", { height: "1rem", width: "1rem" });
    const height = setter("height", { height: "1rem" });

    expect(composes(size, height)).toBe(false);
  });

  it("is false of two values, though each reads Tailwind's own properties", () => {
    const one = setter("translate", { translate: "var(--tw-translate-x) 0" });
    const other = setter("translate", { translate: "0 var(--tw-translate-y)" });

    expect(composes(one, other)).toBe(false);
  });

  it("is false of a shorthand and a longhand, whatever they declare", () => {
    const all = setter("padding", { padding: "var(--tw-pad)" });
    const inline = setter("padding-inline", {
      "padding-inline": "var(--tw-pad)",
    });

    expect(composes(all, inline)).toBe(false);
  });

  describe("of a class that reads the property another sets", () => {
    const reader = setter("transition-duration", {
      "transition-duration": "var(--tw-duration, 150ms)",
    });

    it("is true when the other declares the same value for both, in either order", () => {
      const duration = setter("transition-duration", {
        "--tw-duration": "200ms",
        "transition-duration": "200ms",
      });

      expect(composes(reader, duration)).toBe(true);
      expect(composes(duration, reader)).toBe(true);
    });

    it("is true when the other declares the property as what it sets", () => {
      const duration = setter("transition-duration", {
        "--tw-duration": "200ms",
        "transition-duration": "var(--tw-duration)",
      });

      expect(composes(reader, duration)).toBe(true);
    });

    it("is false when the other declares another value: which wins shows", () => {
      const duration = setter("transition-duration", {
        "--tw-duration": "200ms",
        "transition-duration": "300ms",
      });

      expect(composes(reader, duration)).toBe(false);
    });

    it("is false when the other does not set what is read", () => {
      const plain = setter("transition-duration", {
        "transition-duration": "200ms",
      });
      const unset = setter("transition-duration", {
        "transition-duration": "var(--tw-duration)",
      });

      expect(composes(reader, plain)).toBe(false);
      expect(composes(reader, unset)).toBe(false);
    });

    it("is false when it reads a property that is not Tailwind's own", () => {
      const own = setter("transition-duration", {
        "transition-duration": "var(--duration, 150ms)",
      });
      const duration = setter("transition-duration", {
        "--duration": "200ms",
        "transition-duration": "200ms",
      });

      expect(composes(own, duration)).toBe(false);
    });
  });
});
