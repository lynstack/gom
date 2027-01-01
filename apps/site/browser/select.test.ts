/**
 * The contract of Select, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it. A case draws the
 * select closed, so a test presses its trigger, or a key on it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, forceColors, pressTab } from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  open,
  overflowOf,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** Each case whose list a test opens for the rules of axe: its address, and the name of its select. */
const OPENED = [
  ["select/chosen", "Ngôn ngữ"],
  ["select/groups", "Voice"],
  ["select/with-icons", "Speaker"],
  ["select/stacked-accents", "Ngôn ngữ của giọng đọc (Ấ, Ễ)"],
  ["select/long-label", "Ngôn ngữ mà giọng đọc dùng để đọc văn bản của bạn"],
] as const;

/** The trigger of the select named `name`. */
function triggerOf(page: Page, name: string): Locator {
  return page.getByRole("combobox", { exact: true, name });
}

/** The list of the select named `name`, which is in the page while it is open. */
function listOf(page: Page, name: string): Locator {
  return page.getByRole("listbox", { exact: true, name });
}

/** The column of a select: what holds its trigger. */
function rootOf(trigger: Readonly<Locator>): Locator {
  return trigger.locator("xpath=..");
}

/**
 * Opens the page at `address`, which draws one case, presses the trigger
 * of its select named `name`, and gives the list once it has appeared.
 */
async function openList(
  page: Page,
  address: string,
  name: string,
): Promise<Locator> {
  await open(page, address);
  await triggerOf(page, name).click();
  const list = listOf(page, name);
  await standsStill(list);
  return list;
}

/** The same in jade and light, for what no theme changes. */
async function openCase(
  page: Page,
  address: string,
  name: string,
): Promise<Locator> {
  const list = await openList(page, addressOf("jade", "light", address), name);
  return list;
}

/** Opens the page of a case in jade and light, and gives the focus to the trigger of its select named `name`. */
async function focusCase(
  page: Page,
  address: string,
  name: string,
): Promise<Locator> {
  await open(page, addressOf("jade", "light", address));
  const trigger = triggerOf(page, name);
  await trigger.focus();
  return trigger;
}

/** The words of the option that has the focus in the list named `name`, or nothing. */
async function optionWithFocus(page: Page, name: string): Promise<string> {
  const words = await listOf(page, name).evaluate((list: Element) => {
    const id = list.getAttribute("aria-activedescendant");
    return id === null
      ? ""
      : (document.querySelector(`[id="${id}"]`)?.textContent ?? "");
  });
  return words;
}

/** Presses `key`, and says which option of the list named `name` has the focus then. */
async function optionAfter(
  page: Page,
  name: string,
  key: string,
): Promise<string> {
  await page.keyboard.press(key);
  const words = await optionWithFocus(page, name);
  return words;
}

/** Presses `key` on a closed select, and says what its trigger shows then. */
async function valueAfter(
  page: Page,
  trigger: Readonly<Locator>,
  key: string,
): Promise<string> {
  await page.keyboard.press(key);
  const words = await trigger.textContent();
  return words ?? "";
}

/** The box of what `locator` finds, each side in px from the screen's corner. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return { bottom, height, left, right, top, width };
  });
  return box;
}

/** What a test measures of a trigger: its box, and the room the line of its value gives the letters. */
interface Measured {
  /** How far the ink of the letters rises above their baseline, in px. */
  readonly ink: number;
  /** The trigger as the line of its value, its padding and its edge make it, in px. */
  readonly made: number;
  /** How far the line reaches above the baseline, in px. */
  readonly room: number;
  /** The trigger as the browser draws it, in px. */
  readonly tall: number;
  /** The box that the value is cut at, beside its line, in px. */
  readonly valueLessLine: number;
}

/**
 * The trigger beside what the line of its value and its padding make,
 * and the ink of `letters` in the value's font beside the room that its
 * line gives them. The value is cut at its own box, so the box must be
 * as tall as the line.
 */
async function measure(
  trigger: Readonly<Locator>,
  letters: string,
): Promise<Measured> {
  const measured = await trigger.evaluate((node: Element, text: string) => {
    const value = node.querySelector("[data-part='value-text']") ?? node;
    const box = getComputedStyle(node);
    const style = getComputedStyle(value);
    const pen = document.createElement("canvas").getContext("2d");
    if (pen === null) {
      return { ink: Number.NaN, made: 0, room: 0, tall: 0, valueLessLine: 0 };
    }
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const drawn = pen.measureText(text);
    const line = Number(style.lineHeight.replace("px", ""));
    const font = drawn.fontBoundingBoxAscent + drawn.fontBoundingBoxDescent;
    return {
      ink: drawn.actualBoundingBoxAscent,
      made:
        line +
        Number(box.paddingTop.replace("px", "")) +
        Number(box.paddingBottom.replace("px", "")) +
        Number(box.borderTopWidth.replace("px", "")) +
        Number(box.borderBottomWidth.replace("px", "")),
      room: drawn.fontBoundingBoxAscent + (line - font) / 2,
      tall: node.getBoundingClientRect().height,
      valueLessLine: value.getBoundingClientRect().height - line,
    };
  }, letters);
  return measured;
}

