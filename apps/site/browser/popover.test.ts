/**
 * The contract of Popover, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it. A popover opens
 * from its button, so a test presses the button of a case, or a key on
 * it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, TYPEFACE, pressShiftTab, pressTab } from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  open,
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

/** How far the box is from its button, in px. */
const AWAY = 10;

/** How near the edge of the screen the box may come, in px. */
const FROM_EDGE = 8;

/** Each case that opens: its address, and the name of the button that opens it. */
const CASES = [
  ["popover/controls", "Reading"],
  ["popover/note", "How characters count"],
  ["popover/with-field", "Share"],
  ["popover/at-the-end", "Reading"],
  ["popover/above", "Reading"],
  ["popover/stacked-accents", "Chia sẻ"],
  ["popover/tall", "Điều khoản"],
  ["popover/must-answer", "Delete the voice"],
  ["popover/edge-to-edge", "3 visits"],
  ["popover/fit-long", "Thời hạn"],
] as const;

/** The button named `opens`, which opens the popover of a case. */
function buttonOf(page: Page, opens: string): Locator {
  return page.getByRole("button", { exact: true, name: opens });
}

/** Opens the outer popover of the case, then the one inside it, and gives both. */
async function openBoth(
  page: Page,
): Promise<{ readonly inner: Locator; readonly outer: Locator }> {
  await buttonOf(page, "Thời hạn").click();
  const outer = page.getByRole("dialog", { name: "Thời hạn" });
  await standsStill(outer);
  await buttonOf(page, "Giải thích").click();
  const inner = page.getByRole("dialog", { name: "Giải thích" });
  await standsStill(inner);
  return { inner, outer };
}

/**
 * Opens the page at `address`, which draws one case, presses its button
 * named `opens`, and gives the popover once it has appeared.
 */
async function openPopover(
  page: Page,
  address: string,
  opens: string,
): Promise<Locator> {
  await open(page, address);
  await buttonOf(page, opens).click();
  const popover = page.getByRole("dialog");
  await standsStill(popover);
  return popover;
}

/** The same in jade and light, for what no theme changes. */
async function openCase(
  page: Page,
  address: string,
  opens: string,
): Promise<Locator> {
  const popover = await openPopover(
    page,
    addressOf("jade", "light", address),
    opens,
  );
  return popover;
}

/** The part named `name` of `popover`, as the page carries it. */
function partOf(popover: Readonly<Locator>, name: string): Locator {
  return popover.locator(`[data-part='${name}']`);
}

/** Whether what `locator` finds has the focus now, with no wait for it. */
async function hasFocus(locator: Readonly<Locator>): Promise<boolean> {
  const has = await locator.evaluate(
    (node: Element) => node === document.activeElement,
  );
  return has;
}

/**
 * Puts a button before what the page of a case draws, named "Trước",
 * and one after it, named "Sau", as a page of an app has controls
 * around a popover's button, once React has taken the page over. It
 * gives the one after.
 */
async function putButtonsAround(page: Page): Promise<Locator> {
  // React refuses a page that changed before it took it over.
  await page.waitForFunction(() =>
    Object.keys(document.querySelector("main button") ?? {}).some(
      (key: string) => key.startsWith("__reactProps"),
    ),
  );
  await page.evaluate(() => {
    const main = document.querySelector("main");
    for (const [name, where] of [
      ["Trước", "afterbegin"],
      ["Sau", "beforeend"],
    ] as const) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = name;
      main?.insertAdjacentElement(where, button);
    }
  });
  return page.getByRole("button", { name: "Sau" });
}

