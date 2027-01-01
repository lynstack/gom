/**
 * The contract of Menu, on the cases the site draws: what a person and
 * a screen reader meet, whatever binding drew it. A menu opens from its
 * button, so a test presses the button of a case, or a key on it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, forceColors, pressTab, unableIn } from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  open,
  standsStill,
  test,
  tintOf,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

const TRANSPARENT = "rgba(0, 0, 0, 0)";

/** How opaque an item that deletes lays its token under its words, in percent. */
const TINT = 10;

/** Each case: its address, and the name of the button that opens it. */
const CASES = [
  ["menu/actions", "Options"],
  ["menu/choices", "English"],
  ["menu/toggles", "View"],
  ["menu/links", "Drawing"],
  ["menu/with-more", "Tâm’s voice"],
  ["menu/at-the-end", "More options"],
  ["menu/long", "Choose a voice"],
  ["menu/stacked-accents", "Mở: ẤỄỖỰ ấễỗự"],
  ["menu/groups", "Options"],
  ["menu/held", "Xem"],
] as const;

/** The button named `opens`, which opens the menu of a case. */
function buttonOf(page: Page, opens: string): Locator {
  return page.getByRole("button", { exact: true, name: opens });
}

/**
 * Opens the page at `address`, which draws one case, presses its button
 * named `opens`, and gives the menu once it has appeared.
 */
async function openMenu(
  page: Page,
  address: string,
  opens: string,
): Promise<Locator> {
  await open(page, address);
  await buttonOf(page, opens).click();
  const menu = page.getByRole("menu", { name: opens });
  await standsStill(menu);
  return menu;
}

/** The same in jade and light, for what no theme changes. */
async function openCase(
  page: Page,
  address: string,
  opens: string,
): Promise<Locator> {
  const menu = await openMenu(page, addressOf("jade", "light", address), opens);
  return menu;
}

/** Opens the menu of things to do, in jade and light, by `key` on its button. */
async function openByKey(page: Page, key: string): Promise<Locator> {
  await open(page, addressOf("jade", "light", "menu/actions"));
  await buttonOf(page, "Options").focus();
  await page.keyboard.press(key);
  const menu = page.getByRole("menu", { name: "Options" });
  await standsStill(menu);
  return menu;
}

/** The words of the item that has the focus in the menu named `name`, or nothing. */
async function itemWithFocus(page: Page, name: string): Promise<string> {
  const words = await page
    .getByRole("menu", { name })
    .evaluate((menu: Element) => {
      const id = menu.getAttribute("aria-activedescendant");
      return id === null
        ? ""
        : (document.querySelector(`[id="${id}"]`)?.textContent ?? "");
    });
  return words;
}