/** What the form of the page holds, as it would send it. */
async function heldByForm(
  page: Page,
): Promise<Readonly<Record<string, string>>> {
  const held = await page.locator("form").evaluate((form: Element) => {
    const entries: Record<string, string> = {};
    if (form instanceof HTMLFormElement) {
      for (const [name, value] of new FormData(form)) {
        entries[name] = typeof value === "string" ? value : value.name;
      }
    }
    return entries;
  });
  return held;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("chosen, its trigger is on card with an edge in input, its value in foreground and its arrow in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "select/chosen"));
      const trigger = triggerOf(page, "Ngôn ngữ");

      await expect(trigger).toHaveText("Tiếng Việt");
      await expect(trigger).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(trigger).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(trigger.getByText("Tiếng Việt")).toHaveCSS(
        "color",
        await colorOf(page, "foreground"),
      );
      await expect(trigger.locator("[data-part='indicator']")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("with nothing chosen, its placeholder is in muted-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "select/none"));
      const trigger = triggerOf(page, "Thành phố");

      await expect(trigger).toHaveText("Chọn một thành phố");
      await expect(trigger.getByText("Chọn một thành phố")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("invalid, its edge and its error are in destructive, and it is described by its error", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "select/invalid"));
      const trigger = triggerOf(page, "Language");
      const destructive = await colorOf(page, "destructive");

      await expect(trigger).toHaveAttribute("aria-invalid", "true");
      await expect(trigger).toHaveAccessibleDescription("Choose a language.");
      await expect(trigger).toHaveCSS("border-top-color", destructive);
      await expect(page.getByText("Choose a language.")).toHaveCSS(
        "color",
        destructive,
      );
    });

    test("Tab moves focus to it, and shows the ring on its edge, 2 px wide", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "select/chosen"));
      const trigger = triggerOf(page, "Ngôn ngữ");

      await expect(trigger).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveCSS("outline-style", "solid");
      await expect(trigger).toHaveCSS("outline-width", "2px");
      await expect(trigger).toHaveCSS("outline-offset", "-1px");
      await expect(trigger).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });

    test("its list is on popover with an edge in border, its text in popover-foreground, and a heading in muted-foreground", async ({
      page,
    }: Fixtures) => {
      const list = await openList(
        page,
        addressOf(theme, scheme, "select/groups"),
        "Voice",
      );

      await expect(list).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(list).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(list).toHaveCSS(
        "color",
        await colorOf(page, "popover-foreground"),
      );
      await expect(list.getByText("English")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
    });

    test("the option that has the focus is on accent in accent-foreground, with the ring inside its edge, and no other is", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "select/chosen"));
      await triggerOf(page, "Ngôn ngữ").press("Enter");
      const list = listOf(page, "Ngôn ngữ");
      const held = list.getByRole("option", { name: "Tiếng Việt" });

      await expect(held).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(held).toHaveCSS(
        "color",
        await colorOf(page, "accent-foreground"),
      );
      await expect(held).toHaveCSS("outline-style", "solid");
      await expect(held).toHaveCSS("outline-width", "2px");
      await expect(held).toHaveCSS("outline-offset", "-2px");
      await expect(held).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(list.getByRole("option", { name: "English" })).toHaveCSS(
        "background-color",
        TRANSPARENT,
      );
    });

    for (const [address, name] of OPENED) {
      test(`${address}, open, is a list named by the label of its select, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const list = await openList(
          page,
          addressOf(theme, scheme, address),
          name,
        );

        await expect(list).toHaveAccessibleName(name);
        await expect(triggerOf(page, name)).toHaveAttribute(
          "aria-expanded",
          "true",
        );
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("what a screen reader meets", () => {
  test("a button that says it is a combobox with a list, named by its label alone, which shows the option that holds", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/with-description"));
    const trigger = triggerOf(page, "Language");

    await expect(trigger).toHaveJSProperty("tagName", "BUTTON");
    await expect(trigger).toHaveAttribute("aria-haspopup", "listbox");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveAccessibleDescription(
      "The voice reads in this language.",
    );
    await expect(trigger).toHaveText("English");
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("open, a list that its trigger controls, with groups named by their headings, the option that holds, and the one that cannot be chosen", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/groups", "Voice");
    const vietnamese = list.getByRole("group", { name: "Tiếng Việt" });
    const id = await list.getAttribute("id");

    await expect(triggerOf(page, "Voice")).toHaveAttribute(
      "aria-controls",
      id ?? "",
    );
    await expect(vietnamese.getByRole("option")).toHaveText([
      "Lan",
      "Minh",
      "Tâm",
    ]);
    await expect(
      list.getByRole("group", { name: "English" }).getByRole("option"),
    ).toHaveText(["Ava", "Sam"]);
    await expect(list.getByRole("option", { selected: true })).toHaveText([
      "Lan",
    ]);
    await expect(list.getByRole("option", { disabled: true })).toHaveText([
      "Tâm",
    ]);
  });

  test("a label whose press moves the focus to the trigger, and does not open the list", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/chosen"));

    await page.locator("label").filter({ hasText: "Ngôn ngữ" }).click();

    await expect(triggerOf(page, "Ngôn ngữ")).toBeFocused();
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("a hidden select that holds the choice for a form, which no rule of axe fails and a screen reader passes by", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/in-a-form"));
    const hidden = page.locator("select");

    await expect(hidden).toHaveAttribute("aria-hidden", "true");
    await expect(hidden).toHaveAttribute("tabindex", "-1");
    await expect(hidden).toHaveCSS("width", "1px");
    await expect(page.getByRole("combobox")).toHaveCount(1);
    expect(await violationsOf(page)).toStrictEqual([]);
  });
});

test.describe("its size", () => {
  for (const [pointer, tall] of [
    ["fine", "36px"],
    ["coarse @coarse", "44px"],
  ] as const) {
    test(`compact is ${tall} tall with a corner of 10 px, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "select/compact"));
      const trigger = triggerOf(page, "Ngôn ngữ (Ấ, Ễ)");

      await expect(trigger).toHaveCSS("height", tall);
      await expect(trigger).toHaveCSS("border-top-left-radius", "10px");
    });
  }

  test("the trigger is 40 px tall, with a corner of 12 px, and its value 14 px on a 24 px line at weight 400", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/chosen"));
    const trigger = triggerOf(page, "Ngôn ngữ");
    const value = trigger.getByText("Tiếng Việt");

    await expect(trigger).toHaveCSS("height", "40px");
    await expect(trigger).toHaveCSS("border-top-left-radius", "12px");
    await expect(trigger).toHaveCSS("border-top-width", "1px");
    await expect(trigger).toHaveCSS("padding-left", "12px");
    await expect(trigger).toHaveCSS("padding-right", "12px");
    await expect(value).toHaveCSS("font-size", "14px");
    await expect(value).toHaveCSS("line-height", "24px");
    await expect(value).toHaveCSS("font-weight", "400");
    await expect(value).toHaveCSS("font-family", TYPEFACE);
  });

  test("the arrow is 16 px, at the end of the trigger, 8 px from the value, and the select is as wide as what holds it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/chosen"));
    const trigger = triggerOf(page, "Ngôn ngữ");
    const box = await boxOf(trigger);
    const value = await boxOf(trigger.locator("[data-part='value-text']"));
    const arrow = await boxOf(trigger.locator("[data-part='indicator']"));
    const drawn = await boxOf(trigger.locator("[data-part='indicator'] svg"));
    const holder = await boxOf(rootOf(trigger).locator("xpath=.."));

    expect({
      arrow: [arrow.width, arrow.height, drawn.width, drawn.height],
      fromEnd: box.right - arrow.right,
      fromValue: arrow.left - value.right,
      widths: [box.width, holder.width],
    }).toStrictEqual({
      arrow: [16, 16, 16, 16],
      // The padding, and the edge.
      fromEnd: 13,
      fromValue: 8,
      widths: [320, 320],
    });
  });

  test("the label is 14 px on a 20 px line at weight 500, the description 2 px under it, and the trigger 6 px under the words", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/with-description"));
    const trigger = triggerOf(page, "Language");
    const label = page.locator("label").filter({ hasText: "Language" });
    const description = page.getByText("The voice reads in this language.");
    const words = await boxOf(label);
    const help = await boxOf(description);
    const box = await boxOf(trigger);

    await expect(label).toHaveCSS("font-size", "14px");
    await expect(label).toHaveCSS("line-height", "20px");
    await expect(label).toHaveCSS("font-weight", "500");
    await expect(description).toHaveCSS("font-weight", "400");
    await expect(description).toHaveCSS(
      "color",
      await colorOf(page, "muted-foreground"),
    );
    expect({
      aboveTheTrigger: box.top - help.bottom,
      underTheLabel: help.top - words.bottom,
    }).toStrictEqual({ aboveTheTrigger: 6, underTheLabel: 2 });
  });

  test("the error is 6 px under the trigger, at weight 400", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/invalid"));
    const error = page.getByText("Choose a language.");
    const trigger = await boxOf(triggerOf(page, "Language"));
    const words = await boxOf(error);

    await expect(error).toHaveCSS("font-weight", "400");
    expect(words.top - trigger.bottom).toBe(6);
  });

  test("the list is as wide as the trigger, 4 px under it with its start edge on the trigger's, with a corner of 14 px, a 1 px edge, 4 px of room and a shadow", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");
    const trigger = await boxOf(triggerOf(page, "Ngôn ngữ"));
    const box = await boxOf(list);

    await expect(list).toHaveCSS("border-top-left-radius", "14px");
    await expect(list).toHaveCSS("border-top-width", "1px");
    await expect(list).toHaveCSS("padding", "4px");
    await expect(list).not.toHaveCSS("box-shadow", "none");
    expect({
      fromStart: box.left - trigger.left,
      fromTrigger: box.top - trigger.bottom,
      width: box.width - trigger.width,
    }).toStrictEqual({ fromStart: 0, fromTrigger: 4, width: 0 });
  });

  test("an option is 32 px tall with a corner of 10 px, its text 14 px on a 20 px line at weight 500, and the check of the one that holds is 16 px, at its end, on that option alone", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");
    const held = list.getByRole("option", { name: "Tiếng Việt" });
    const option = await boxOf(held);
    const check = await boxOf(held.locator("svg"));

    await expect(held).toHaveCSS("height", "32px");
    await expect(held).toHaveCSS("border-top-left-radius", "10px");
    await expect(held).toHaveCSS("font-size", "14px");
    await expect(held).toHaveCSS("line-height", "20px");
    await expect(held).toHaveCSS("font-weight", "500");
    await expect(list.locator("svg")).toHaveCount(1);
    expect({
      fromEnd: option.right - check.right,
      height: check.height,
      width: check.width,
    }).toStrictEqual({ fromEnd: 8, height: 16, width: 16 });
  });

  test("a heading is 12 px on an 18 px line at weight 500, and a group adds no room of its own", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/groups", "Voice");
    const heading = list.getByText("English");
    const before = await boxOf(list.getByRole("option", { name: "Tâm" }));
    const after = await boxOf(heading);

    await expect(heading).toHaveCSS("font-size", "12px");
    await expect(heading).toHaveCSS("line-height", "18px");
    await expect(heading).toHaveCSS("font-weight", "500");
    expect(after.top - before.bottom).toBe(0);
  });

  test("an icon is 16 px, 8 px before the label of its option, and before the value in the trigger for the option that holds", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/with-icons", "Speaker");
    const trigger = triggerOf(page, "Speaker");
    const held = list.getByRole("option", { name: "Minh" });
    const inTrigger = await boxOf(trigger.locator("svg").first());
    const inOption = await boxOf(held.locator("svg").first());
    const value = await boxOf(trigger.getByText("Minh"));
    const label = await boxOf(held.getByText("Minh"));

    expect({
      inOption: [inOption.width, inOption.height, label.left - inOption.right],
      inTrigger: [
        inTrigger.width,
        inTrigger.height,
        value.left - inTrigger.right,
      ],
    }).toStrictEqual({ inOption: [16, 16, 8], inTrigger: [16, 16, 8] });
    await expect(trigger.locator("svg circle").first()).toHaveCSS(
      "color",
      await colorOf(page, "identity-2"),
    );
  });

  test("a list of more options than it shows is 288 px tall and scrolls, opens with the option that holds in sight, and End brings its last option into sight", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/with-description", "Language");
    const last = list.getByRole("option", { name: "한국어" });

    const tall = await list.evaluate((node: Element) => ({
      height: node.getBoundingClientRect().height,
      scrolls: node.scrollHeight > node.clientHeight,
    }));

    expect(tall).toStrictEqual({ height: 288, scrolls: true });
    await expect(list.getByRole("option", { name: "English" })).toBeInViewport({
      ratio: 1,
    });
    await expect(last).not.toBeInViewport({ ratio: 1 });

    await page.keyboard.press("End");

    await expect(last).toBeInViewport({ ratio: 1 });
    expect(await optionWithFocus(page, "Language")).toBe("한국어");
  });

  test("a list with an option longer than its trigger is wider than it, 320 px at most, where the option wraps and keeps its check at its end", async ({
    page,
  }: Fixtures) => {
    const name = "Ngôn ngữ mà giọng đọc dùng để đọc văn bản của bạn";
    const list = await openCase(page, "select/long-label", name);
    const held = list.getByRole("option", { selected: true });
    const option = await boxOf(held);
    const check = await boxOf(held.locator("svg"));
    const box = await boxOf(list);
    const trigger = await boxOf(triggerOf(page, name));

    expect({
      list: box.width,
      trigger: trigger.width,
    }).toStrictEqual({ list: 320, trigger: 288 });
    // Two lines of 20 px, and the option's 12 px.
    expect(option.height).toBe(52);
    expect(option.right - check.right).toBe(8);
    expect(await overflowOf(list)).toBe(0);
  });

  test("a list with no room under its trigger opens above it, 4 px from it", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(
      page,
      "select/at-the-bottom",
      "Thành phố ở cuối trang",
    );
    const trigger = await boxOf(triggerOf(page, "Thành phố ở cuối trang"));
    const box = await boxOf(list);

    expect({
      fromStart: box.left - trigger.left,
      fromTrigger: trigger.top - box.bottom,
    }).toStrictEqual({ fromStart: 0, fromTrigger: 4 });
  });

  test("on a phone the trigger is 44 px tall with text of 16 px on a 28 px line, an option is 44 px tall at least, a long one wraps, and the list is 8 px inside each side of the screen @coarse", async ({
    page,
  }: Fixtures) => {
    const name = "Ngôn ngữ mà giọng đọc dùng để đọc văn bản của bạn";
    const list = await openCase(page, "select/long-label", name);
    const trigger = triggerOf(page, name);
    const value = trigger.locator("[data-part='value-text']");
    const box = await boxOf(list);
    const heights = await list
      .getByRole("option")
      .evaluateAll((options: readonly Element[]) =>
        options.map((option: Element) => option.getBoundingClientRect().height),
      );

    await expect(trigger).toHaveCSS("height", "44px");
    await expect(value).toHaveCSS("font-size", "16px");
    await expect(value).toHaveCSS("line-height", "28px");
    // The first label takes two lines of 20 px, and its option's 12 px.
    expect(heights).toStrictEqual([52, 44, 44, 44]);
    expect({
      fromEnd: 320 - box.right,
      fromStart: box.left,
      width: box.width,
    }).toStrictEqual({ fromEnd: 8, fromStart: 8, width: 304 });
  });
});

