/**
 * The contract of Dialog, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it. A dialog covers the
 * page, so each case draws a button, which a test presses to open it.
 */
import type { Locator, Page } from "@playwright/test";
import { NO_TIME, pressShiftTab, pressTab } from "./engines.ts";
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  focusOf,
  open,
  openOverlay,
  standsStill,
  test,
  violationsOf,
} from "./site.ts";
import { expect } from "@playwright/test";
import { shownAsItLeaves } from "./pages.ts";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens the dialog of the case `address` in jade and light, by its button named `opens`. */
async function openCase(
  page: Page,
  address: string,
  opens: string,
): ReturnType<typeof openOverlay> {
  const overlay = await openOverlay(
    page,
    addressOf("jade", "light", address),
    opens,
  );
  return overlay;
}

/** Each case: its address, the name of the button that opens it, and the title of its dialog. */
const CASES = [
  ["dialog/with-field", "Rename the voice", "Rename the voice"],
  ["dialog/question", "Publish the voice", "Publish this voice?"],
  ["dialog/long-body", "Read the terms", "Terms for saved voices"],
  [
    "dialog/stacked-accents",
    "Mở: ẤỄỖỰ ấễỗự",
    "Ấn giữ để nghe lại: Ễ Ỗ Ự và những dấu chồng khác của tiếng Việt",
  ],
] as const;

