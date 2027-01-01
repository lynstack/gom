import { describe, expect, it } from "vitest";
import {
  transitionedProperties,
  wrongKeyframes,
  wrongTransitions,
} from "./motion-checks.ts";

describe(transitionedProperties, () => {
  it("names each property of the shorthand, whatever the order of its words", () => {
    const css = `.a { transition: color 150ms, scale 120ms ease-out, 200ms cubic-bezier(0.32, 0.72, 0, 1) translate; }`;

    expect(transitionedProperties(css)).toStrictEqual([
      "color",
      "scale",
      "translate",
    ]);
  });

  it("names each property of the longhand, once", () => {
    const css = `.a { transition-property: color, background-color; } .b { transition-property: color; transition-duration: 150ms; }`;

    expect(transitionedProperties(css)).toStrictEqual([
      "color",
      "background-color",
    ]);
  });

  it("reads an item with no property as all, as CSS does", () => {
    expect(
      transitionedProperties(`.a { transition: 150ms ease-in; }`),
    ).toStrictEqual(["all"]);
  });

  it("leaves what is no transition: a value from a variable, and view-transition-name", () => {
    const css = `.a { transition-property: var(--tw-property); view-transition-name: hero; }`;

    expect(transitionedProperties(css)).toStrictEqual([]);
  });
});

describe(wrongTransitions, () => {
  it.each([
    [
      `.a { transition: color 150ms, background-color 150ms, border-color 150ms, scale 120ms ease-out; }`,
    ],
    [
      `.a { transition-property: transform, translate, scale, rotate, opacity; }`,
    ],
    [
      `.a { transition-property: color, outline-color, text-decoration-color, fill, stroke, --tw-gradient-from, --tw-gradient-via, --tw-gradient-to; }`,
    ],
  ])("allows a transform, an opacity and a color: %s", (css: string) => {
    expect(wrongTransitions(css)).toStrictEqual([]);
  });

  it.each([
    [`.a { transition: all 150ms; }`, ["all"]],
    [`.a { transition: 150ms; }`, ["all"]],
    [`.a { transition: height 200ms, color 150ms; }`, ["height"]],
    [`.a { transition-property: box-shadow, opacity; }`, ["box-shadow"]],
    [
      `.a { transition-property: width, margin-inline-start; }`,
      ["width", "margin-inline-start"],
    ],
  ])(
    "refuses a size, a place, a shadow and all: %s",
    (css: string, wrong: readonly string[]) => {
      expect(wrongTransitions(css)).toStrictEqual(wrong);
    },
  );
});

describe("wrongTransitions of a sidebar", () => {
  const css = `.a { transition: width 200ms ease-out, height 200ms, opacity 100ms; }`;

  it("allows its width, and no other size", () => {
    expect(wrongTransitions(css, "sidebarRecipe")).toStrictEqual(["height"]);
  });

  it("allows no other recipe a width", () => {
    expect(wrongTransitions(css, "sheetRecipe")).toStrictEqual([
      "width",
      "height",
    ]);
  });
});

describe(wrongKeyframes, () => {
  it("allows keyframes that set a transform and an opacity, at any step", () => {
    const css = `
      @keyframes in { from { opacity: 0; scale: 0.97; } }
      @keyframes out { 0% { translate: 0 0; } 100% { translate: 0 100%; transform: rotate(1deg); rotate: 1deg; } }
    `;

    expect(wrongKeyframes(css)).toStrictEqual([]);
  });

  it("finds a size, a place and a color, each once, with the keyframes that set it", () => {
    const css = `
      @keyframes grow { from { height: 0; opacity: 0 } to { height: 10px } }
      @keyframes tint { 50% { background-color: red; top: 0; } }
    `;

    expect(wrongKeyframes(css)).toStrictEqual([
      "grow: height",
      "tint: background-color",
      "tint: top",
    ]);
  });

  it("allows a height, and no other size, in the keyframes of an accordion alone", () => {
    const css = `
      @keyframes gom-accordion-in { from { height: 0; opacity: 0 } to { height: var(--height); width: 1px } }
      @keyframes gom-accordion-out { to { height: 0; margin-top: 0 } }
      @keyframes gom-accordion-in-card { to { height: 0 } }
    `;

    expect(wrongKeyframes(css)).toStrictEqual([
      "gom-accordion-in: width",
      "gom-accordion-out: margin-top",
      "gom-accordion-in-card: height",
    ]);
  });

  it("leaves what is outside any keyframes", () => {
    expect(
      wrongKeyframes(
        `.a { height: 1px; } @keyframes in { from { opacity: 0 } }`,
      ),
    ).toStrictEqual([]);
  });
});