test.describe("beside a text field", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`a text field and a select are as tall, and level at the top and at the bottom, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "select/in-a-form"));
      await expect(triggerOf(page, "Language (required)")).toBeVisible();

      const boxes = await page
        .locator("main")
        .locator("input, button[role='combobox']")
        .evaluateAll((controls: readonly Element[]) =>
          controls.map((control: Element) => {
            const { bottom, height, top } = control.getBoundingClientRect();
            return { bottom, height, top };
          }),
        );
      const [first] = boxes;

      expect(boxes).toHaveLength(2);
      expect(boxes).toStrictEqual([first, first]);
    });
  }
});

test.describe("stacked accents", () => {
  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`the trigger is as tall as the line of its value and its padding make it, the value is cut at a box as tall as its line, and the line holds the upper mark of Ễ, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "select/stacked-accents"));
      const trigger = triggerOf(page, "Ngôn ngữ của giọng đọc (Ấ, Ễ)");

      await expect(trigger).toContainText("Tiếng Việt (Ấ, Ễ, ỗ, ự)");

      const measured = await measure(trigger, "ẤỄỖỰ");

      expect(measured.tall).toBe(measured.made);
      expect(measured.valueLessLine).toBe(0);
      expect(measured.ink).toBeGreaterThan(measured.room - 4);
      expect(measured.ink).toBeLessThanOrEqual(measured.room);
    });
  }

  test("a value too long for the trigger is on one line and ends in an ellipsis, and the placeholder of another is whole", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/stacked-accents"));
    const cut = triggerOf(page, "Ngôn ngữ của giọng đọc (Ấ, Ễ)").locator(
      "[data-part='value-text']",
    );
    const whole = triggerOf(page, "Họ và tên người đọc").locator(
      "[data-part='value-text']",
    );

    await expect(cut).toHaveCSS("text-overflow", "ellipsis");
    await expect(cut).toHaveCSS("white-space", "nowrap");
    await expect(cut).toHaveCSS("overflow-x", "hidden");
    expect(await overflowOf(cut)).toBeGreaterThan(0);
    await expect(whole).toHaveText("ĐỖ QUYÊN: ẤỄỖỰ");
    expect(await overflowOf(whole)).toBe(0);
  });

  test("a trigger with no value and no placeholder is as tall as any", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/empty"));
    const trigger = triggerOf(page, "Giọng đọc chưa chọn");

    await expect(trigger).toHaveText("");
    await expect(trigger).toHaveCSS("height", "40px");
  });
});

