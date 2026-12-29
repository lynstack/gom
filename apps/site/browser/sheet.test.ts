/**
 * The contract of Sheet, on the cases the site draws: what a person
 * and a screen reader meet, whatever binding drew it. A sheet covers the
 * page, so each case draws a button, which a test presses to open it.
 */
import {
  PAGES,
  addressOf,
  colorOf,
  drawnInBody,
  openOverlay,
  test,
  violationsOf,
} from "./site.ts";
import { NO_TIME } from "./engines.ts";
import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

/** What Playwright hands a test. */
interface Fixtures {
  readonly page: Page;
}

/** Opens the sheet of the case `address` in jade and light, by its button named `opens`. */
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

/** Each case: its address, the name of the button that opens it, and the title of its sheet. */
const CASES = [
  ["sheet/list", "Choose a voice", "Choose a voice"],
  [
    "sheet/long-body",
    "Xem hướng dẫn",
    "Ấn giữ để nghe lại: Ễ Ỗ Ự và những dấu chồng khác của tiếng Việt",
  ],
] as const;

/** How far a test pulls a sheet down before it looks, in px: less than half of the sheet. */
const SHORT_PULL = 40;

/** How far a pull goes on to close a sheet, in px: more than half of the sheet. */
const LONG_PULL = 260;

/**
 * The same for the short sheet of `sheet/kept-open`: more than half of
 * it, and less than what takes the pointer off the screen, where
 * Firefox, as Playwright drives it, hears no more of the pointer.
 */
const LONG_PULL_OF_SHORT = 120;

/**
 * Takes hold of the open sheet by its handle with a pointer, and pulls
 * it down `distance` px, without letting go.
 */
async function pull(page: Page, distance: number): Promise<void> {
  const handle = page.getByRole("dialog").locator("> div").first();
  const box = await handle.boundingBox();
  const across = (box?.x ?? 0) + (box?.width ?? 0) / 2;
  const down = (box?.y ?? 0) + (box?.height ?? 0) / 2;
  await page.mouse.move(across, down);
  await page.mouse.down();
  await page.mouse.move(across, down + distance, { steps: 8 });
}

for (const [theme, scheme] of PAGES) {
  test.describe(`${theme} ${scheme}`, () => {
    test("its scrim is in scrim, its sheet on popover with an edge in border, and its handle in input", async ({
      page,
    }: Fixtures) => {
      const { scrim, surface } = await openOverlay(
        page,
        addressOf(theme, scheme, "sheet/list"),
        "Choose a voice",
      );

      await expect(scrim).toHaveCSS(
        "background-color",
        await colorOf(page, "scrim"),
      );
      await expect(surface).toHaveCSS(
        "background-color",
        await colorOf(page, "popover"),
      );
      await expect(surface).toHaveCSS(
        "border-top-color",
        await colorOf(page, "border"),
      );
      await expect(surface.locator("> div").first().locator("> div")).toHaveCSS(
        "background-color",
        await colorOf(page, "input"),
      );
    });

    for (const [address, opens, title] of CASES) {
      test(`${address}, open, is a dialog named by its title, and no rule of axe fails`, async ({
        page,
      }: Fixtures) => {
        const { surface } = await openOverlay(
          page,
          addressOf(theme, scheme, address),
          opens,
        );

        await expect(surface).toHaveAccessibleName(title);
        await expect(surface).toHaveAttribute("aria-modal", "true");
        expect(await violationsOf(page)).toStrictEqual([]);
      });
    }
  });
}