/** The box of what `locator` finds, each side in px from the screen's corner. */
async function boxOf(locator: Readonly<Locator>): Promise<{
  readonly bottom: number;
  readonly height: number;
  readonly left: number;
  readonly middle: number;
  readonly right: number;
  readonly top: number;
  readonly width: number;
}> {
  const box = await locator.evaluate((node: Element) => {
    const { bottom, height, left, right, top, width } =
      node.getBoundingClientRect();
    return {
      bottom,
      height,
      left,
      middle: left + width / 2,
      right,
      top,
      width,
    };
  });
  return box;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its box is on popover with an edge in border, its text in popover-foreground, and its description in muted-foreground", async ({
      page,
    }: Fixtures) => {
      const popover = await openPopover(
        page,
        addressOf(theme, scheme, "popover/with-field"),
        "Share",
      );

      await expect(popover).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(popover).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(popover).toHaveCSS(
        "color",
        await colorOf(page, "popover-foreground"),
      );
      await expect(partOf(popover, "description")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await expect(popover).toHaveCSS("font-family", TYPEFACE);
    });

    test("its arrow is in the fill of the box, with the box's edge", async ({
      page,
    }: Fixtures) => {
      const popover = await openPopover(
        page,
        addressOf(theme, scheme, "popover/with-field"),
        "Share",
      );
      const tip = partOf(popover, "arrow-tip");

      await expect(tip).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(tip).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(tip).toHaveCSS("border-top-width", "1px");
    });

    for (const [address, opens] of CASES) {
      test(`${address}, open, is a dialog with a name, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const popover = await openPopover(
          page,
          addressOf(theme, scheme, address),
          opens,
        );

        await expect(popover).toHaveAccessibleName(/./u);
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("its name", () => {
  test("is its title, a heading, with its description as what describes it", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/with-field", "Share");

    await expect(popover).toHaveAccessibleName("Share the voice");
    await expect(popover).toHaveAccessibleDescription(
      "They can listen, and cannot change it.",
    );
    await expect(
      popover.getByRole("heading", { level: 2, name: "Share the voice" }),
    ).toBeVisible();
  });

  test("with no title, is the words of its button, or the label of an icon button", async ({
    page,
  }: Fixtures) => {
    const note = await openCase(page, "popover/note", "How characters count");

    await expect(note).toHaveAccessibleName("How characters count");
    await expect(partOf(note, "heading")).toHaveCount(0);

    const atTheEnd = await openCase(page, "popover/at-the-end", "Reading");

    await expect(atTheEnd).toHaveAccessibleName("Reading");
  });

  test("its button says that it opens a dialog, and whether it is open", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/controls"));
    const button = buttonOf(page, "Reading");

    await expect(button).toHaveAttribute("aria-haspopup", "dialog");
    await expect(button).toHaveAttribute("aria-expanded", "false");

    await button.click();

    await expect(button).toHaveAttribute("aria-expanded", "true");
  });
});

test.describe("its size", () => {
  test("the box is 288 px wide, 10 px under its button with its start edge on the button's, with a corner of 14 px, a 1 px edge and a shadow", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/controls", "Reading");
    const button = await boxOf(buttonOf(page, "Reading"));
    const box = await boxOf(popover);

    await expect(popover).toHaveCSS("border-top-left-radius", "14px");
    await expect(popover).toHaveCSS("border-top-width", "1px");
    await expect(popover).not.toHaveCSS("box-shadow", "none");
    expect({
      fromButton: box.top - button.bottom,
      fromStart: box.left - button.left,
      width: box.width,
    }).toStrictEqual({ fromButton: AWAY, fromStart: 0, width: 288 });
  });

  test("its title is 14 px on a 20 px line at weight 600, 16 px from the box's edge, with the description 4 px under it and the body 12 px under that", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/with-field", "Share");
    const title = partOf(popover, "title");
    const box = await boxOf(popover);
    const heading = await boxOf(title);
    const description = await boxOf(partOf(popover, "description"));
    const first = await boxOf(partOf(popover, "body").locator("> *").first());

    await expect(title).toHaveCSS("font-size", "14px");
    await expect(title).toHaveCSS("line-height", "20px");
    await expect(title).toHaveCSS("font-weight", "600");
    await expect(partOf(popover, "description")).toHaveCSS(
      "font-weight",
      "400",
    );
    // The box's edge is 1 px.
    expect({
      bodyUnderHeading: first.top - description.bottom,
      descriptionUnderTitle: description.top - heading.bottom,
      fromStart: heading.left - box.left,
      fromTop: heading.top - box.top,
    }).toStrictEqual({
      bodyUnderHeading: 12,
      descriptionUnderTitle: 4,
      fromStart: 17,
      fromTop: 17,
    });
  });

  test("its body has 16 px of room, and each thing it holds is 12 px under the one before", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(
      page,
      "popover/note",
      "How characters count",
    );
    const body = partOf(popover, "body");
    const [first, second] = await body
      .locator("> *")
      .evaluateAll((held: readonly Element[]) =>
        held.map((one: Element) => one.getBoundingClientRect()),
      );

    await expect(body).toHaveCSS("padding", "16px");
    expect((second?.top ?? 0) - (first?.bottom ?? 0)).toBe(12);
  });

  test("its arrow is a square of 8 px at the middle of its button, half past the box's edge, with its point 5 px from the button", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/controls", "Reading");
    const button = await boxOf(buttonOf(page, "Reading"));
    const box = await boxOf(popover);
    const arrow = await boxOf(partOf(popover, "arrow"));
    const tip = await boxOf(partOf(popover, "arrow-tip"));

    expect({ height: arrow.height, width: arrow.width }).toStrictEqual({
      height: 8,
      width: 8,
    });
    expect(Math.abs(arrow.middle - button.middle)).toBeLessThan(1);
    // Its middle is on the inner side of the box's edge, which is 1 px.
    expect(arrow.top + arrow.height / 2 - box.top).toBe(1);
    // The square, turned, reaches half of its diagonal past its middle.
    expect(tip.top - button.bottom).toBeCloseTo(AWAY + 1 - Math.SQRT2 * 4, 0);
  });

  test("with align end, the box's end edge is on its button's, and the arrow, at the middle of the button, clears the box's corner", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/at-the-end", "Reading");
    const button = await boxOf(buttonOf(page, "Reading"));
    const box = await boxOf(popover);
    const arrow = await boxOf(partOf(popover, "arrow"));

    expect({
      fromButton: box.top - button.bottom,
      fromEnd: box.right - button.right,
    }).toStrictEqual({ fromButton: AWAY, fromEnd: 0 });
    expect(Math.abs(arrow.middle - button.middle)).toBeLessThan(1);
    expect(box.right - arrow.right).toBeGreaterThanOrEqual(12);
  });

  test("with side top, the box is 10 px above its button, and its arrow points down at the middle of the button", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/above", "Reading");
    const button = await boxOf(buttonOf(page, "Reading"));
    const box = await boxOf(popover);
    const arrow = await boxOf(partOf(popover, "arrow"));

    expect(button.top - box.bottom).toBe(AWAY);
    expect(Math.abs(arrow.middle - button.middle)).toBeLessThan(1);
    expect(arrow.top).toBeGreaterThan(box.bottom - 8);
  });

  test("with no room on the side it is asked for, it opens on the other", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 200, width: 600 });
    const popover = await openCase(page, "popover/controls", "Reading");
    await page.evaluate(() => {
      document
        .querySelector("main")
        ?.setAttribute("style", "padding-top:140px");
    });
    const button = buttonOf(page, "Reading");

    await expect
      .poll(async () => {
        const [box, opener] = [await boxOf(popover), await boxOf(button)];
        return opener.top - box.bottom;
      })
      .toBe(AWAY);
  });

  test("a box taller than the screen leaves it ends 8 px from the screen's edge: its title stays, and its body scrolls and takes the focus by Tab, with the ring inside its edge", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/tall", "Điều khoản");
    const body = partOf(popover, "body");

    const room = await popover.evaluate((node: Element) => ({
      fromBottom: innerHeight - node.getBoundingClientRect().bottom,
      scrolls: node.scrollHeight > node.clientHeight,
    }));
    const scrolls = await body.evaluate(
      (node: Element) => node.scrollHeight > node.clientHeight,
    );

    expect(room).toStrictEqual({ fromBottom: FROM_EDGE, scrolls: false });
    expect(scrolls).toBe(true);
    await expect(popover).toBeFocused();

    await pressTab(page);

    await expect(body).toBeFocused();
    await expect(body).toHaveCSS("outline-style", "solid");
    await expect(body).toHaveCSS("outline-offset", "-2px");

    await page.keyboard.press("End");

    await expect(popover.getByText("Điều 40:")).toBeInViewport();
    await expect(partOf(popover, "title")).toBeInViewport({ ratio: 1 });
  });

  test("on a phone the box is 8 px inside each side of the screen at least, a long title wraps, and no page scrolls sideways @coarse", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/stacked-accents", "Chia sẻ");
    const box = await boxOf(popover);
    const title = await boxOf(partOf(popover, "title"));
    const widths = await page.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.clientWidth,
    ]);

    expect(box.left).toBeGreaterThanOrEqual(FROM_EDGE);
    expect(320 - box.right).toBeGreaterThanOrEqual(FROM_EDGE);
    expect(title.height).toBeGreaterThan(20);
    expect(widths).toStrictEqual([320, 320]);
  });
});

test.describe("opening", () => {
  test("the box appears over 140 ms from where its arrow is, on the layer of what floats", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/controls", "Reading");

    await expect(popover).toHaveCSS("animation-name", "gom-dialog-in");
    await expect(popover).toHaveCSS("animation-duration", "0.14s");
    await expect(popover).toHaveCSS("transform-origin", /px -\d+px$/u);
    await expect(popover.locator("xpath=..")).toHaveCSS("z-index", "50");
  });

  test("with reduced motion it appears at once, and still leaves the page when closed", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const popover = await openCase(page, "popover/controls", "Reading");

    await expect(popover).toHaveCSS("animation-duration", NO_TIME);

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("the focus goes to the first control it holds, and the page behind stays in use", async ({
    page,
  }: Fixtures) => {
    const note = await openCase(page, "popover/note", "How characters count");

    await expect(
      note.getByRole("link", { name: "See the plans" }),
    ).toBeFocused();
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).not.toHaveCSS("pointer-events", "none");

    const shared = await openCase(page, "popover/with-field", "Share");

    await expect(
      shared.getByRole("textbox", { name: "Their email" }),
    ).toBeFocused();
  });

  for (const key of ["Enter", "Space"] as const) {
    test(`by ${key} on its button, the focus goes into it`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "popover/controls"));
      await buttonOf(page, "Reading").focus();

      await page.keyboard.press(key);

      await expect(
        page.getByRole("switch", { name: "Scroll with the voice" }),
      ).toBeFocused();
    });
  }

  test("a button that is busy opens nothing, by a press or by a key", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/busy"));
    const button = buttonOf(page, "Đang chia sẻ…");

    await button.click({ force: true });
    await button.focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Space");

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(button).toBeFocused();
  });
});

test.describe("the keyboard", () => {
  test("Tab moves through its controls, then to what follows its button in the page, and the popover closes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/controls"));
    const after = await putButtonsAround(page);
    await buttonOf(page, "Reading").click();
    await standsStill(page.getByRole("dialog"));

    await pressTab(page);

    await expect(
      page.getByRole("switch", { name: "Highlight the sentence" }),
    ).toBeFocused();

    await pressTab(page);

    await expect(after).toBeFocused();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Shift and Tab from its first control goes to its button, and the popover stays open; from the button, away, and it closes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/controls"));
    await putButtonsAround(page);
    await buttonOf(page, "Reading").click();
    const popover = page.getByRole("dialog");
    await standsStill(popover);

    await pressShiftTab(page);

    await expect(buttonOf(page, "Reading")).toBeFocused();
    await expect(popover).toBeVisible();

    await pressShiftTab(page);

    await expect(page.getByRole("button", { name: "Trước" })).toBeFocused();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("Space turns a switch in it, which stays open", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/controls", "Reading");
    const follows = popover.getByRole("switch", {
      name: "Scroll with the voice",
    });

    await page.keyboard.press("Space");

    await expect(follows).not.toBeChecked();
    await expect(popover).toBeVisible();
  });
});

test.describe("closing", () => {
  for (const way of ["Escape", "a press on its button"] as const) {
    test(`by ${way}, it leaves the page, and the focus goes back to its button`, async ({
      page,
    }: Fixtures) => {
      await openCase(page, "popover/controls", "Reading");
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a press on its button": async (): Promise<void> => {
          await buttonOf(page, "Reading").click();
        },
      };

      await ways[way]();

      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(buttonOf(page, "Reading")).toBeFocused();
      await expect(buttonOf(page, "Reading")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
      await expect(drawnInBody(page)).toHaveCount(1);
    });
  }

  test("by a press beside it, it leaves the page", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "popover/controls", "Reading");

    await page.mouse.click(600, 400);

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(drawnInBody(page)).toHaveCount(1);
  });

  test("by a press on another control, it leaves the page, and the focus stays where that press puts it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/controls"));
    const after = await putButtonsAround(page);
    // Where a press puts the focus is the engine's own: on the button,
    // but for Safari on a Mac, which gives a button that is pressed none.
    await after.click();
    const put = await hasFocus(after);
    await buttonOf(page, "Reading").click();
    await standsStill(page.getByRole("dialog"));

    await after.click();

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(buttonOf(page, "Reading")).not.toBeFocused();
    expect(await hasFocus(after)).toBe(put);
  });

  test("by the app, once its work is done, it leaves the page, and the focus goes back to its button", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/with-field", "Share");

    await popover.getByRole("button", { name: "Send the invitation" }).click();

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(buttonOf(page, "Share")).toBeFocused();
  });

  test("a press in it, on its words or on a control, leaves it open", async ({
    page,
  }: Fixtures) => {
    const popover = await openCase(page, "popover/controls", "Reading");

    await partOf(popover, "title").click();
    await popover.getByText("Highlight the sentence").click();

    await expect(popover).toBeVisible();
    await expect(
      popover.getByRole("switch", { name: "Highlight the sentence" }),
    ).toBeChecked();
  });
});

test.describe("from an icon button", () => {
  test("the button's tooltip, which shows its name, hides when the popover opens", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/at-the-end"));
    await pressTab(page);
    await standsStill(page.getByRole("tooltip", { includeHidden: true }));

    await page.keyboard.press("Enter");
    await standsStill(page.getByRole("dialog"));

    await expect(
      page.getByRole("tooltip", { includeHidden: true }),
    ).toHaveCount(0);
  });
});

test.describe("inside another popover", () => {
  test("it takes the focus, and Escape closes it alone, then the outer one, each giving the focus back to its button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested"));
    const { inner, outer } = await openBoth(page);

    await expect(buttonOf(page, "Đã hiểu")).toBeFocused();
    expect(await violationsOf(page)).toStrictEqual([]);

    await page.keyboard.press("Escape");

    await expect(inner).toHaveCount(0);
    await expect(outer).toBeVisible();
    await expect(buttonOf(page, "Giải thích")).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(outer).toHaveCount(0);
    await expect(buttonOf(page, "Thời hạn")).toBeFocused();
  });

  test("a press in the outer one closes the inner alone, and a press beside both closes both", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested"));
    const { inner, outer } = await openBoth(page);

    await outer.getByRole("heading").click();

    await expect(inner).toHaveCount(0);
    await expect(outer).toBeVisible();

    await buttonOf(page, "Giải thích").click();
    await standsStill(inner);
    await page.mouse.click(2, 2);

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(buttonOf(page, "Thời hạn")).toBeFocused();
  });

  test("a press on another control closes both, and the focus stays where that press puts it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested"));
    const after = await putButtonsAround(page);
    // What a press gives the focus is the engine's own, as above.
    await after.click();
    const put = await hasFocus(after);
    await openBoth(page);

    await after.click();

    await expect(page.getByRole("dialog")).toHaveCount(0);
    await expect(buttonOf(page, "Thời hạn")).not.toBeFocused();
    expect(await hasFocus(after)).toBe(put);
  });

  test("Tab from its last control goes to what follows its button in the outer one, and it closes alone", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested"));
    const { inner, outer } = await openBoth(page);

    await pressTab(page);

    await expect(buttonOf(page, "Xóa ngay")).toBeFocused();
    await expect(inner).toHaveCount(0);
    await expect(outer).toBeVisible();
  });

  test("Shift and Tab from its first control goes to its button, it stays open, and Tab goes into it again", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested"));
    const { inner, outer } = await openBoth(page);

    await pressShiftTab(page);

    await expect(buttonOf(page, "Giải thích")).toBeFocused();
    await expect(inner).toBeVisible();

    await pressTab(page);

    await expect(buttonOf(page, "Đã hiểu")).toBeFocused();

    await pressShiftTab(page);
    await pressShiftTab(page);

    await expect(buttonOf(page, "Giữ khi còn dùng")).toBeFocused();
    await expect(inner).toHaveCount(0);
    await expect(outer).toBeVisible();
  });

  test("with words alone, opened from the last control of the outer one, Shift and Tab goes to its button", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested-last"));
    const { inner, outer } = await openBoth(page);

    await expect(inner).toBeFocused();

    await pressShiftTab(page);

    await expect(buttonOf(page, "Giải thích")).toBeFocused();
    await expect(outer).toBeVisible();
  });

  test("and Tab goes to what follows the button of the outer one in the page, and both close", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "popover/nested-last"));
    const after = await putButtonsAround(page);
    await openBoth(page);

    await pressTab(page);

    await expect(after).toBeFocused();
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
});

test.describe("in forced colors", () => {
  test("the box and its arrow are drawn by their edges", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    const popover = await openCase(page, "popover/controls", "Reading");
    const tip = partOf(popover, "arrow-tip");

    await expect(popover).toHaveCSS("border-top-width", "1px");
    await expect(popover).toHaveCSS("border-top-style", "solid");
    await expect(popover).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(tip).toHaveCSS("border-top-width", "1px");
    await expect(tip).not.toHaveCSS("border-top-color", TRANSPARENT);
  });
});

test.describe("at each size", () => {
  for (const [opens, width] of [
    ["Small", 224],
    ["Medium", 288],
    ["Large", 384],
  ] as const) {
    test(`${opens}, the box is ${width} px wide`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "popover/sizes"));
      await buttonOf(page, opens).click();
      const popover = page.getByRole("dialog", { name: "Reading speed" });
      await standsStill(popover);

      const box = await popover.boundingBox();

      expect(box?.width).toBe(width);
    });
  }

  test("the widest is never wider than the screen less 8 px at each side", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    await open(page, addressOf("jade", "light", "popover/sizes"));
    await buttonOf(page, "Large").click();
    const popover = page.getByRole("dialog", { name: "Reading speed" });
    await standsStill(popover);

    const box = await popover.boundingBox();

    expect([box?.x, box?.width]).toStrictEqual([
      FROM_EDGE,
      320 - 2 * FROM_EDGE,
    ]);
  });
});

test.describe("as wide as its content", () => {
  test("with no arrow and no padding, is as wide as its list and its edges, 6 px from its button, with the list 12 px under the title and from edge to edge", async ({
    page,
  }: Fixtures) => {
    const popover = await openPopover(
      page,
      addressOf("jade", "light", "popover/edge-to-edge"),
      "3 visits",
    );
    const [box, list, title, button] = await Promise.all([
      popover.boundingBox(),
      popover.getByRole("list").boundingBox(),
      popover.getByRole("heading").boundingBox(),
      buttonOf(page, "3 visits").boundingBox(),
    ]);

    await expect(popover.locator("[data-part='arrow']")).toHaveCount(0);
    expect([box?.width, list?.width]).toStrictEqual([258, 256]);
    // A round corner would cut the ends of the line under the title.
    await expect(popover.locator("[data-part='body']")).toHaveCSS(
      "border-radius",
      "0px 0px 14px 14px",
    );
    expect((list?.x ?? 0) - (box?.x ?? 0)).toBe(1);
    expect((list?.y ?? 0) - (title?.y ?? 0) - (title?.height ?? 0)).toBe(12);
    expect((box?.y ?? 0) - (button?.y ?? 0) - (button?.height ?? 0)).toBe(6);
  });

  test("wraps words longer than 384 px, and is no wider", async ({
    page,
  }: Fixtures) => {
    const popover = await openPopover(
      page,
      addressOf("jade", "light", "popover/fit-long"),
      "Thời hạn",
    );

    await expect(popover).toHaveCSS("width", "384px");
  });

  test("on a phone stays 8 px from each edge of the screen @coarse", async ({
    page,
  }: Fixtures) => {
    const popover = await openPopover(
      page,
      addressOf("jade", "light", "popover/fit-long"),
      "Thời hạn",
    );
    const box = await popover.boundingBox();

    expect(box?.x).toBeGreaterThanOrEqual(FROM_EDGE);
    expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(
      320 - FROM_EDGE,
    );
  });
});