test.describe("long words", () => {
  test("the label, the description and the error wrap, and the select is no wider than its place", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/long-label"));
    const trigger = triggerOf(
      page,
      "Ngôn ngữ mà giọng đọc dùng để đọc văn bản của bạn",
    );
    const root = rootOf(trigger);
    const heights = await root.evaluate((node: Element) =>
      ["label", "[id$='-description']", "[id$='-error']"].map(
        (part: string) =>
          node.querySelector(part)?.getBoundingClientRect().height ?? 0,
      ),
    );

    expect(Math.min(...heights)).toBeGreaterThan(20);
    expect(await overflowOf(root)).toBe(0);
    await expect(root).toHaveCSS("width", "288px");
    await expect(trigger).toHaveCSS("height", "40px");
  });

  test("a select in a column narrower than its value is as wide as the column, and no wider", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/stacked-accents"));
    const trigger = triggerOf(page, "Ngôn ngữ của giọng đọc (Ấ, Ễ)");

    await expect(rootOf(trigger)).toHaveCSS("width", "248px");
    await expect(trigger).toHaveCSS("width", "248px");
  });
});

test.describe("opening", () => {
  test("the list appears over 140 ms from the edge of its trigger, on the layer of what floats", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");

    await expect(list).toHaveCSS("animation-name", "gom-dialog-in");
    await expect(list).toHaveCSS("animation-duration", "0.14s");
    await expect(list).toHaveCSS("transform-origin", /px -4px$/u);
    await expect(list.locator("xpath=..")).toHaveCSS("z-index", "50");
  });

  test("with reduced motion it appears at once, and still leaves the page when closed", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");

    await expect(list).toHaveCSS("animation-duration", NO_TIME);

    await page.keyboard.press("Escape");

    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("by a press, the list takes the focus, on the option that holds; the page behind stays in use", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");

    await expect(list).toBeFocused();
    expect(await optionWithFocus(page, "Ngôn ngữ")).toBe("Tiếng Việt");
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).not.toHaveCSS("pointer-events", "none");
  });

  test("by a press with nothing chosen, no option has the focus", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/none", "Thành phố");

    await expect(list).toBeFocused();
    expect(await optionWithFocus(page, "Thành phố")).toBe("");
  });

  for (const [key, none] of [
    ["Enter", "Hà Nội"],
    ["Space", "Hà Nội"],
    ["ArrowDown", "Hà Nội"],
    ["ArrowUp", "Sài Gòn"],
  ] as const) {
    test(`by ${key} on its trigger, the focus is on the option that holds, or with none chosen on ${none}`, async ({
      page,
    }: Fixtures) => {
      await focusCase(page, "select/chosen", "Ngôn ngữ");
      await page.keyboard.press(key);
      await standsStill(listOf(page, "Ngôn ngữ"));

      await expect
        .poll(async () => {
          const words = await optionWithFocus(page, "Ngôn ngữ");
          return words;
        })
        .toBe("Tiếng Việt");

      await focusCase(page, "select/none", "Thành phố");
      await page.keyboard.press(key);
      await standsStill(listOf(page, "Thành phố"));

      await expect
        .poll(async () => {
          const words = await optionWithFocus(page, "Thành phố");
          return words;
        })
        .toBe(none);
    });
  }
});

