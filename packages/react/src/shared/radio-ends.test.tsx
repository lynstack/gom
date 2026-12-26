import { describe, expect, it, vi } from "vitest";

import { goRound } from "./radio-ends.ts";

/** A press of a key, as these tests write one. */
interface Press {
  readonly altKey?: boolean;
  readonly ctrlKey?: boolean;
  readonly key: string;
  readonly metaKey?: boolean;
}

/** A group of three radio buttons of one name, with what `more` adds, in the page. */
function groupOf(more = ""): HTMLFieldSetElement {
  const group = document.createElement("fieldset");
  group.innerHTML = `
    <input type="radio" name="ai" value="một">
    <input type="radio" name="ai" value="hai">
    <input type="radio" name="ai" value="ba">
    ${more}`;
  group.addEventListener("keydown", goRound);
  document.body.append(group);
  return group;
}

/** The radio button of `group` that holds `value`. */
function radioOf(group: Element, value: string): HTMLInputElement {
  const radio = group.querySelector<HTMLInputElement>(`[value="${value}"]`);
  if (radio === null) {
    throw new Error(`No radio button holds ${value}.`);
  }
  return radio;
}

/**
 * Presses `key` on the radio button of `group` that holds `value`, as a
 * browser that does nothing with it itself.
 *
 * @returns Whether the press was left to the browser.
 */
function press(group: Element, value: string, key: Press): boolean {
  const radio = radioOf(group, value);
  radio.focus();
  return radio.dispatchEvent(
    new KeyboardEvent("keydown", { bubbles: true, cancelable: true, ...key }),
  );
}

/** The value of the radio button that has the focus, and of each that is checked. */
function standing(group: Element): readonly (string | null | undefined)[] {
  return [
    document.activeElement?.getAttribute("value"),
    ...[...group.querySelectorAll(":checked")].map((radio: Element) =>
      radio.getAttribute("value"),
    ),
  ];
}

describe("an arrow at an end of a group of radio buttons", () => {
  it.each(["ArrowDown", "ArrowRight"])(
    "%s on the last chooses the first, gives it the focus, and takes the press from the browser",
    (key: string) => {
      const group = groupOf();

      expect(press(group, "ba", { key })).toBe(false);
      expect(standing(group)).toStrictEqual(["một", "một"]);
    },
  );

  it.each(["ArrowUp", "ArrowLeft"])(
    "%s on the first chooses the last, gives it the focus, and takes the press from the browser",
    (key: string) => {
      const group = groupOf();

      expect(press(group, "một", { key })).toBe(false);
      expect(standing(group)).toStrictEqual(["ba", "ba"]);
    },
  );

  it("tells the page of the choice, as a press on the button does", () => {
    const group = groupOf();
    const told = vi.fn<() => void>();
    group.addEventListener("change", told);

    press(group, "ba", { key: "ArrowDown" });

    expect(told).toHaveBeenCalledExactlyOnceWith(
      expect.objectContaining({ target: radioOf(group, "một") }),
    );
  });

  it("passes over a button that is disabled at an end, both ways", () => {
    const group = groupOf();
    radioOf(group, "ba").disabled = true;

    expect(press(group, "hai", { key: "ArrowDown" })).toBe(false);
    expect(standing(group)).toStrictEqual(["một", "một"]);

    radioOf(group, "ba").disabled = false;
    radioOf(group, "một").disabled = true;

    expect(press(group, "hai", { key: "ArrowUp" })).toBe(false);
    expect(standing(group)).toStrictEqual(["ba", "ba"]);
  });

  it("stays in its group: a button of another name is no end of it", () => {
    const group = groupOf('<input type="radio" name="khác" value="bốn">');

    expect(press(group, "ba", { key: "ArrowDown" })).toBe(false);
    expect(standing(group)).toStrictEqual(["một", "một"]);
  });

  it.each([
    [
      "an arrow on a button that is at neither end",
      "hai",
      { key: "ArrowDown" },
    ],
    [
      "the arrow that leads into the group from its last button",
      "ba",
      { key: "ArrowUp" },
    ],
    [
      "the arrow that leads into the group from its first button",
      "một",
      { key: "ArrowDown" },
    ],
    ["another key", "ba", { key: "End" }],
    ["an arrow with Control", "ba", { ctrlKey: true, key: "ArrowDown" }],
    ["an arrow with Alt", "ba", { altKey: true, key: "ArrowDown" }],
    ["an arrow with Meta", "ba", { key: "ArrowDown", metaKey: true }],
  ])(
    "leaves %s to the browser, and chooses nothing",
    (_what: string, value: string, key: Press) => {
      const group = groupOf();

      expect(press(group, value, key)).toBe(true);
      expect(standing(group)).toStrictEqual([value]);
    },
  );

  it("leaves the arrows of a group of one to the browser", () => {
    const group = groupOf();
    radioOf(group, "một").disabled = true;
    radioOf(group, "hai").disabled = true;

    expect(press(group, "ba", { key: "ArrowDown" })).toBe(true);
    expect(press(group, "ba", { key: "ArrowUp" })).toBe(true);
    expect(standing(group)).toStrictEqual(["ba"]);
  });
});
