/**
 * The contract of Combobox and MultiCombobox, on the cases the site
 * draws: what a person and a screen reader meet, whatever binding drew
 * them. A case draws the combobox closed, so a test presses its input, or
 * a key in it.
 */
import type { Locator, Page } from "@playwright/test";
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
import { TYPEFACE, forceColors, pressTab } from "./engines.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Each case that a test opens for the rules of axe: its address, the name of its combobox, and what is typed. */
const OPENED = [
  ["combobox/chosen", "Thành phố", ""],
  ["combobox/chosen", "Thành phố", "da"],
  ["combobox/none", "Thành phố", "zz"],
  ["combobox/loading", "Thành phố", ""],
  ["combobox/creates", "Thành phố", "da"],
  ["combobox/chips", "Người nhận", "an"],
  ["combobox/stacked-accents", "Giọng đọc (Ấ, Ễ)", ""],
] as const;

/** The input of the combobox named `name`. */
function inputOf(page: Page, name = "Thành phố"): Locator {
  return page.getByRole("combobox", { exact: true, name });
}

/** The box around the input `input`. */
function boxAround(input: Readonly<Locator>): Locator {
  return input.locator("xpath=ancestor::*[@data-part='control']");
}

/** How late a slow device draws a frame, in ms. */
const LATE_FRAME_MS = 100;

/** The panel that holds the open list. */
function panelOf(page: Page): Locator {
  return page.locator("[data-part='content']");
}

/** The option of the open list named `name`. */
function optionOf(page: Page, name: string): Locator {
  return page.getByRole("option", { name });
}

/** Opens the page of a case in jade and light, and gives the input of its combobox named `name`. */
async function openCase(
  page: Page,
  address: string,
  name?: string,
): Promise<Locator> {
  await open(page, addressOf("jade", "light", address));
  return inputOf(page, name);
}

/** The same, with its list open by a press. */
async function openList(
  page: Page,
  address: string,
  name?: string,
): Promise<Locator> {
  const input = await openCase(page, address, name);
  await input.click();
  await standsStill(panelOf(page));
  return input;
}

/** The words of the active option, or nothing. */
async function activeOf(input: Readonly<Locator>): Promise<string> {
  const words = await input.evaluate((node: Element) => {
    const id = node.getAttribute("aria-activedescendant") ?? "";
    return document.querySelector(`[id="${id}"]`)?.textContent ?? "";
  });
  return words;
}

/** The text that is selected in the input `input`, and where its caret is. */
async function selectedIn(
  input: Readonly<Locator>,
): Promise<{ readonly at: number; readonly text: string }> {
  const selected = await input.evaluate((node: Element) =>
    node instanceof HTMLInputElement
      ? {
          at: node.selectionStart ?? 0,
          text: node.value.slice(
            node.selectionStart ?? 0,
            node.selectionEnd ?? 0,
          ),
        }
      : { at: 0, text: "" },
  );
  return selected;
}