test.describe("the keyboard, while the list is closed", () => {
  test("the right and left arrows choose the next option and the one before, and stop at each end; Home and End choose the first and the last; none opens the list", async ({
    page,
  }: Fixtures) => {
    const trigger = await focusCase(page, "select/chosen", "Ngôn ngữ");

    expect([
      await valueAfter(page, trigger, "ArrowRight"),
      await valueAfter(page, trigger, "ArrowRight"),
      await valueAfter(page, trigger, "Home"),
      await valueAfter(page, trigger, "ArrowLeft"),
      await valueAfter(page, trigger, "End"),
      await valueAfter(page, trigger, "ArrowLeft"),
    ]).toStrictEqual([
      "日本語",
      "日本語",
      "English",
      "English",
      "日本語",
      "Tiếng Việt",
    ]);
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });

  test("a letter chooses the next option whose label starts with it, whatever the marks of its letters, and passes over one that cannot be chosen", async ({
    page,
  }: Fixtures) => {
    const trigger = await focusCase(page, "select/none", "Thành phố");

    // "Đà Nẵng" and "Đồng Hới" start with d once their marks are off, and
    // "Huế", which starts with h, cannot be chosen.
    expect([
      await valueAfter(page, trigger, "d"),
      await valueAfter(page, trigger, "d"),
      await valueAfter(page, trigger, "d"),
    ]).toStrictEqual(["Đà Nẵng", "Đồng Hới", "Đà Nẵng"]);
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("a letter typed after another, at once, looks for a label that starts with both", async ({
    page,
  }: Fixtures) => {
    const trigger = await focusCase(page, "select/none", "Thành phố");

    await page.keyboard.type("do");

    await expect(trigger).toHaveText("Đồng Hới");
  });
});

test.describe("the keyboard, in the list", () => {
  test("the arrows pass over an option that cannot be chosen and stop at each end, Home and End go to an end, and nothing is chosen", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "select/none", "Thành phố");
    const seen = [
      await optionAfter(page, "Thành phố", "ArrowDown"),
      await optionAfter(page, "Thành phố", "ArrowDown"),
      await optionAfter(page, "Thành phố", "ArrowDown"),
      await optionAfter(page, "Thành phố", "End"),
      await optionAfter(page, "Thành phố", "ArrowDown"),
      await optionAfter(page, "Thành phố", "ArrowUp"),
      await optionAfter(page, "Thành phố", "Home"),
      await optionAfter(page, "Thành phố", "ArrowUp"),
    ];

    expect(seen).toStrictEqual([
      "Hà Nội",
      "Đà Nẵng",
      "Đồng Hới",
      "Sài Gòn",
      "Sài Gòn",
      "Đồng Hới",
      "Hà Nội",
      "Hà Nội",
    ]);
    await expect(triggerOf(page, "Thành phố")).toHaveText("Chọn một thành phố");
  });

  test("a letter goes to the next option whose label starts with it, whatever the marks of its letters: d finds Đà Nẵng, then Đồng Hới", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "select/none", "Thành phố");

    // The same letter typed again goes on to the next option that starts with it.
    expect([
      await optionAfter(page, "Thành phố", "d"),
      await optionAfter(page, "Thành phố", "d"),
      await optionAfter(page, "Thành phố", "d"),
    ]).toStrictEqual(["Đà Nẵng", "Đồng Hới", "Đà Nẵng"]);
  });

  for (const key of ["Enter", "Space"] as const) {
    test(`${key} chooses the option that has the focus: the list closes, the trigger shows the choice and takes the focus back, and the check is on it the next time`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, "select/chosen", "Ngôn ngữ");
      const trigger = triggerOf(page, "Ngôn ngữ");

      await page.keyboard.press("Home");
      await page.keyboard.press(key);

      await expect(page.getByRole("listbox")).toHaveCount(0);
      await expect(trigger).toHaveText("English");
      await expect(trigger).toBeFocused();

      await page.keyboard.press("Enter");

      await expect(page.getByRole("option", { selected: true })).toHaveText([
        "English",
      ]);
    });
  }

  test("Escape closes the list with the choice as it was, and the focus goes back to the trigger", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "select/chosen", "Ngôn ngữ");
    const trigger = triggerOf(page, "Ngôn ngữ");

    await page.keyboard.press("Home");
    await page.keyboard.press("Escape");

    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toHaveText("Tiếng Việt");
    await expect(trigger).toBeFocused();
  });

  test("Tab leaves the focus in the list, which stays open", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");

    await pressTab(page);

    await expect(list).toBeFocused();
    await expect(list).toBeVisible();
  });
});