/** Presses `key`, and says which item of the menu named `name` has the focus then. */
async function itemAfter(
  page: Page,
  name: string,
  key: string,
): Promise<string> {
  await page.keyboard.press(key);
  const words = await itemWithFocus(page, name);
  return words;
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

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its list is on popover with an edge in border, its text in popover-foreground, a heading in muted-foreground, and a separator in border", async ({
      page,
    }: Fixtures) => {
      const menu = await openMenu(
        page,
        addressOf(theme, scheme, "menu/choices"),
        "English",
      );

      await expect(menu).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(menu).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(menu).toHaveCSS(
        "color",
        await colorOf(page, "popover-foreground"),
      );
      await expect(menu.getByText("Language")).toHaveCSS(
        "color",
        await colorOf(page, "muted-foreground"),
      );
      await expect(menu.getByRole("separator")).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
    });

    test("the item that a key moved to is on accent in accent-foreground, with the ring inside its edge", async ({
      page,
    }: Fixtures) => {
      const menu = await openMenu(
        page,
        addressOf(theme, scheme, "menu/actions"),
        "Options",
      );
      const item = menu.getByRole("menuitem", { name: "Rename" });

      await expect(item).toHaveCSS("background-color", TRANSPARENT);

      await page.keyboard.press("ArrowDown");

      await expect(item).toHaveCSS(
        "background-color",
        await colorOf(page, "accent"),
      );
      await expect(item).toHaveCSS(
        "color",
        await colorOf(page, "accent-foreground"),
      );
      await expect(item).toHaveCSS("outline-style", "solid");
      await expect(item).toHaveCSS("outline-width", "2px");
      await expect(item).toHaveCSS("outline-offset", "-2px");
      await expect(item).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });

    test("the item that deletes is in destructive, and on a tint of it when a key moved to it", async ({
      page,
    }: Fixtures) => {
      const menu = await openMenu(
        page,
        addressOf(theme, scheme, "menu/actions"),
        "Options",
      );
      const item = menu.getByRole("menuitem", { name: "Delete the voice" });
      const destructive = await colorOf(page, "destructive");

      await expect(item).toHaveCSS("color", destructive);

      await page.keyboard.press("End");

      await expect(item).toHaveCSS(
        "background-color",
        await tintOf(page, "destructive", TINT),
      );
      await expect(item).toHaveCSS("color", destructive);
      await expect(item).toHaveCSS(
        "outline-color",
        await colorOf(page, "ring"),
      );
    });

    for (const [address, opens] of CASES) {
      test(`${address}, open, is a menu named by its button, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const menu = await openMenu(
          page,
          addressOf(theme, scheme, address),
          opens,
        );

        await expect(menu).toHaveAccessibleName(opens);
        await expect(buttonOf(page, opens)).toHaveAttribute(
          "aria-expanded",
          "true",
        );
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("its size", () => {
  test("the list is 176 px wide at least, 4 px under its button with its start edge on the button's, with a corner of 14 px, a 1 px edge, 4 px of room and a shadow", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");
    const button = await boxOf(buttonOf(page, "Options"));
    const list = await boxOf(menu);

    await expect(menu).toHaveCSS("border-top-left-radius", "14px");
    await expect(menu).toHaveCSS("border-top-width", "1px");
    await expect(menu).toHaveCSS("padding", "4px");
    await expect(menu).not.toHaveCSS("box-shadow", "none");
    expect({
      fromButton: list.top - button.bottom,
      fromStart: list.left - button.left,
      width: list.width,
    }).toStrictEqual({ fromButton: 4, fromStart: 0, width: 176 });
  });

  test("an item is 32 px tall with a corner of 10 px, its text 14 px on a 20 px line at weight 500, and the separator a line of 1 px from edge to edge of the list", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");
    const item = menu.getByRole("menuitem", { name: "Rename" });
    const list = await boxOf(menu);
    const line = await boxOf(menu.getByRole("separator"));

    await expect(item).toHaveCSS("height", "32px");
    await expect(item).toHaveCSS("border-top-left-radius", "10px");
    await expect(item).toHaveCSS("font-size", "14px");
    await expect(item).toHaveCSS("line-height", "20px");
    await expect(item).toHaveCSS("font-weight", "500");
    // The line is inside the list's 1 px edge.
    expect({
      fromEnd: list.right - line.right,
      fromStart: line.left - list.left,
      height: line.height,
    }).toStrictEqual({ fromEnd: 1, fromStart: 1, height: 1 });
  });

  test("a heading is 12 px on an 18 px line, and the check of the choice that holds is 16 px, at the end of its item, on that choice alone", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/choices", "English");
    const held = menu.getByRole("menuitemradio", { name: "English" });
    const heading = menu.getByText("Language");
    const item = await boxOf(held);
    const check = await boxOf(held.locator("svg"));

    await expect(heading).toHaveCSS("font-size", "12px");
    await expect(heading).toHaveCSS("line-height", "18px");
    await expect(heading).toHaveCSS("font-weight", "500");
    await expect(held).toHaveAttribute("aria-checked", "true");
    await expect(menu.locator("svg:visible")).toHaveCount(2);
    expect({
      fromEnd: item.right - check.right,
      height: check.height,
      width: check.width,
    }).toStrictEqual({ fromEnd: 8, height: 16, width: 16 });
  });

  test("with align end, the list's end edge is on its button's", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/at-the-end", "More options");
    const button = await boxOf(buttonOf(page, "More options"));
    const list = await boxOf(menu);

    expect({
      fromButton: list.top - button.bottom,
      fromEnd: list.right - button.right,
    }).toStrictEqual({ fromButton: 4, fromEnd: 0 });
  });

  test("a list taller than the screen leaves it ends 8 px from the screen's edge and scrolls, and End brings its last item into sight", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/long", "Choose a voice");
    const last = menu.getByRole("menuitem", { name: "Voice 30" });

    const room = await menu.evaluate((node: Element) => ({
      fromBottom: innerHeight - node.getBoundingClientRect().bottom,
      scrolls: node.scrollHeight > node.clientHeight,
    }));

    expect(room).toStrictEqual({ fromBottom: 8, scrolls: true });
    await expect(last).not.toBeInViewport();

    await page.keyboard.press("End");

    await expect(last).toBeInViewport({ ratio: 1 });
    expect(await itemWithFocus(page, "Choose a voice")).toBe("Voice 30");
  });

  test("on a phone an item is 44 px tall at least, a long label wraps, and the list is 8 px inside each side of the screen @coarse", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/stacked-accents", "Mở: ẤỄỖỰ ấễỗự");
    const list = await boxOf(menu);
    const heights = await menu
      .getByRole("menuitem")
      .evaluateAll((items: readonly Element[]) =>
        items.map((item: Element) => item.getBoundingClientRect().height),
      );

    // The first label takes two lines of 20 px, and its item's 12 px.
    expect(heights).toStrictEqual([52, 44, 44]);
    expect({
      fromEnd: 320 - list.right,
      fromStart: list.left,
      width: list.width,
    }).toStrictEqual({ fromEnd: 8, fromStart: 8, width: 304 });
  });
});

test.describe("opening", () => {
  test("the list appears over 140 ms from where its button is, on the layer of what floats", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");

    await expect(menu).toHaveCSS("animation-name", "gom-dialog-in");
    await expect(menu).toHaveCSS("animation-duration", "0.14s");
    await expect(menu).toHaveCSS("transform-origin", /px -4px$/u);
    await expect(menu.locator("xpath=..")).toHaveCSS("z-index", "50");
  });

  test("with reduced motion it appears at once, and still leaves the page when closed", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const menu = await openCase(page, "menu/actions", "Options");

    await expect(menu).toHaveCSS("animation-duration", NO_TIME);

    await page.keyboard.press("Escape");

    await expect(page.getByRole("menu")).toHaveCount(0);
  });

  test("by a press, the list takes the focus and no item has it; the page behind stays in use", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");

    await expect(menu).toBeFocused();
    expect(await itemWithFocus(page, "Options")).toBe("");
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).not.toHaveCSS("pointer-events", "none");
  });

  for (const [key, item] of [
    ["Enter", "Rename"],
    ["Space", "Rename"],
    ["ArrowDown", "Rename"],
    ["ArrowUp", "Delete the voice"],
  ] as const) {
    test(`by ${key} on its button, the focus is on ${item}`, async ({
      page,
    }: Fixtures) => {
      await openByKey(page, key);

      await expect
        .poll(async () => {
          const words = await itemWithFocus(page, "Options");
          return words;
        })
        .toBe(item);
    });
  }
});

test.describe("the keyboard", () => {
  test("the arrows pass over a disabled item and stop at each end, Home and End go to an end, and a letter to the item that starts with it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "menu/actions", "Options");
    const seen = [
      await itemAfter(page, "Options", "ArrowDown"),
      await itemAfter(page, "Options", "ArrowDown"),
      await itemAfter(page, "Options", "ArrowDown"),
      await itemAfter(page, "Options", "ArrowDown"),
      await itemAfter(page, "Options", "Home"),
      await itemAfter(page, "Options", "ArrowUp"),
      await itemAfter(page, "Options", "End"),
      await itemAfter(page, "Options", "r"),
    ];

    expect(seen).toStrictEqual([
      "Rename",
      "Duplicate",
      "Delete the voice",
      "Delete the voice",
      "Rename",
      "Rename",
      "Delete the voice",
      "Rename",
    ]);
  });

  test("Tab leaves the focus in the menu, which stays open", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");

    await pressTab(page);

    await expect(menu).toBeFocused();
    await expect(menu).toBeVisible();
  });

  test("Enter makes the choice that has the focus: the menu closes, its button shows the choice, and the check is on it the next time", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "menu/choices", "English");

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("Enter");

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(buttonOf(page, "Tiếng Việt")).toBeFocused();

    await page.keyboard.press("Enter");

    await expect(
      page.getByRole("menuitemradio", { name: "Tiếng Việt" }),
    ).toHaveAttribute("aria-checked", "true");
    await expect(
      page.getByRole("menuitemradio", { name: "English" }),
    ).toHaveAttribute("aria-checked", "false");
  });
});

test.describe("the pointer", () => {
  test("over an item, shows its fill and no ring, and moves the focus from the item a key had moved to", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");
    const first = menu.getByRole("menuitem", { name: "Rename" });
    const second = menu.getByRole("menuitem", { name: "Duplicate" });
    await page.keyboard.press("ArrowDown");

    await second.hover();

    await expect(second).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
    await expect(second).toHaveCSS("outline-color", TRANSPARENT);
    await expect(first).toHaveCSS("background-color", TRANSPARENT);
    expect(await itemWithFocus(page, "Options")).toBe("Duplicate");
  });

  test("a disabled item is half as opaque, and takes no fill under the pointer and no press", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/actions", "Options");
    const item = menu.getByRole("menuitem", { name: "Download" });

    await expect(item).toHaveCSS("opacity", "0.5");
    await expect(item).toHaveCSS("cursor", "default");

    await item.hover();
    // The press is on the place, not on the item: an item that takes no
    // press is one that Playwright would wait for.
    await page.mouse.down();
    await page.mouse.up();

    await expect(item).toHaveCSS("background-color", TRANSPARENT);
    await expect(menu).toBeVisible();
  });
});

test.describe("closing", () => {
  for (const way of [
    "Escape",
    "a press on its button",
    "a press beside it",
    "a choice",
  ] as const) {
    test(`by ${way}, it leaves the page, and the focus goes back to its button`, async ({
      page,
    }: Fixtures) => {
      const menu = await openCase(page, "menu/actions", "Options");
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a choice": async (): Promise<void> => {
          await menu.getByRole("menuitem", { name: "Duplicate" }).click();
        },
        "a press beside it": async (): Promise<void> => {
          await page.mouse.click(600, 400);
        },
        "a press on its button": async (): Promise<void> => {
          await buttonOf(page, "Options").click();
        },
      };

      await ways[way]();

      await expect(page.getByRole("menu")).toHaveCount(0);
      await expect(buttonOf(page, "Options")).toBeFocused();
      await expect(buttonOf(page, "Options")).toHaveAttribute(
        "aria-expanded",
        "false",
      );
      await expect(drawnInBody(page)).toHaveCount(1);
    });
  }
});

test.describe("a menu of more", () => {
  test("opens by the right arrow, 4 px beside the list with its first item level with the item that opens it, and takes the focus on its first item", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");
    const opens = menu.getByRole("menuitem", { name: "Move to folder" });

    await expect(opens).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("End");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowRight");
    const more = page.getByRole("menu", { name: "Move to folder" });
    await standsStill(more);

    await expect(opens).toHaveAttribute("aria-expanded", "true");
    await expect(more).toBeFocused();
    await expect
      .poll(async () => {
        const words = await itemWithFocus(page, "Move to folder");
        return words;
      })
      .toBe("My voices");

    const list = await boxOf(menu);
    const item = await boxOf(opens);
    const beside = await boxOf(more);
    const first = await boxOf(
      more.getByRole("menuitem", { name: "My voices" }),
    );

    expect({
      fromList: Math.round(beside.left - list.right),
      level: first.top - item.top,
    }).toStrictEqual({ fromList: 4, level: 0 });
  });

  test("leaves its item filled, with an arrow of 16 px at its end and no ring, while the ring is on the item the focus is on", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");
    const opens = menu.getByRole("menuitem", { name: "Move to folder" });
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowUp");

    await expect(opens).toHaveCSS("outline-color", await colorOf(page, "ring"));

    await page.keyboard.press("ArrowRight");
    const more = page.getByRole("menu", { name: "Move to folder" });
    await standsStill(more);
    const item = await boxOf(opens);
    const arrow = await boxOf(opens.locator("svg"));

    await expect(opens).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
    await expect(opens).toHaveCSS("outline-color", TRANSPARENT);
    await expect(more.getByRole("menuitem", { name: "My voices" })).toHaveCSS(
      "outline-color",
      await colorOf(page, "ring"),
    );
    expect({
      fromEnd: item.right - arrow.right,
      height: arrow.height,
      width: arrow.width,
    }).toStrictEqual({ fromEnd: 8, height: 16, width: 16 });
  });

  test("closes alone by the left arrow, and the focus goes back to its item", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowUp");
    await page.keyboard.press("ArrowRight");
    await standsStill(page.getByRole("menu", { name: "Move to folder" }));

    await page.keyboard.press("ArrowLeft");

    await expect(page.getByRole("menu")).toHaveCount(1);
    await expect(menu).toBeFocused();
    expect(await itemWithFocus(page, "Tâm’s voice")).toBe("Move to folder");
  });

  test("opens when the pointer rests on its item, and a choice in it closes the whole menu", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");

    await menu.getByRole("menuitem", { name: "Move to folder" }).hover();
    const more = page.getByRole("menu", { name: "Move to folder" });
    await standsStill(more);
    await more.getByRole("menuitem", { name: "Shared" }).click();

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(buttonOf(page, "Tâm’s voice")).toBeFocused();
    await expect(drawnInBody(page)).toHaveCount(1);
  });

  test("closes with the list it came from by Escape", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");
    await menu.getByRole("menuitem", { name: "Move to folder" }).click();
    await standsStill(page.getByRole("menu", { name: "Move to folder" }));

    await page.keyboard.press("Escape");

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(buttonOf(page, "Tâm’s voice")).toBeFocused();
  });

  test("on a phone, with no room beside the list, lies over it, inside the screen @coarse", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/with-more", "Tâm’s voice");
    await menu.getByRole("menuitem", { name: "Move to folder" }).click();
    const more = page.getByRole("menu", { name: "Move to folder" });
    await standsStill(more);
    const list = await boxOf(menu);
    const over = await boxOf(more);

    expect({
      insideEnd: over.right <= 320 - 8,
      insideStart: over.left >= 8,
      overTheList: over.left < list.right && over.right > list.left,
    }).toStrictEqual({ insideEnd: true, insideStart: true, overTheList: true });
    await expect(more.getByRole("menuitem", { name: "Shared" })).toBeInViewport(
      { ratio: 1 },
    );
  });
});

test.describe("in forced colors", () => {
  test("the list is drawn by its edge, and the item that has the focus by an outline, under the pointer too", async ({
    page,
  }: Fixtures) => {
    await forceColors(page);
    const menu = await openCase(page, "menu/actions", "Options");
    const item = menu.getByRole("menuitem", { name: "Rename" });

    await expect(menu).toHaveCSS("border-top-width", "1px");
    await expect(menu).toHaveCSS("border-top-style", "solid");
    await expect(menu).not.toHaveCSS("border-top-color", TRANSPARENT);
    await expect(item).toHaveCSS("outline-style", "none");

    await item.hover();

    await expect(item).toHaveCSS("outline-style", "solid");
    await expect(item).toHaveCSS("outline-width", "2px");
    await expect(item).not.toHaveCSS("outline-color", TRANSPARENT);
  });
});

test.describe("choices", () => {
  test("a letter goes to the choice whose label starts with it, not to the one whose value does", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/choices"));
    await buttonOf(page, "English").focus();
    await page.keyboard.press("Enter");
    await standsStill(page.getByRole("menu", { name: "English" }));

    // "Tiếng Việt" has the value `vi`, and "Dark" the value `dark`.
    expect([
      await itemAfter(page, "English", "t"),
      await itemAfter(page, "English", "v"),
    ]).toStrictEqual(["Tiếng Việt", "Tiếng Việt"]);
  });

  test("two groups each hold a choice of the same value: the arrows reach both, and a choice in one leaves the other as it was", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/same-value"));
    await buttonOf(page, "Cách đọc").focus();
    await page.keyboard.press("Enter");
    const menu = page.getByRole("menu", { name: "Cách đọc" });
    await standsStill(menu);
    const held = async (): Promise<readonly string[]> => {
      const names = await menu
        .getByRole("menuitemradio", { checked: true })
        .allTextContents();
      return names;
    };

    expect(await held()).toStrictEqual(["Chậm", "Giọng tự động"]);
    expect([
      await itemWithFocus(page, "Cách đọc"),
      await itemAfter(page, "Cách đọc", "ArrowDown"),
      await itemAfter(page, "Cách đọc", "ArrowDown"),
      await itemAfter(page, "Cách đọc", "ArrowDown"),
    ]).toStrictEqual(["Tốc độ tự động", "Chậm", "Giọng tự động", "Trầm"]);

    await page.keyboard.press("Home");
    await page.keyboard.press("Enter");
    await expect(menu).toHaveCount(0);
    await buttonOf(page, "Cách đọc").click();
    await standsStill(menu);

    expect(await held()).toStrictEqual(["Tốc độ tự động", "Giọng tự động"]);
  });
});

/** Right-clicks the middle of `place`, and gives the menu named `name` once it has appeared, with the point. */
async function openAt(
  page: Page,
  place: Readonly<Locator>,
  name: string,
): Promise<{ readonly menu: Locator; readonly point: readonly number[] }> {
  const box = await boxOf(place);
  const point = [box.left + box.width / 2, box.top + box.height / 2] as const;
  await page.mouse.click(...point, { button: "right" });
  const menu = page.getByRole("menu", { name });
  await standsStill(menu);
  return { menu, point };
}

test.describe("at a point", () => {
  for (const [theme, scheme] of PAGES) {
    test(`open in ${theme} ${scheme}, it is named by its label, and no rule of axe fails`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf(theme, scheme, "menu/context"));

      const { menu } = await openAt(page, page.getByText("Bảng"), "Bảng");

      await expect(menu).toBeFocused();
      expect(await itemWithFocus(page, "Bảng")).toBe("");
      expect(await violationsOf(page)).toStrictEqual([]);
    });
  }

  test("the list is under the point of a right click, 4 px away, with its start edge on it", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/context"));

    const { menu, point } = await openAt(page, page.getByText("Bảng"), "Bảng");
    const list = await boxOf(menu);

    expect(list.left).toBeCloseTo(point[0] ?? 0, 0);
    expect(list.top).toBeCloseTo((point[1] ?? 0) + 4, 0);
  });

  test("a right click elsewhere, while it is open, moves it there", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/context"));
    const place = page.getByText("Bảng");
    await openAt(page, place, "Bảng");
    const box = await boxOf(place);

    await page.mouse.click(box.left + 10, box.top + 10, { button: "right" });

    const menu = page.getByRole("menu", { name: "Bảng" });
    await expect
      .poll(async () => {
        const list = await boxOf(menu);
        return [Math.round(list.left), Math.round(list.top)];
      })
      .toStrictEqual([Math.round(box.left + 10), Math.round(box.top + 14)]);
    await expect(menu).toHaveCount(1);
    await expect(menu).toBeFocused();
  });

  for (const way of ["the keyboard", "the mouse"] as const) {
    test(`opened by a choice of another menu, with ${way}, it takes the focus from the text that the other gives it to`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "menu/opens-another"));
      const button = buttonOf(page, "Thêm");
      const item = page.getByRole("menuitem", { name: "Bảng" });
      const ways = {
        "the keyboard": async (): Promise<void> => {
          await button.press("Enter");
          await expect(item).toHaveAttribute("data-highlighted");
          await page.keyboard.press("Enter");
        },
        "the mouse": async (): Promise<void> => {
          await button.click();
          await standsStill(item);
          await item.click();
        },
      };

      await ways[way]();

      const menu = page.getByRole("menu", { name: "Bảng" });
      await standsStill(menu);
      await expect(menu).toBeFocused();
      await expect(page.getByRole("menu")).toHaveCount(1);
      await page.keyboard.press("ArrowDown");
      expect(await itemWithFocus(page, "Bảng")).toBe("Thêm hàng dưới");
      await page.keyboard.press("Escape");

      await expect(menu).toHaveCount(0);
      await expect(
        page.getByRole("textbox", { name: "Văn bản" }),
      ).toBeFocused();
    });
  }

  test("a right click on one of its items leaves it where it is", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/at-a-point"));
    const { menu } = await openAt(
      page,
      page.getByRole("button", { name: "Options of Tâm’s voice" }),
      "Tâm’s voice",
    );
    const before = await boxOf(menu);

    await menu.getByRole("menuitem").last().click({ button: "right" });
    await standsStill(menu);

    expect(await boxOf(menu)).toStrictEqual(before);
  });

  for (const way of ["Escape", "a press beside it", "a choice"] as const) {
    test(`by ${way}, it leaves the page from where it was, and the focus goes to the text that the app names`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "menu/context"));
      const { menu } = await openAt(page, page.getByText("Bảng"), "Bảng");
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a choice": async (): Promise<void> => {
          await menu.getByRole("menuitem", { name: "Sắp xếp A đến Ỹ" }).click();
        },
        "a press beside it": async (): Promise<void> => {
          await page.mouse.click(2, 2);
        },
      };

      await ways[way]();

      await expect(menu).toHaveCount(0);
      await expect(
        page.getByRole("textbox", { name: "Văn bản" }),
      ).toBeFocused();
    });
  }

  test("a choice in its menu of more closes both, and the focus goes to that text", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/context"));
    await openAt(page, page.getByText("Bảng"), "Bảng");

    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(async () => {
        const words = await itemWithFocus(page, "Hàng");
        return words;
      })
      .toBe("Thêm hàng dưới");
    await page.keyboard.press("Enter");

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(page.getByRole("textbox", { name: "Văn bản" })).toBeFocused();
  });

  test("inside a dialog, it takes the focus and the arrow keys, and Escape closes it alone", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/context-in-dialog"));
    await page.getByRole("button", { name: "Sửa bảng" }).click();
    const dialog = page.getByRole("dialog", { name: "Sửa bảng" });
    await standsStill(dialog);
    const place = dialog.getByText("Bảng", { exact: true });

    const { menu } = await openAt(page, place, "Bảng");
    await expect(menu).toBeFocused();
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(async () => {
        const words = await itemWithFocus(page, "Hàng");
        return words;
      })
      .toBe("Thêm hàng dưới");
    await page.keyboard.press("Escape");

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(dialog).toBeVisible();
    await expect(
      dialog.getByRole("textbox", { name: "Văn bản" }),
    ).toBeFocused();
  });

  test("with nothing named, the focus goes back to what had it, and the row's button opens the same items", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/at-a-point"));
    const button = page.getByRole("button", { name: "Options of Tâm’s voice" });
    await button.focus();
    // What the menu key sends to what has the focus.
    await button.dispatchEvent("contextmenu", { clientX: 100, clientY: 60 });
    const menu = page.getByRole("menu", { exact: true, name: "Tâm’s voice" });
    await standsStill(menu);
    const held = await menu.getByRole("menuitem").allTextContents();

    await page.keyboard.press("Escape");

    await expect(menu).toHaveCount(0);
    await expect(button).toBeFocused();

    await button.press("Enter");

    await expect(
      page
        .getByRole("menu", { name: "Options of Tâm’s voice" })
        .getByRole("menuitem"),
    ).toHaveText(held);
  });
});

test.describe("items that are checked or not", () => {
  test("a press toggles one and leaves the menu open, as wide as it was, for the next", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/toggles", "View");
    const grid = menu.getByRole("menuitemcheckbox", { name: "Grid" });
    const rulers = menu.getByRole("menuitemcheckbox", { name: "Rulers" });
    const before = await boxOf(menu);

    await expect(grid).toBeChecked();
    await expect(rulers).not.toBeChecked();

    await grid.click();
    await rulers.click();

    await expect(grid).not.toBeChecked();
    await expect(rulers).toBeChecked();
    await expect(menu).toBeVisible();
    expect(await boxOf(menu)).toStrictEqual(before);

    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);

    await expect(buttonOf(page, "View")).toBeFocused();
  });

  test("Space and Enter toggle the one that has the focus, which keeps it, in a menu of more too", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "menu/held"));
    await buttonOf(page, "Xem").press("Enter");
    await standsStill(page.getByRole("menu", { name: "Xem" }));
    await page.keyboard.press("End");
    await page.keyboard.press("ArrowRight");
    const more = page.getByRole("menu", { name: "Thêm" });
    await standsStill(more);
    const grid = more.getByRole("menuitemcheckbox", { name: /^Hiện KÍCH/u });
    await expect(grid).toHaveAttribute("data-highlighted");

    await page.keyboard.press("Space");

    await expect(grid).toBeChecked();

    await page.keyboard.press("Enter");

    await expect(grid).not.toBeChecked();
    await expect(grid).toHaveAttribute("data-highlighted");

    await page.keyboard.press("Escape");
    await expect(page.getByRole("menu")).toHaveCount(0);

    // A toggle is no choice, so the text that the app names for one waits.
    await expect(buttonOf(page, "Xem")).toBeFocused();
  });

  test("the check is 16 px at the end of its item, the keys stand 8 px before it, and both stand level in each item", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/toggles", "View");
    const grid = menu.getByRole("menuitemcheckbox", { name: "Grid" });
    const rulers = menu.getByRole("menuitemcheckbox", { name: "Rulers" });
    const keys = "[data-part=shortcut] > :last-child";
    const item = await boxOf(grid);
    const check = await boxOf(grid.locator("[data-part=item-indicator]"));
    const last = await boxOf(grid.locator(keys));
    const other = await boxOf(rulers.locator(keys));

    expect({
      fromCheck: check.left - last.right,
      fromEnd: item.right - check.right,
      level: other.right - last.right,
      width: check.width,
    }).toStrictEqual({ fromCheck: 8, fromEnd: 8, level: 0, width: 16 });
  });
});

test.describe("the keys of an item", () => {
  test("stand at its end, and are no part of its name", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/links", "Drawing");
    const item = menu.getByRole("menuitem").first();
    const whole = await boxOf(item);
    const keys = await boxOf(
      item.locator("[data-part=shortcut] > :last-child"),
    );

    await expect(item).toHaveAccessibleName("Duplicate");
    expect(whole.right - keys.right).toBe(8);
  });

  test("are not shown on a coarse pointer @coarse", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/links", "Drawing");

    await expect(menu.locator("[data-part=shortcut]").first()).toBeHidden();
  });
});

test.describe("items that are links", () => {
  for (const way of ["a press", "Enter"] as const) {
    test(`${way} follows one, and the menu closes`, async ({
      page,
    }: Fixtures) => {
      const menu = await openCase(page, "menu/links", "Drawing");
      const link = menu.getByRole("menuitem", { name: "Help" });
      const ways = {
        Enter: async (): Promise<void> => {
          await page.keyboard.press("End");
          await page.keyboard.press("Enter");
        },
        "a press": async (): Promise<void> => {
          await link.click();
        },
      };

      await ways[way]();

      await expect(page).toHaveURL(/#help$/u);
      await expect(menu).toHaveCount(0);
      await expect(buttonOf(page, "Drawing")).toBeFocused();
    });
  }

  test("a press with Command or Control held opens one in another tab", async ({
    page,
  }: Fixtures) => {
    const menu = await openCase(page, "menu/links", "Drawing");
    const opened = page.context().waitForEvent("page");

    await menu
      .getByRole("menuitem", { name: "Help" })
      .click({ modifiers: ["ControlOrMeta"] });
    const other = await opened;
    await other.waitForURL(/#help$/u);
    await other.close();

    await expect(page).not.toHaveURL(/#help$/u);
  });

  test("Enter with Command or Control held opens one in another tab", async ({
    page,
  }: Fixtures) => {
    unableIn(
      page,
      "webkit",
      "It opens no tab for a key that a script sends, as the Limitations of Menu say.",
    );
    await openCase(page, "menu/links", "Drawing");
    const opened = page.context().waitForEvent("page");

    await page.keyboard.press("End");
    await page.keyboard.press("ControlOrMeta+Enter");
    const other = await opened;
    await other.waitForURL(/#help$/u);
    await other.close();

    await expect(page).not.toHaveURL(/#help$/u);
  });

  for (const opens of ["Xem", "Thêm", "Bảng"] as const) {
    test(`Enter in the menu ${opens} tells the app the address of one once, in place of the browser`, async ({
      page,
    }: Fixtures) => {
      await open(page, addressOf("jade", "light", "menu/held"));
      const ways = {
        Bảng: async (): Promise<void> => {
          await page.getByText("Bảng").click({ button: "right" });
        },
        Thêm: async (): Promise<void> => {
          await buttonOf(page, "Xem").click();
          await page.getByRole("menuitem", { name: "Thêm" }).click();
        },
        Xem: async (): Promise<void> => {
          await buttonOf(page, "Xem").click();
        },
      };
      await ways[opens]();
      const menu = page.getByRole("menu", { name: opens });
      await standsStill(menu);
      await expect(menu).toBeFocused();

      await page.keyboard.press("l");
      await expect(
        menu.getByRole("menuitem", { name: "Lịch sử thay đổi" }),
      ).toHaveAttribute("data-highlighted");
      await page.keyboard.press("Enter");

      await expect(page.getByRole("status")).toHaveText("#lich-su");
      await expect(page.getByRole("menu")).toHaveCount(0);
      await expect(page).not.toHaveURL(/#lich-su$/u);
    });
  }
});