/** The box of what `locator` finds, each side in px from the screen's corner. */
async function rectOf(locator: Readonly<Locator>): Promise<{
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

/**
 * How far the ink of `letters` rises above their baseline in the font of
 * what `locator` finds, and how far its line does, both in px.
 */
async function inkIn(
  locator: Readonly<Locator>,
  letters: string,
): Promise<{ readonly ink: number; readonly room: number }> {
  const measured = await locator.evaluate((node: Element, text: string) => {
    const style = getComputedStyle(node);
    const pen = document.createElement("canvas").getContext("2d");
    if (pen === null) {
      return { ink: Number.NaN, room: 0 };
    }
    pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const drawn = pen.measureText(text);
    const line = Number(style.lineHeight.replace("px", ""));
    const font = drawn.fontBoundingBoxAscent + drawn.fontBoundingBoxDescent;
    return {
      ink: drawn.actualBoundingBoxAscent,
      room: drawn.fontBoundingBoxAscent + (line - font) / 2,
    };
  }, letters);
  return measured;
}

/** What the form of the page would send, each value under its name. */
async function sentBy(page: Page): Promise<readonly (readonly string[])[]> {
  const sent = await page.locator("form").evaluate((form: Element) => {
    const entries: [string, string][] = [];
    if (form instanceof HTMLFormElement) {
      for (const [name, value] of new FormData(form)) {
        entries.push([name, typeof value === "string" ? value : value.name]);
      }
    }
    return entries;
  });
  return sent;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme}, ${scheme}`, () => {
    test("its box is on card with an edge in input, and with the ring on that edge while the input has the focus", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "combobox/chosen"));
      const input = inputOf(page);
      const box = boxAround(input);

      await expect(input).toHaveValue("Đà Nẵng");
      await expect(box).toHaveCSS(
        "background-color",
        await colorOf(page, "card"),
      );
      await expect(box).toHaveCSS(
        "border-top-color",
        await colorOf(page, "input"),
      );
      await expect(box).toHaveCSS("outline-style", "none");

      await pressTab(page);

      await expect(input).toBeFocused();
      await expect(box).toHaveCSS("outline-style", "solid");
      await expect(box).toHaveCSS("outline-width", "2px");
      await expect(box).toHaveCSS("outline-offset", "-1px");
      await expect(box).toHaveCSS("outline-color", await colorOf(page, "ring"));
    });

    test("invalid, the edge of its box and its error are in destructive", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "combobox/invalid"));
      const input = inputOf(page, "From");
      const destructive = await colorOf(page, "destructive");

      await expect(input).toHaveAttribute("aria-invalid", "true");
      await expect(input).toHaveAccessibleDescription("Choose an airport.");
      await expect(boxAround(input)).toHaveCSS("border-top-color", destructive);
      await expect(page.getByText("Choose an airport.")).toHaveCSS(
        "color",
        destructive,
      );
    });

    test("typed in, its list is on popover, the first option found is active on accent, and what is typed is marked on highlight", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "combobox/none"));
      await inputOf(page).click();
      await page.keyboard.type("da");
      const option = optionOf(page, "Đà Nẵng");

      await expect(option).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(option).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
      await expect(panelOf(page)).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(option.locator("mark")).toHaveText("Đà");
      await expect(option.locator("mark")).toHaveCSS(
        "background-color",
        await colorOf(page, "highlight"),
      );
      await expect(option.locator("mark")).toHaveCSS(
        "color",
        await colorOf(page, "highlight-foreground"),
      );
    });

    test("a chip is on secondary, in secondary-foreground", async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "combobox/chips"));
      const chip = page.getByRole("listitem").first();

      await expect(chip).toHaveText("Nguyễn Ánh Lan");
      await expect(chip).toHaveCSS(
        "background-color",
        await colorOf(page, "secondary"),
      );
      await expect(chip).toHaveCSS(
        "color",
        await colorOf(page, "secondary-foreground"),
      );
    });

    for (const [address, name, typed] of OPENED) {
      test(`${address}, open with “${typed}” typed, has a list named by its label, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        await open(page, addressOf(theme, scheme, address));
        const input = inputOf(page, name);
        await input.click();
        await page.keyboard.type(typed);
        await standsStill(panelOf(page));

        await expect(input).toHaveAttribute("aria-expanded", "true");
        await expect(page.locator("[role='listbox']")).toHaveAccessibleName(
          name,
        );
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("its size", () => {
  test("compact is 36 px tall with a corner of 10 px, and its buttons 28 px square, 4 px from its edge", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/compact", "Thành phố");
    const box = boxAround(input);
    const edge = await rectOf(box);
    const arrow = await rectOf(box.locator("[data-part='trigger']"));

    await expect(box).toHaveCSS("height", "36px");
    await expect(box).toHaveCSS("border-top-left-radius", "10px");
    expect({
      arrow: [arrow.width, arrow.height],
      fromEnd: edge.right - arrow.right,
      fromTop: arrow.top - edge.top,
    }).toStrictEqual({ arrow: [28, 28], fromEnd: 4, fromTop: 4 });
  });

  for (const [pointer, tall] of [
    ["fine", "36px"],
    ["coarse @coarse", "44px"],
  ] as const) {
    test(`compact is ${tall} tall with one value, with none and with a line of chips, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      // Wide enough for a chip and the input on one line.
      await page.setViewportSize({ height: 640, width: 375 });
      await openCase(page, "combobox/compact", "Thành phố");

      await expect(boxAround(inputOf(page, "Thành phố"))).toHaveCSS(
        "height",
        tall,
      );
      await expect(boxAround(inputOf(page, "Người nhận"))).toHaveCSS(
        "height",
        tall,
      );
      await expect(boxAround(inputOf(page, "Người duyệt"))).toHaveCSS(
        "height",
        tall,
      );
    });
  }

  test("the box is 40 px tall with a corner of 12 px, its text 14 px on a 24 px line, and its buttons 28 by 32 px, 4 px from its edge", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chosen");
    const box = boxAround(input);
    const edge = await rectOf(box);
    const arrow = await rectOf(box.locator("[data-part='trigger']"));
    const clear = await rectOf(box.locator("[data-part='clear-trigger']"));

    await expect(box).toHaveCSS("height", "40px");
    await expect(box).toHaveCSS("border-top-left-radius", "12px");
    await expect(input).toHaveCSS("font-size", "14px");
    await expect(input).toHaveCSS("line-height", "24px");
    await expect(input).toHaveCSS("font-weight", "400");
    await expect(input).toHaveCSS("font-family", TYPEFACE);
    expect({
      arrow: [arrow.width, arrow.height],
      clear: [clear.width, clear.height],
      fromEnd: edge.right - arrow.right,
      fromTop: arrow.top - edge.top,
      width: edge.width,
    }).toStrictEqual({
      arrow: [28, 32],
      clear: [28, 32],
      fromEnd: 4,
      fromTop: 4,
      width: 320,
    });
  });

  test("of several values, the box is as tall with none and with one line of chips, and a chip is 28 px tall with a button of 26 px", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chips-none", "Người nhận");
    const box = boxAround(input);

    await expect(box).toHaveCSS("height", "40px");

    await input.click();
    await page.keyboard.type("minh");
    await expect(optionOf(page, "Trần Đức Minh")).toBeVisible();
    await page.keyboard.press("Enter");
    const chip = page.getByRole("listitem");

    await expect(chip).toHaveText("Trần Đức Minh");
    await expect(chip).toHaveCSS("height", "28px");
    await expect(chip.getByRole("button")).toHaveCSS("width", "26px");
    await expect(chip.getByRole("button")).toHaveCSS("height", "26px");
    await expect(box).toHaveCSS("height", "40px");
  });

  test("beside chips that leave it little room the input stays on their line, until something is typed in it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "combobox/several"));
    const input = inputOf(page, "Invite people");
    const box = boxAround(input);

    await expect(page.getByRole("listitem")).toHaveCount(2);
    await expect(box).toHaveCSS("height", "40px");

    await input.click();
    await page.keyboard.type("a");

    await expect(box).toHaveCSS("height", "72px");
  });

  test("an icon is before the label in the box, 8 px from it, in a chip, 6 px from it, and in an option, 8 px from it, and makes none of them taller", async ({
    page,
  }: Fixtures) => {
    const one = await openCase(page, "combobox/with-icons", "Người phụ trách");
    const several = inputOf(page, "Người nhận");
    const chip = page.getByRole("listitem").first();
    const icon = "[data-scope='avatar'][data-part='root']";
    const inBox = await rectOf(boxAround(one).locator(icon));
    const text = await rectOf(one);
    const inChip = await rectOf(chip.locator(icon));
    const label = await rectOf(chip.locator("[data-part='chip-text']"));

    await expect(boxAround(one)).toHaveCSS("height", "40px");
    await expect(chip).toHaveCSS("height", "28px");
    expect([text.left - inBox.right, label.left - inChip.right]).toStrictEqual([
      8, 6,
    ]);

    await several.click();
    await standsStill(panelOf(page));
    const option = optionOf(page, "Lê Thị Ngọc");
    const inOption = await rectOf(option.locator(icon));
    const words = await rectOf(option.locator("[data-part='item-content']"));

    expect(words.left - inOption.right).toBe(8);
  });

  test("the list is as wide as the box and 4 px under it, and stays there when a line of chips makes the box taller", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/chips-none", "Người nhận");
    const box = boxAround(input);
    const before = await rectOf(box);
    const under = await rectOf(panelOf(page));

    expect({
      fromBox: under.top - before.bottom,
      fromStart: under.left - before.left,
      width: under.width,
    }).toStrictEqual({ fromBox: 4, fromStart: 0, width: before.width });

    await optionOf(page, "Trần Đức Minh").click();
    await optionOf(page, "Nguyễn Ánh Lan").click();

    await expect(page.getByRole("listitem")).toHaveCount(2);
    await expect
      .poll(async () => {
        const after = await rectOf(panelOf(page));
        const grown = await rectOf(box);
        return [grown.height > before.height, after.top - grown.bottom];
      })
      .toStrictEqual([true, 4]);
  });

  test("a list with no room under its box opens above it, 4 px from it", async ({
    page,
  }: Fixtures) => {
    const input = await openList(
      page,
      "combobox/at-the-bottom",
      "Thành phố ở cuối trang",
    );
    const box = await rectOf(boxAround(input));
    const panel = await rectOf(panelOf(page));

    expect(box.top - panel.bottom).toBe(4);
  });

  test("on a phone the box is 44 px tall with text of 16 px, its buttons and each option are 44 px at least, and the button of a chip takes a press 44 px tall and wide @coarse", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chosen");
    const box = boxAround(input);
    const buttons = await box
      .getByRole("button")
      .evaluateAll((nodes: readonly Element[]) =>
        nodes.map((node: Element) => {
          const { height, width } = node.getBoundingClientRect();
          return [width, height];
        }),
      );

    await expect(box).toHaveCSS("height", "44px");
    await expect(input).toHaveCSS("font-size", "16px");
    expect(buttons).toStrictEqual([
      [44, 44],
      [44, 44],
    ]);

    await input.click();
    await standsStill(panelOf(page));
    const heights = await page
      .getByRole("option")
      .evaluateAll((options: readonly Element[]) =>
        options.map((option: Element) => option.getBoundingClientRect().height),
      );

    expect(Math.min(...heights)).toBeGreaterThanOrEqual(44);

    await openCase(page, "combobox/chips", "Người nhận");
    const remove = page.getByRole("button", { name: "Bỏ Nguyễn Ánh Lan" });
    const target = await remove.evaluate((node: Element) => {
      const { height, left, top, width } = node.getBoundingClientRect();
      const across = left + width / 2;
      const middle = top + height / 2;
      const hit = (down: number): boolean =>
        node.contains(document.elementFromPoint(across, down));
      return { ends: [hit(middle - 21), hit(middle + 21)], width };
    });

    expect(target).toStrictEqual({ ends: [true, true], width: 44 });
  });

  for (const pointer of ["fine", "coarse @coarse"] as const) {
    test(`the line of its text and that of a chip hold the upper mark of Ễ, and nothing is wider than its place, on a ${pointer} pointer`, async ({
      page,
    }: Fixtures) => {
      const input = await openCase(
        page,
        "combobox/stacked-accents",
        "Giọng đọc (Ấ, Ễ)",
      );
      const chip = page.locator("[data-part='chip-text']").first();
      const text = await inkIn(input, "ẤỄỖỰ");
      const label = await inkIn(chip, "ẤỄỖỰ");

      await expect(chip).toHaveText("Ễn Hoàng Yến");
      expect(text.ink).toBeLessThanOrEqual(text.room);
      expect(label.ink).toBeLessThanOrEqual(label.room);
      expect(await overflowOf(page.locator("html"))).toBe(0);
    });
  }
});

test.describe("what a person types", () => {
  test("takes the place of the label of the option that holds, whose text is selected by a press, and a press in the open one places the caret", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/chosen");

    await expect
      .poll(async () => {
        const selected = await selectedIn(input);
        return selected.text;
      })
      .toBe("Đà Nẵng");

    const text = await rectOf(input);
    await page.mouse.click(text.left + 1, text.top + 20);

    await expect
      .poll(async () => {
        const selected = await selectedIn(input);
        return selected;
      })
      .toStrictEqual({ at: 0, text: "" });
  });

  test("keeps each letter, however fast, and its caret where a person puts it", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/none");
    await page.keyboard.type("thanh pho ho chi minh");

    await expect(input).toHaveValue("thanh pho ho chi minh");

    await input.fill("hanoi");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("Space");
    await page.keyboard.type("n");

    await expect(input).toHaveValue("han noi");
    expect(await selectedIn(input)).toStrictEqual({ at: 5, text: "" });
  });

  test("finds an option without its marks and by its keywords, and Enter selects it", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/none");
    await page.keyboard.type("sai gon");

    await expect(page.getByRole("option")).toHaveText(["TP. Hồ Chí Minh"]);
    await expect
      .poll(async () => {
        const words = await activeOf(input);
        return words;
      })
      .toBe("TP. Hồ Chí Minh");

    await page.keyboard.press("Enter");

    await expect(input).toHaveValue("TP. Hồ Chí Minh");
    await expect(input).toBeFocused();
    await expect(page.getByRole("listbox")).toHaveCount(0);

    // The label is selected again, so that what is typed next replaces it.
    await expect
      .poll(async () => {
        const selected = await selectedIn(input);
        return selected.text;
      })
      .toBe("TP. Hồ Chí Minh");
  });

  test("on a device whose frames come late, the label of a new choice is still selected whole, and what is typed next replaces it", async ({
    page,
  }: Fixtures) => {
    await page.addInitScript((late: number) => {
      globalThis.requestAnimationFrame = (run: FrameRequestCallback): number =>
        Number(
          setTimeout(() => {
            run(performance.now());
          }, late),
        );
      globalThis.cancelAnimationFrame = (frame: number): void => {
        clearTimeout(frame);
      };
    }, LATE_FRAME_MS);
    const input = await openList(page, "combobox/none");
    await page.keyboard.type("sai gon");
    await expect(page.getByRole("option")).toHaveText(["TP. Hồ Chí Minh"]);
    await expect(input).toHaveAttribute("aria-activedescendant", /./u);
    await page.keyboard.press("Enter");
    await expect(input).toHaveValue("TP. Hồ Chí Minh");

    // Ark UI moves the caret in a frame of its own, and is done by then.
    await page.evaluate((frames: number) => {
      let left = frames;
      function next(): void {
        left -= 1;
        if (left < 0) {
          document.body.dataset["frames"] = "over";
        } else {
          requestAnimationFrame(next);
        }
      }
      next();
    }, 6);
    await expect(page.locator("body")).toHaveAttribute("data-frames", "over");
    await page.keyboard.type("h");

    await expect(input).toHaveValue("h");
  });
});

test.describe("its keys", () => {
  test("the arrows go through the options, over one that cannot be chosen, and round at the end", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/none");
    const after = async (key: string): Promise<string> => {
      await page.keyboard.press(key);
      const words = await activeOf(input);
      return words;
    };
    await input.focus();
    await page.keyboard.press("ArrowDown");
    await expect(optionOf(page, "Hà Nội")).toHaveAttribute(
      "data-highlighted",
      "",
    );

    expect([
      await after("ArrowDown"),
      await after("ArrowDown"),
      await after("End"),
      await after("ArrowDown"),
      await after("ArrowUp"),
      await after("Home"),
    ]).toStrictEqual([
      "Đà Nẵng",
      "Đồng Hới",
      "TP. Hồ Chí Minh",
      "Hà Nội",
      "TP. Hồ Chí Minh",
      "Hà Nội",
    ]);
  });

  test("Tab right after it opened closes it, and goes on past its buttons", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/form-reset");
    await input.focus();
    await page.keyboard.press("ArrowDown");
    await pressTab(page);

    await expect(page.getByRole("button", { name: "Đặt lại" })).toBeFocused();
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(input).toHaveValue("Đà Nẵng");
  });

  test("in a dialog, Escape closes the list alone, and the dialog on the next press", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "combobox/in-a-dialog"));
    await page.getByRole("button", { name: "Mở hộp thoại" }).click();
    const dialog = page.getByRole("dialog");
    await standsStill(dialog);
    const input = dialog.getByRole("combobox", { name: "Thành phố" });
    await input.click();
    await page.keyboard.type("da");
    await expect(optionOf(page, "Đà Nẵng")).toBeInViewport({ ratio: 1 });

    await page.keyboard.press("Escape");

    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(input).toBeFocused();
    await expect(input).toHaveValue("Hà Nội");

    await page.keyboard.press("Escape");

    await expect(dialog).toHaveCount(0);
  });

  test("of several values, ⌫ at the start goes to the last chip, removes it at the next press, and the focus goes on to the one before", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chips", "Người nhận");
    await input.focus();
    await page.keyboard.press("Backspace");
    const last = page.getByRole("button", { name: "Bỏ Trần Đức Minh" });

    await expect(last).toBeFocused();
    await expect(last).toHaveCSS("outline-style", "solid");

    await page.keyboard.press("Backspace");

    await expect(last).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Bỏ Nguyễn Ánh Lan" }),
    ).toBeFocused();
  });
});

test.describe("a press", () => {
  test("beside the input, in its box, gives it the focus, and its arrow opens the list and closes it", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chips", "Người nhận");
    const box = await rectOf(boxAround(input));
    await page.mouse.click(box.right - 40, box.bottom - 4);

    await expect(input).toBeFocused();

    const arrow = boxAround(input).locator("[data-part='trigger']");
    await arrow.click();

    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(input).toBeFocused();

    await arrow.click();

    await expect(page.getByRole("listbox")).toHaveCount(0);
  });

  test("on the clear button of a combobox leaves nothing selected, and the focus in its input", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chosen");
    const clear = page.getByRole("button", { name: "Xoá lựa chọn" });
    await clear.click();

    await expect(input).toHaveValue("");
    await expect(input).toBeFocused();
    await expect(clear).toHaveCount(0);
  });
});

test.describe("in a form", () => {
  test("it sends its values and not its text, and is asked for while it has none", async ({
    page,
  }: Fixtures) => {
    const spoken = await openCase(
      page,
      "combobox/in-a-form",
      "Spoken language (required)",
    );
    await page.getByRole("button", { name: "Save" }).click();

    await expect(spoken).toBeFocused();
    await expect(page.getByText("Nothing sent yet.")).toBeVisible();

    await page.keyboard.type("tieng");
    await expect(optionOf(page, "Tiếng Việt")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(spoken).toHaveValue("Tiếng Việt");
    await inputOf(page, "Subtitles").click();
    await optionOf(page, "English").click();
    await optionOf(page, "Français").click();
    await page.keyboard.type("zz");

    expect(await sentBy(page)).toStrictEqual([
      ["spoken", "vi"],
      ["subtitles", "en"],
      ["subtitles", "fr"],
    ]);

    await page.keyboard.press("Escape");
    await page.getByRole("button", { name: "Save" }).click();

    await expect(page.locator("output")).toContainText('["spoken","vi"]');

    await page.getByRole("button", { name: "Reset" }).click();

    await expect(spoken).toHaveValue("");
    await expect(page.getByRole("listitem")).toHaveCount(0);
    expect(await sentBy(page)).toStrictEqual([]);
  });

  test("a reset that its app does not answer leaves what it shows and what it sends in step", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/form-reset");
    await optionOf(page, "Đồng Hới").click();
    await expect(input).toHaveValue("Đồng Hới");

    await page.getByRole("button", { name: "Đặt lại" }).click();

    await expect(input).toHaveValue("Đồng Hới");
    expect(await sentBy(page)).toStrictEqual([["thanh-pho", "dong-hoi"]]);
  });
});

test.describe("a search on a server", () => {
  test("shows that it searches, then what it found, and keeps the selection when the next search leaves it out", async ({
    page,
  }: Fixtures) => {
    const input = await openList(page, "combobox/from-a-server", "Book");

    await expect(panelOf(page)).toHaveText("Type a part of a title");

    await page.keyboard.type("em");

    await expect(panelOf(page)).toHaveText("Searching…");

    await optionOf(page, "Emma").click();

    await expect(input).toHaveValue("Emma");

    await page.keyboard.type("kieu");
    await expect(input).toHaveValue("kieu");
    await page.keyboard.press("Escape");

    await expect(input).toHaveValue("Emma");
  });
});

test.describe("what else it must meet", () => {
  test("in forced colors, its box, its panel and its active option are drawn by lines", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    const input = await openList(page, "combobox/chosen");
    const active = optionOf(page, "Đà Nẵng");

    await expect(boxAround(input)).toHaveCSS("border-top-style", "solid");
    await expect(panelOf(page)).toHaveCSS("border-top-style", "solid");
    await expect(active).toHaveCSS("outline-style", "solid");
    await expect(active.locator("svg")).toBeVisible();
  });

  test("its panel is drawn at the end of the page, and leaves it once closed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "combobox/chosen");
    await inputOf(page).click();
    await standsStill(panelOf(page));

    await expect(drawnInBody(page)).toHaveCount(2);

    await page.keyboard.press("Escape");

    await expect(panelOf(page)).toHaveCount(0);
    await expect(drawnInBody(page)).toHaveCount(1);
  });

  test("busy, it keeps the focus, opens nothing and removes nothing", async ({
    page,
  }: Fixtures) => {
    const input = await openCase(page, "combobox/chips-busy", "Người nhận");
    await input.focus();
    await page.keyboard.type("an");
    await page.keyboard.press("ArrowDown");

    await expect(input).toBeFocused();
    await expect(input).toHaveValue("");
    await expect(input).toHaveAttribute("aria-disabled", "true");
    await expect(page.getByRole("listbox")).toHaveCount(0);
    await expect(page.getByRole("listitem")).toHaveCount(2);
  });
});