test.describe("the pointer", () => {
  test("over an option, shows its fill and no ring, and takes the focus from the option that had it", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/chosen", "Ngôn ngữ");
    const held = list.getByRole("option", { name: "Tiếng Việt" });
    const other = list.getByRole("option", { name: "English" });

    await other.hover();

    await expect(other).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
    await expect(other).toHaveCSS("outline-color", TRANSPARENT);
    await expect(held).toHaveCSS("background-color", TRANSPARENT);
    expect(await optionWithFocus(page, "Ngôn ngữ")).toBe("English");
  });

  test("a press on an option chooses it: the list leaves the page, the trigger shows the choice and takes the focus back", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/none", "Thành phố");
    const trigger = triggerOf(page, "Thành phố");

    await list.getByRole("option", { name: "Đồng Hới" }).click();

    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toHaveText("Đồng Hới");
    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(drawnInBody(page)).toHaveCount(1);
  });

  test("an option that cannot be chosen is half as opaque, and takes no fill under the pointer and no press", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/none", "Thành phố");
    const option = list.getByRole("option", { name: "Huế" });

    await expect(option).toHaveCSS("opacity", "0.5");
    await expect(option).toHaveCSS("cursor", "default");

    await option.hover();
    // The press is on the place, not on the option: an option that takes
    // no press is one that Playwright would wait for.
    await page.mouse.down();
    await page.mouse.up();

    await expect(option).toHaveCSS("background-color", TRANSPARENT);
    await expect(list).toBeVisible();
    await expect(triggerOf(page, "Thành phố")).toHaveText("Chọn một thành phố");
  });
});