/** Moves the focus as `move` does, and says where it is then. */
async function focusAfter(
  page: Page,
  move: (page: Page) => Promise<void>,
): Promise<string> {
  await move(page);
  const focus = await focusOf(page);
  return focus;
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its scrim is in scrim, and its window on popover with an edge in border, its text in popover-foreground and its description in muted-foreground", async ({
      page,
    }: Fixtures) => {
      const { scrim, surface: window } = await openOverlay(
        page,
        addressOf(theme, scheme, "dialog/with-field"),
        "Rename the voice",
      );

      await expect(scrim).toHaveCSS(
        "background-color",
        await colorOf(page, "scrim"),
      );
      await expect(window).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(window).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(window).toHaveCSS(
        "color",
        await colorOf(page, "popover-foreground"),
      );
      await expect(
        page.getByText("This name shows in your list of voices."),
      ).toHaveCSS("color", await colorOf(page, "muted-foreground"));
    });

    for (const [address, opens, title] of CASES) {
      test(`${address}, open, is a dialog named by its title, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const { surface: window } = await openOverlay(
          page,
          addressOf(theme, scheme, address),
          opens,
        );

        await expect(window).toHaveAccessibleName(title);
        await expect(window).toHaveAttribute("aria-modal", "true");
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("its size", () => {
  test("the window is 448 px wide, in the middle of the screen, with a corner of 20 px, a 1 px edge and a shadow", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toHaveCSS("width", "448px");
    await expect(window).toHaveCSS("border-top-left-radius", "20px");
    await expect(window).toHaveCSS("border-top-width", "1px");
    await expect(window).not.toHaveCSS("box-shadow", "none");

    const middle = await window.evaluate((node: Element) => {
      const box = node.getBoundingClientRect();
      return [
        box.left + box.width / 2 - innerWidth / 2,
        box.top + box.height / 2 - innerHeight / 2,
      ];
    });

    expect(middle).toStrictEqual([0, 0]);
  });

  test("the title is 18 px on a 28 px line at weight 600, 20 px from the start, and the button that closes 40 px, 12 px from the top and the end, level with the title", async ({
    page,
  }: Fixtures) => {
    const { close, surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );
    const title = page.getByRole("heading", { name: "Publish this voice?" });

    await expect(title).toHaveCSS("font-size", "18px");
    await expect(title).toHaveCSS("line-height", "28px");
    await expect(title).toHaveCSS("font-weight", "600");
    await expect(close).toHaveCSS("width", "40px");
    await expect(close).toHaveCSS("height", "40px");
    await expect(close).toHaveCSS("border-top-left-radius", "12px");

    const places = await window.evaluate((node: Element) => {
      const box = node.getBoundingClientRect();
      const heading = node.querySelector("h2")?.getBoundingClientRect();
      const button = node.querySelector("button")?.getBoundingClientRect();
      return {
        closeFromEnd: box.right - (button?.right ?? 0),
        closeFromTop: (button?.top ?? 0) - box.top,
        level:
          (heading?.top ?? 0) +
          (heading?.height ?? 0) / 2 -
          ((button?.top ?? 0) + (button?.height ?? 0) / 2),
        titleFromStart: (heading?.left ?? 0) - box.left,
      };
    });

    // Each distance counts the window's 1 px edge.
    expect(places).toStrictEqual({
      closeFromEnd: 13,
      closeFromTop: 13,
      level: 0,
      titleFromStart: 21,
    });
  });

  test("on a phone the window is 16 px from each side of the screen, and the button that closes is 44 px @coarse", async ({
    page,
  }: Fixtures) => {
    const { close, surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toHaveCSS("width", "288px");
    await expect(close).toHaveCSS("width", "44px");
    await expect(close).toHaveCSS("height", "44px");

    const sides = await window.evaluate((node: Element) => {
      const box = node.getBoundingClientRect();
      return [box.left, innerWidth - box.right];
    });

    expect(sides).toStrictEqual([16, 16]);
  });
});

test.describe("opening", () => {
  test("the scrim fades in and the window appears over 140 ms, both on the layer of what floats", async ({
    page,
  }: Fixtures) => {
    const { scrim, surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toHaveCSS("animation-name", "gom-dialog-in");
    await expect(window).toHaveCSS("animation-duration", "0.14s");
    await expect(scrim).toHaveCSS("animation-name", "gom-scrim-in");
    await expect(scrim).toHaveCSS("animation-duration", "0.14s");
    await expect(scrim).toHaveCSS("z-index", "50");
    await expect(window.locator("xpath=..")).toHaveCSS("z-index", "50");
  });

  test("with reduced motion it appears at once, and still leaves the page when closed", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toHaveCSS("animation-duration", NO_TIME);

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("gives the focus to the window itself, and not to a button in it", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toBeFocused();
  });

  test("gives the focus to what the app names instead: the field to type in", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "dialog/with-field", "Rename the voice");

    await expect(
      page.getByRole("textbox", { name: "Voice name" }),
    ).toBeFocused();
  });

  test("leaves the page behind out of a screen reader's reach, and unable to scroll or to be pressed", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "dialog/question", "Publish the voice");

    await expect(
      page.getByRole("button", { name: "Publish the voice", exact: true }),
    ).toHaveCount(0);
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
    await expect(page.locator("main")).toHaveCSS("pointer-events", "none");
  });
});

test.describe("the keyboard", () => {
  test("Tab goes round the controls of the dialog, and Shift and Tab the other way, never out of it", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "dialog/question", "Publish the voice");
    const seen = [
      await focusAfter(page, pressTab),
      await focusAfter(page, pressTab),
      await focusAfter(page, pressTab),
      await focusAfter(page, pressTab),
      await focusAfter(page, pressShiftTab),
      await focusAfter(page, pressShiftTab),
    ];

    expect(seen).toStrictEqual([
      "Close",
      "Keep it private",
      "Publish",
      "Close",
      "Publish",
      "Keep it private",
    ]);
  });

  test("Tab shows the ring around the button that closes, which hovers to accent", async ({
    page,
  }: Fixtures) => {
    const { close } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await pressTab(page);

    await expect(close).toBeFocused();
    await expect(close).toHaveCSS("outline-style", "solid");
    await expect(close).toHaveCSS("outline-width", "2px");
    await expect(close).toHaveCSS("outline-offset", "2px");
    await expect(close).toHaveCSS("outline-color", await colorOf(page, "ring"));

    await close.hover();

    await expect(close).toHaveCSS(
      "background-color",
      await colorOf(page, "accent"),
    );
  });
});

test.describe("closing", () => {
  for (const way of [
    "Escape",
    "its button",
    "a press on the scrim",
    "an action of the app",
  ] as const) {
    test(`by ${way}, it leaves the page, which scrolls again, and the focus goes back to the button that opened it`, async ({
      page,
    }: Fixtures) => {
      const { close } = await openCase(
        page,
        "dialog/question",
        "Publish the voice",
      );
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a press on the scrim": async (): Promise<void> => {
          await page.mouse.click(8, 8);
        },
        "an action of the app": async (): Promise<void> => {
          await page.getByRole("button", { name: "Keep it private" }).click();
        },
        "its button": async (): Promise<void> => {
          await close.click();
        },
      };

      await ways[way]();

      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(
        page.getByRole("button", { name: "Publish the voice", exact: true }),
      ).toBeFocused();
      await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
      await expect(drawnInBody(page)).toHaveCount(1);
    });
  }
});

test.describe("a body taller than the screen", () => {
  test("scrolls, while the window stays 16 px inside the screen and the title line and the actions stay in sight", async ({
    page,
  }: Fixtures) => {
    const { close, surface: window } = await openCase(
      page,
      "dialog/long-body",
      "Read the terms",
    );

    const box = await window.evaluate((node: Element) => {
      const { bottom, top } = node.getBoundingClientRect();
      const body = node.children.item(1);
      return {
        bodyScrolls: (body?.scrollHeight ?? 0) > (body?.clientHeight ?? 0),
        fromBottom: innerHeight - bottom,
        fromTop: top,
      };
    });

    expect(box).toStrictEqual({
      bodyScrolls: true,
      fromBottom: 16,
      fromTop: 16,
    });
    await expect(close).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("button", { name: "I agree" })).toBeInViewport({
      ratio: 1,
    });
  });

  test("that holds no control takes the focus by Tab, shows the ring inside its edge, and is scrolled by the keys", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/long-body",
      "Read the terms",
    );
    const body = window.locator("> div").nth(1);

    await expect(body).toHaveAttribute("tabindex", "0");

    await pressTab(page);
    await pressTab(page);

    await expect(body).toBeFocused();
    await expect(body).toHaveCSS("outline-style", "solid");
    await expect(body).toHaveCSS("outline-offset", "-2px");

    await page.keyboard.press("End");

    await expect
      .poll(async () => {
        const top = await body.evaluate((node: Element) => node.scrollTop);
        return top;
      })
      .toBeGreaterThan(0);
  });

  test("a body that holds a control, and does not scroll, takes no focus of its own", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/with-field",
      "Rename the voice",
    );

    await expect(window.locator("> div").nth(1)).not.toHaveAttribute(
      "tabindex",
    );
  });
});

test.describe("a long title", () => {
  test("wraps, and the button that closes stays at the top", async ({
    page,
  }: Fixtures) => {
    const { close, surface: window } = await openCase(
      page,
      "dialog/stacked-accents",
      "Mở: ẤỄỖỰ ấễỗự",
    );
    const title = page.getByRole("heading", { name: /^Ấn giữ để nghe lại/u });

    const box = await window.evaluate((node: Element) => {
      const heading = node.querySelector("h2")?.getBoundingClientRect();
      const button = node.querySelector("button")?.getBoundingClientRect();
      return {
        closeFromTop: (button?.top ?? 0) - node.getBoundingClientRect().top,
        titleLines: (heading?.height ?? 0) / 28,
      };
    });

    expect(box).toStrictEqual({ closeFromTop: 13, titleLines: 2 });
    await expect(title).toBeVisible();
    await expect(close).toBeVisible();
  });
});

test.describe("in forced colors", () => {
  test("the window is drawn by its edge", async ({ page }: Fixtures) => {
    await page.emulateMedia({ forcedColors: "active" });
    const { surface: window } = await openCase(
      page,
      "dialog/question",
      "Publish the voice",
    );

    await expect(window).toHaveCSS("border-top-width", "1px");
    await expect(window).toHaveCSS("border-top-style", "solid");
    await expect(window).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
  });
});

/** Opens the alert dialog of its case, in jade and light, and gives it once it stands still. */
async function openAlert(page: Page): Promise<Locator> {
  await open(page, addressOf("jade", "light", "dialog/alert"));
  // By the keyboard, as `openOverlay` does, so that the button has the
  // focus in every engine.
  await page.getByRole("button", { name: "Delete the account" }).press("Enter");
  const alert = page.getByRole("alertdialog", {
    name: "Delete your account?",
  });
  await standsStill(alert);
  return alert;
}

test.describe("at each size", () => {
  for (const [opens, width] of [
    ["Small", 384],
    ["Medium", 448],
    ["Large", 640],
  ] as const) {
    test(`${opens}, the window is ${width} px wide on a screen that has room`, async ({
      page,
    }: Fixtures) => {
      const { surface: window } = await openCase(page, "dialog/sizes", opens);

      const box = await window.boundingBox();

      expect(box?.width).toBe(width);
    });
  }

  test("it keeps its width while it leaves", async ({ page }: Fixtures) => {
    const { surface: window } = await openCase(page, "dialog/sizes", "Small");

    expect(
      await shownAsItLeaves(
        window,
        window.getByRole("button", { name: "Done" }),
      ),
    ).toStrictEqual(["384px, Saved voices"]);
  });

  test("the widest is never wider than the screen less 16 px at each side", async ({
    page,
  }: Fixtures) => {
    await page.setViewportSize({ height: 640, width: 320 });
    const { surface: window } = await openCase(page, "dialog/sizes", "Large");

    const box = await window.boundingBox();

    expect([box?.x, box?.width]).toStrictEqual([16, 288]);
  });
});

test.describe("an alert dialog", () => {
  test("is one to a screen reader, described by its description, with the focus on the answer the app named, and no rule of axe fails", async ({
    page,
  }: Fixtures) => {
    const alert = await openAlert(page);

    await expect(alert).toHaveAccessibleDescription(
      "Every voice you saved will be deleted with it. This cannot be undone.",
    );
    await expect(
      page.getByRole("button", { name: "Keep the account" }),
    ).toBeFocused();
    expect(await violationsOf(page)).toStrictEqual([]);
  });

  test("stays open under a press on the scrim, and closes by Escape, which gives the focus back", async ({
    page,
  }: Fixtures) => {
    const alert = await openAlert(page);

    await page.mouse.click(8, 8);
    // The press has been heard by now: one on the button that closes is.
    await page.getByRole("button", { name: "Keep the account" }).hover();

    await expect(alert).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(alert).toHaveCount(0);
    await expect(
      page.getByRole("button", { name: "Delete the account" }),
    ).toBeFocused();
  });
});

/**
 * Whether what `over` finds is in front of what `under` finds: both on
 * the layer of what floats, and `over` drawn later in the page.
 */
async function isInFront(
  over: Readonly<Locator>,
  under: Readonly<Locator>,
): Promise<boolean> {
  const layers = await Promise.all(
    [over, under].map(async (one: Readonly<Locator>) => {
      const layer = await one.evaluate(
        (node: Element) => getComputedStyle(node.parentElement ?? node).zIndex,
      );
      return layer;
    }),
  );
  const later = await over.evaluate(
    (node: Element, other: Element | null) =>
      other !== null &&
      [...document.querySelectorAll("*")].indexOf(other) <
        [...document.querySelectorAll("*")].indexOf(node),
    await under.elementHandle(),
  );
  return later && layers[0] === layers[1];
}

test.describe("what floats from a dialog", () => {
  test("a menu opens in front of the window, and Escape closes the menu alone, then the dialog", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/holds-more",
      "Mở giọng đọc",
    );
    await page.getByRole("button", { name: "Tùy chọn" }).click();
    const menu = page.getByRole("menu", { name: "Tùy chọn" });
    await standsStill(menu);

    expect(await isInFront(menu, window)).toBe(true);
    await expect(menu.getByRole("menuitem", { name: "Đổi tên" })).toBeVisible();

    await page.keyboard.press("Escape");

    await expect(menu).toHaveCount(0);
    await expect(window).toBeVisible();
    await expect(page.getByRole("button", { name: "Tùy chọn" })).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(window).toHaveCount(0);
  });

  test("a popover opens in front of the window with the focus in it, and Escape closes the popover alone", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(
      page,
      "dialog/holds-more",
      "Mở giọng đọc",
    );
    const window = surface.filter({ hasText: "Giọng đọc của Lan" });
    await page.getByRole("button", { name: "Ghi chú" }).click();
    const popover = page.getByRole("dialog", { name: "Ghi chú về giọng đọc" });
    await standsStill(popover);

    expect(await isInFront(popover, window)).toBe(true);
    await expect(
      popover.getByRole("button", { name: "Sửa ghi chú" }),
    ).toBeFocused();

    await page.keyboard.press("Escape");

    await expect(popover).toHaveCount(0);
    await expect(window).toBeVisible();
    await expect(page.getByRole("button", { name: "Ghi chú" })).toBeFocused();
  });

  test("the tooltip of an icon button shows in front of the window, and Escape hides the tooltip alone", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/holds-more",
      "Mở giọng đọc",
    );
    await page.getByRole("button", { name: "Sao chép liên kết" }).focus();
    await pressShiftTab(page);
    await pressTab(page);
    // The tooltip of an icon button is for the eye alone: no role finds it.
    const tooltip = page.locator("[role='tooltip']");
    await standsStill(tooltip);

    await expect(tooltip).toHaveText("Sao chép liên kết");

    expect(await isInFront(tooltip, window)).toBe(true);

    await page.keyboard.press("Escape");

    await expect(tooltip).toHaveCount(0);
    await expect(window).toBeVisible();
  });
});

test.describe("opened from an item of a menu", () => {
  test("takes the focus once the menu has closed, and gives it back to the button of the menu when it closes", async ({
    page,
  }: Fixtures) => {
    await open(page, addressOf("jade", "light", "dialog/from-menu"));
    await page.getByRole("button", { name: "Tùy chọn" }).click();
    await page.getByRole("menuitem", { name: "Xóa giọng đọc" }).click();
    const window = page.getByRole("dialog", { name: "Xóa giọng đọc này?" });
    await standsStill(window);

    await expect(page.getByRole("menu")).toHaveCount(0);
    await expect(window).toBeFocused();

    await page.getByRole("button", { name: "Giữ lại" }).click();

    await expect(window).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Tùy chọn" })).toBeFocused();
    await expect(drawnInBody(page)).toHaveCount(1);
  });
});

test.describe("taken out of the page while it is open", () => {
  test("leaves a page that scrolls, that a screen reader meets, and that takes a press again", async ({
    page,
  }: Fixtures) => {
    const { surface: window } = await openCase(
      page,
      "dialog/leaves",
      "Mở phiên",
    );

    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");

    await page.getByRole("button", { name: "Rời trang" }).click();

    await expect(window).toHaveCount(0);
    await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
    await expect(page.locator("[aria-hidden='true'], [inert]")).toHaveCount(
      await page.locator("svg[aria-hidden='true']").count(),
    );
    await expect(drawnInBody(page)).toHaveCount(1);

    await page.getByRole("button", { name: "Mở phiên" }).click();

    await expect(page.getByRole("dialog")).toBeVisible();
  });
});

test.describe("with a field that Escape cancels", () => {
  test("the first Escape empties the field and leaves the dialog open, the second closes it, and the focus goes to the text that the app names", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(
      page,
      "dialog/cancels-inside",
      "Thêm ghi chú",
    );
    const field = page.getByRole("textbox", { name: "Ghi chú" });
    await field.fill("Ễnh ương");

    await field.press("Escape");

    await expect(field).toHaveValue("");
    await expect(field).toBeFocused();
    await expect(surface).toBeVisible();

    await field.press("Escape");

    await expect(surface).toHaveCount(0);
    await expect(page.getByRole("textbox", { name: "Văn bản" })).toBeFocused();
  });

  test("closed by its button, the focus goes to that text too", async ({
    page,
  }: Fixtures) => {
    const { close, surface } = await openCase(
      page,
      "dialog/cancels-inside",
      "Thêm ghi chú",
    );

    await close.click();

    await expect(surface).toHaveCount(0);
    await expect(page.getByRole("textbox", { name: "Văn bản" })).toBeFocused();
  });
});