test.describe("its size", () => {
  test("the sheet is at the bottom of the screen, in the middle, 640 px wide at most, with corners of 24 px at the top and no bottom edge", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(page, "sheet/list", "Choose a voice");

    await expect(surface).toHaveCSS("width", "640px");
    await expect(surface).toHaveCSS("border-top-left-radius", "24px");
    await expect(surface).toHaveCSS("border-top-right-radius", "24px");
    await expect(surface).toHaveCSS("border-bottom-left-radius", "0px");
    await expect(surface).toHaveCSS("border-top-width", "1px");
    await expect(surface).toHaveCSS("border-bottom-width", "0px");

    const place = await surface.evaluate((node: Element) => {
      const box = node.getBoundingClientRect();
      return [
        innerHeight - box.bottom,
        box.left + box.width / 2 - innerWidth / 2,
      ];
    });

    expect(place).toStrictEqual([0, 0]);
  });

  test("the handle is 36 px by 4 px, a pill in the middle, 8 px under the top edge, and the button that closes 4 px under it", async ({
    page,
  }: Fixtures) => {
    const { close, surface } = await openCase(
      page,
      "sheet/list",
      "Choose a voice",
    );
    const handle = surface.locator("> div").first().locator("> div");

    await expect(handle).toHaveCSS("width", "36px");
    await expect(handle).toHaveCSS("height", "4px");
    await expect(close).toHaveCSS("width", "40px");

    const places = await surface.evaluate((node: Element) => {
      const box = node.getBoundingClientRect();
      const bar =
        node.firstElementChild?.firstElementChild?.getBoundingClientRect();
      const button = node.querySelector("button")?.getBoundingClientRect();
      return {
        closeUnderHandle: (button?.top ?? 0) - (bar?.bottom ?? 0),
        fromMiddle:
          (bar?.left ?? 0) + (bar?.width ?? 0) / 2 - (box.left + box.width / 2),
        // Counts the sheet's 1 px edge.
        fromTop: (bar?.top ?? 0) - box.top,
      };
    });

    expect(places).toStrictEqual({
      closeUnderHandle: 4,
      fromMiddle: 0,
      fromTop: 9,
    });
  });

  test("on a phone the sheet is as wide as the screen, and the button that closes is 44 px @coarse", async ({
    page,
  }: Fixtures) => {
    const { close, surface } = await openCase(
      page,
      "sheet/list",
      "Choose a voice",
    );

    await expect(surface).toHaveCSS("width", "320px");
    await expect(close).toHaveCSS("width", "44px");
    await expect(close).toHaveCSS("height", "44px");
  });

  test("a body taller than the screen leaves the sheet at 85% of the screen's height, and scrolls, taking the focus by Tab", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(
      page,
      "sheet/long-body",
      "Xem hướng dẫn",
    );
    const body = surface.locator("> div").nth(2);

    const box = await surface.evaluate((node: Element) => {
      const scrolled = node.children.item(2);
      return {
        bodyScrolls:
          (scrolled?.scrollHeight ?? 0) > (scrolled?.clientHeight ?? 0),
        ofTheScreen: node.getBoundingClientRect().height / innerHeight,
      };
    });

    expect(box).toStrictEqual({ bodyScrolls: true, ofTheScreen: 0.85 });
    await expect(body).toHaveAttribute("tabindex", "0");
  });
});

test.describe("opening", () => {
  test("the sheet slides up and the scrim fades in over 280 ms, and the focus goes to the sheet itself", async ({
    page,
  }: Fixtures) => {
    const { scrim, surface } = await openCase(
      page,
      "sheet/list",
      "Choose a voice",
    );

    await expect(surface).toHaveCSS("animation-name", "gom-sheet-in");
    await expect(surface).toHaveCSS("animation-duration", "0.28s");
    await expect(scrim).toHaveCSS("animation-name", "gom-scrim-in");
    await expect(scrim).toHaveCSS("animation-duration", "0.28s");
    await expect(scrim).toHaveCSS("opacity", "1");
    await expect(surface).toBeFocused();
  });

  test("with reduced motion it appears at once, and still leaves the page when closed", async ({
    page,
  }: Fixtures) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const { surface } = await openCase(page, "sheet/list", "Choose a voice");

    await expect(surface).toHaveCSS("animation-duration", NO_TIME);

    await page.keyboard.press("Escape");

    await expect(page.getByRole("dialog")).toHaveCount(0);
  });

  test("leaves the page behind out of a screen reader's reach, and unable to scroll", async ({
    page,
  }: Fixtures) => {
    await openCase(page, "sheet/list", "Choose a voice");

    await expect(
      page.getByRole("button", { name: "Choose a voice" }),
    ).toHaveCount(0);
    await expect(page.locator("body")).toHaveCSS("overflow", "hidden");
  });
});