test.describe("closing", () => {
  for (const way of [
    "Escape",
    "a press on its trigger",
    "a press beside it",
  ] as const) {
    test(`by ${way}, it leaves the page with the choice as it was, and the focus goes back to its trigger`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, "select/chosen", "Ngôn ngữ");
      const trigger = triggerOf(page, "Ngôn ngữ");
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a press beside it": async (): Promise<void> => {
          await page.mouse.click(600, 400);
        },
        "a press on its trigger": async (): Promise<void> => {
          await trigger.click();
        },
      };

      await ways[way]();

      await expect(page.getByRole("listbox")).toHaveCount(0);
      await expect(trigger).toBeFocused();
      await expect(trigger).toHaveText("Tiếng Việt");
      await expect(trigger).toHaveAttribute("aria-expanded", "false");
      await expect(drawnInBody(page)).toHaveCount(1);
    });
  }
});

test.describe("busy and disabled", () => {
  test("busy, the whole select is dimmed to half, a spinner of 16 px turns where the arrow was, and it keeps the focus and opens by no press and no key", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/busy"));
    const trigger = triggerOf(page, "Voice");
    const spinner = trigger.locator("[data-part='indicator'] svg");

    await pressTab(page);

    await expect(trigger).toBeFocused();
    await expect(trigger).toHaveAttribute("aria-disabled", "true");
    await expect(rootOf(trigger)).toHaveCSS("opacity", "0.5");
    await expect(spinner).toHaveCSS("animation-name", "gom-spinner-turn");
    await expect(spinner).toHaveCSS("width", "16px");

    await page.keyboard.press("Enter");
    await page.keyboard.press("ArrowDown");
    // The press is on the place, not on the trigger: a trigger that says
    // it is disabled is one that Playwright would wait for.
    await trigger.hover();
    await page.mouse.down();
    await page.mouse.up();

    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("disabled, the whole select is dimmed to half, and takes no focus", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/disabled"));
    const trigger = triggerOf(page, "Giọng đọc");

    await pressTab(page);

    await expect(trigger).toBeDisabled();
    await expect(trigger).not.toBeFocused();
    await expect(rootOf(trigger)).toHaveCSS("opacity", "0.5");
  });

  test("an option that cannot be chosen dims no select: its hidden select holds a disabled option, and the select is as opaque as any", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/groups"));
    const trigger = triggerOf(page, "Voice");

    await expect(page.locator("select option[disabled]")).toHaveCount(1);
    await expect(rootOf(trigger)).toHaveCSS("opacity", "1");
  });
});

test.describe("an edge that changes", () => {
  test("takes 150 ms, and no time with reduced motion", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/invalid"));
    const trigger = triggerOf(page, "Language");

    await expect(trigger).toHaveCSS("transition-property", "border-color");
    await expect(trigger).toHaveCSS("transition-duration", "0.15s");

    await page.emulateMedia({ reducedMotion: "reduce" });

    await expect(trigger).toHaveCSS("transition-duration", NO_TIME);
  });

  test("goes back to input once a person chooses, and the error leaves", async ({
    page,
  }: Fixtures) => {
    const list = await openCase(page, "select/invalid", "Language");
    const trigger = triggerOf(page, "Language");

    await list.getByRole("option", { name: "Tiếng Việt" }).click();

    await expect(trigger).toHaveAttribute("aria-invalid", "false");
    await expect(page.getByText("Choose a language.")).toHaveCount(0);
    await expect(trigger).toHaveCSS(
      "border-top-color",
      await colorOf(page, "input"),
    );
  });
});

test.describe("in forced colors", () => {
  test("the trigger and the list are drawn by their edges, and the option that has the focus by an outline, under the pointer too", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    const list = await openCase(page, "select/none", "Thành phố");
    const trigger = triggerOf(page, "Thành phố");
    const option = list.getByRole("option", { name: "Hà Nội" });

    await expect(trigger).toHaveCSS("border-top-style", "solid");
    await expect(trigger).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(list).toHaveCSS("border-top-width", "1px");
    await expect(list).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(option).toHaveCSS("outline-style", "none");

    await option.hover();

    await expect(option).toHaveCSS("outline-style", "solid");
    await expect(option).toHaveCSS("outline-width", "2px");
    await expect(option).not.toHaveCSS("outline-color", TRANSPARENT);
  });
});

test.describe("a label that is hidden", () => {
  test("still names the select and takes no room: the trigger stands at the top of the select", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/label-hidden"));
    const trigger = triggerOf(page, "Language");
    const label = page.locator("label").filter({ hasText: "Language" });
    const labelBox = await label.boundingBox();
    const box = await boxOf(trigger);
    const root = await boxOf(rootOf(trigger));

    await expect(trigger).toHaveAccessibleName("Language");
    expect([labelBox?.width, labelBox?.height]).toStrictEqual([1, 1]);
    expect(box.top).toBe(root.top);
  });

  test("leaves the description at the top of the select, 6 px above the trigger, and the error under it", async ({
    page,
  }: Fixtures) => {
    await open(
      page,
      addressOf("jade", "light", "select/label-hidden-described"),
    );
    const trigger = triggerOf(page, "Ngôn ngữ của giọng đọc");
    const help = await boxOf(page.getByText("Giọng đọc dùng ngôn ngữ này."));
    const wrong = await boxOf(page.getByText("Ngôn ngữ này chưa được hỗ trợ."));
    const box = await boxOf(trigger);
    const root = await boxOf(rootOf(trigger));

    await expect(trigger).toHaveAccessibleDescription(
      "Giọng đọc dùng ngôn ngữ này. Ngôn ngữ này chưa được hỗ trợ.",
    );
    expect({
      aboveTheDescription: help.top - root.top,
      aboveTheTrigger: box.top - help.bottom,
      underTheTrigger: wrong.top - box.bottom,
    }).toStrictEqual({
      aboveTheDescription: 0,
      aboveTheTrigger: 6,
      underTheTrigger: 6,
    });
  });
});

test.describe("in a form that the browser sends", () => {
  test("with nothing chosen the form holds nothing under its name, and the browser does not send it: the focus goes to the trigger", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/in-a-form"));
    const trigger = triggerOf(page, "Language (required)");

    await expect(trigger).toHaveAttribute("aria-required", "true");
    await expect(page.locator("select")).toHaveAttribute("required", "");
    expect(await heldByForm(page)).toStrictEqual({ name: "Sam’s voice" });

    await page.getByRole("button", { name: "Save" }).press("Enter");

    await expect(trigger).toBeFocused();
    await expect(page.getByText("Nothing sent yet.")).toBeVisible();
    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("with a choice the form sends its value under its name, and a reset by the app puts nothing chosen back, in the form too", async ({
    page,
  }: Fixtures) => {
    const trigger = await focusCase(
      page,
      "select/in-a-form",
      "Language (required)",
    );

    await page.keyboard.press("Enter");
    await standsStill(listOf(page, "Language (required)"));
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("Enter");

    await expect(trigger).toHaveText("Tiếng Việt");
    expect(await heldByForm(page)).toStrictEqual({
      language: "vi",
      name: "Sam’s voice",
    });

    await page.getByRole("button", { name: "Save" }).press("Enter");

    await expect(
      page.getByText('Sent: {"name":"Sam’s voice","language":"vi"}'),
    ).toBeVisible();

    await page.getByRole("button", { name: "Reset" }).press("Enter");

    await expect(trigger).toHaveText("Choose");
    await expect
      .poll(async () => {
        const held = await heldByForm(page);
        return held;
      })
      .toStrictEqual({ name: "Sam’s voice" });
  });

  test("reset with no answer from the app: a select first drawn with a choice goes back to it, one first drawn with none keeps its choice, and the form holds what each shows", async ({
    page,
  }: Fixtures) => {
    const city = await focusCase(
      page,
      "select/form-reset",
      "Thành phố của giọng đọc",
    );
    const language = triggerOf(page, "Ngôn ngữ của văn bản");

    await page.keyboard.press("End");
    await language.focus();
    await page.keyboard.press("Home");

    await expect(city).toHaveText("Sài Gòn");
    await expect(language).toHaveText("English");
    expect(await heldByForm(page)).toStrictEqual({
      "ngon-ngu": "en",
      "thanh-pho": "sai-gon",
    });

    await page.getByRole("button", { name: "Đặt lại" }).press("Enter");

    await expect(city).toHaveText("Đà Nẵng");
    await expect(language).toHaveText("English");
    await expect
      .poll(async () => {
        const held = await heldByForm(page);
        return held;
      })
      .toStrictEqual({ "ngon-ngu": "en", "thanh-pho": "da-nang" });
  });
});

test.describe("in a dialog", () => {
  test("its list is in front of the dialog, Escape closes the list alone, and the focus goes back to the trigger; Escape again closes the dialog", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/in-a-dialog"));
    await page.getByRole("button", { name: "Mở hộp thoại" }).press("Enter");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    const trigger = dialog.getByRole("combobox", { name: "Ngôn ngữ" });

    await trigger.click();
    const list = listOf(page, "Ngôn ngữ");
    await standsStill(list);
    const inFront = await list.evaluate((node: Element) => {
      const { height, left, top, width } = node.getBoundingClientRect();
      const there = document.elementFromPoint(
        left + width / 2,
        top + height / 2,
      );
      return node.contains(there);
    });

    expect(inFront).toBe(true);
    await expect(list).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(trigger).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("a choice in its list closes the list, and leaves the dialog open", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "select/in-a-dialog"));
    await page.getByRole("button", { name: "Mở hộp thoại" }).press("Enter");
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    const trigger = dialog.getByRole("combobox", { name: "Ngôn ngữ" });

    await trigger.click();
    await standsStill(listOf(page, "Ngôn ngữ"));
    await page.getByRole("option", { name: "English" }).click();

    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(trigger).toHaveText("English");
    await expect(trigger).toBeFocused();
    await expect(dialog).toBeVisible();
  });
});

test("opened by a pointer, the option with the focus has no ring, a key gives it one, and opened by a key it has one from the start", async ({
  page,
}: Fixtures) => {
  const list = await openCase(page, "select/groups", "Voice");
  const ring = await colorOf(page, "ring");

  await expect(list.getByRole("option", { name: "Lan" })).toHaveCSS(
    "outline-color",
    TRANSPARENT,
  );

  await page.keyboard.press("ArrowDown");

  await expect(list.getByRole("option", { name: "Minh" })).toHaveCSS(
    "outline-color",
    ring,
  );

  await page.keyboard.press("Escape");
  await expect(list).toHaveCount(0);
  await page.keyboard.press("Enter");

  await expect(list.getByRole("option", { name: "Lan" })).toHaveCSS(
    "outline-color",
    ring,
  );
});