test.describe("closing", () => {
  for (const way of [
    "Escape",
    "its button",
    "a press on the scrim",
    "an action of the app",
    "a long pull",
  ] as const) {
    test(`by ${way}, it leaves the page, which scrolls again, and the focus goes back to the button that opened it`, async ({
      page,
    }: Fixtures) => {
      const { close } = await openCase(page, "sheet/list", "Choose a voice");
      const ways = {
        Escape: async (): Promise<void> => {
          await page.keyboard.press("Escape");
        },
        "a long pull": async (): Promise<void> => {
          await pull(page, LONG_PULL);
          await page.mouse.up();
        },
        "a press on the scrim": async (): Promise<void> => {
          await page.mouse.click(8, 8);
        },
        "an action of the app": async (): Promise<void> => {
          await page.getByRole("button", { name: "Add a new voice" }).click();
        },
        "its button": async (): Promise<void> => {
          await close.click();
        },
      };

      await ways[way]();

      await expect(page.getByRole("dialog")).toHaveCount(0);
      await expect(
        page.getByRole("button", { name: "Choose a voice" }),
      ).toBeFocused();
      await expect(page.locator("body")).not.toHaveCSS("overflow", "hidden");
      await expect(drawnInBody(page)).toHaveCount(1);
    });
  }
});

test.describe("pulled down", () => {
  test("the sheet follows the pointer, and the scrim fades as it goes", async ({
    page,
  }: Fixtures) => {
    const { scrim, surface } = await openCase(
      page,
      "sheet/list",
      "Choose a voice",
    );

    await pull(page, SHORT_PULL);

    await expect(surface).toHaveCSS(
      "transform",
      `matrix(1, 0, 0, 1, 0, ${SHORT_PULL})`,
    );
    await expect(surface).toHaveCSS("transition-duration", "0s");
    await expect(scrim).not.toHaveCSS("opacity", "1");
    await expect(page.getByRole("dialog")).toHaveCount(1);

    await page.mouse.up();
  });

  test("goes back up by a transition of its transform alone, over 280 ms", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(page, "sheet/list", "Choose a voice");

    await expect(surface).toHaveCSS("transition-property", "transform");
    await expect(surface).toHaveCSS("transition-duration", "0.28s");
  });
});

test.describe("kept open by its app", () => {
  test("pulled down past where it closes and let go, tells the app, stays in the page, and slides back up to where it rests", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(
      page,
      "sheet/kept-open",
      "Ghi âm giọng đọc",
    );
    const rests = await surface.boundingBox();

    expect(rests?.height).toBeLessThan(LONG_PULL_OF_SHORT * 2);

    await pull(page, LONG_PULL_OF_SHORT);

    await expect(surface).toHaveCSS(
      "transform",
      `matrix(1, 0, 0, 1, 0, ${LONG_PULL_OF_SHORT})`,
    );

    await page.mouse.up();

    await expect(surface).toHaveCSS("transform", "matrix(1, 0, 0, 1, 0, 0)");
    await expect(surface).not.toHaveAttribute("data-dragging");
    expect(await surface.boundingBox()).toStrictEqual(rests);
    await expect(page.getByRole("dialog")).toHaveCount(1);
  });
});

test.describe("with a field that Escape cancels", () => {
  test("the first Escape empties the field and leaves the sheet open, the second closes it, and the focus goes to the text that the app names", async ({
    page,
  }: Fixtures) => {
    const { surface } = await openCase(
      page,
      "sheet/cancels-inside",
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
      "sheet/cancels-inside",
      "Thêm ghi chú",
    );

    await close.click();

    await expect(surface).toHaveCount(0);
    await expect(page.getByRole("textbox", { name: "Văn bản" })).toBeFocused();
  });
});
